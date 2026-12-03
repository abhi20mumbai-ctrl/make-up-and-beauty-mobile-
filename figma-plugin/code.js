"use strict";
function rgbaToHex(value) {
    const toHex = (channel) => {
        const clamped = Math.max(0, Math.min(1, channel));
        return Math.round(clamped * 255).toString(16).padStart(2, '0').toUpperCase();
    };
    const rgb = `#${toHex(value.r)}${toHex(value.g)}${toHex(value.b)}`.toUpperCase();
    const alpha = 'a' in value ? value.a : 1;
    if (alpha >= 1)
        return rgb;
    return `${rgb}${Math.round(alpha * 255).toString(16).padStart(2, '0')}`.toUpperCase();
}
function serializeValue(value) {
    if (value === null || value === undefined)
        return null;
    if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') {
        return value;
    }
    if ('type' in value && value.type === 'VARIABLE_ALIAS') {
        return { aliasId: value.id };
    }
    if ('r' in value && 'g' in value && 'b' in value) {
        return rgbaToHex(value);
    }
    return null;
}
async function resolveAlias(variablesById, value, seen) {
    if (!value || typeof value !== 'object' || !('type' in value) || value.type !== 'VARIABLE_ALIAS') {
        return serializeValue(value);
    }
    if (seen.has(value.id))
        return { aliasId: value.id };
    const target = await figma.variables.getVariableByIdAsync(value.id);
    if (!target)
        return { aliasId: value.id };
    const nextSeen = new Set(seen);
    nextSeen.add(value.id);
    const collection = await figma.variables.getVariableCollectionByIdAsync(target.variableCollectionId);
    if (!collection)
        return { aliasId: value.id };
    const targetValue = target.valuesByMode[collection.defaultModeId];
    if (targetValue === undefined)
        return { aliasId: value.id };
    if (targetValue &&
        typeof targetValue === 'object' &&
        'type' in targetValue &&
        targetValue.type === 'VARIABLE_ALIAS') {
        return resolveAlias(variablesById, targetValue, nextSeen);
    }
    return serializeValue(targetValue);
}
figma.showUI(__uiFiles__['ui.html'], { width: 360, height: 220 });
figma.ui.onmessage = async (message) => {
    if (message.type !== 'EXPORT_TOKENS')
        return;
    try {
        const collections = await figma.variables.getLocalVariableCollectionsAsync();
        const variables = await figma.variables.getLocalVariablesAsync();
        const variablesById = new Map(variables.map((variable) => [variable.id, variable]));
        const collectionData = collections.map((collection) => ({
            id: collection.id,
            name: collection.name,
            defaultModeId: collection.defaultModeId,
            modes: collection.modes.map((mode) => ({ id: mode.modeId, name: mode.name })),
            remote: collection.remote,
            hiddenFromPublishing: collection.hiddenFromPublishing,
            variableIds: [...collection.variableIds],
        }));
        const variableData = await Promise.all(variables.map(async (variable) => {
            const collection = await figma.variables.getVariableCollectionByIdAsync(variable.variableCollectionId);
            const modes = collection?.modes ?? [];
            const valuesByMode = {};
            for (const mode of modes) {
                const raw = variable.valuesByMode[mode.modeId];
                if (raw === undefined)
                    continue;
                valuesByMode[mode.modeId] = {
                    modeName: mode.name,
                    raw: serializeValue(raw),
                    resolved: await resolveAlias(variablesById, raw, new Set([variable.id])),
                };
            }
            return {
                id: variable.id,
                name: variable.name,
                description: variable.description,
                collectionId: variable.variableCollectionId,
                collectionName: collection?.name ?? null,
                resolvedType: variable.resolvedType,
                hiddenFromPublishing: variable.hiddenFromPublishing,
                remote: variable.remote,
                scopes: [...variable.scopes],
                codeSyntax: { ...variable.codeSyntax },
                valuesByMode,
            };
        }));
        const paintStyles = await figma.getLocalPaintStylesAsync();
        const colorStyles = paintStyles
            .map((style) => {
            const solidPaint = style.paints.find((paint) => paint.type === 'SOLID');
            if (!solidPaint)
                return null;
            return {
                id: style.id,
                name: style.name,
                description: style.description,
                value: rgbaToHex(solidPaint.color),
                opacity: solidPaint.opacity ?? 1,
                boundVariables: style.boundVariables ?? null,
            };
        })
            .filter((style) => style !== null);
        const payload = {
            schemaVersion: 1,
            exportedAt: new Date().toISOString(),
            fileName: figma.root.name,
            collections: collectionData,
            variables: variableData,
            colorStyles,
            summary: {
                collectionCount: collections.length,
                variableCount: variables.length,
                colorStyleCount: colorStyles.length,
            },
        };
        figma.ui.postMessage({ type: 'EXPORT_RESULT', payload });
    }
    catch (error) {
        const message = error instanceof Error ? error.message : 'Unknown error while exporting Figma tokens.';
        figma.ui.postMessage({ type: 'EXPORT_ERROR', message });
    }
};

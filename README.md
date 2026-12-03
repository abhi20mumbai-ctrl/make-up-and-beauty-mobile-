# Welcome to your Expo app 👋

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **src/app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## Get a fresh project

When you're ready, run:

```bash
npm run reset-project
```

This command will move the starter code to the **example** directory and create a blank **src/app** directory where you can start developing.

### Other setup steps

- To set up ESLint for linting, run `npx expo lint`, or follow our guide on ["Using ESLint and Prettier"](https://docs.expo.dev/guides/using-eslint/)
- If you'd like to set up unit testing, follow our guide on ["Unit Testing with Jest"](https://docs.expo.dev/develop/unit-testing/)
- Learn more about the TypeScript setup in this template in our guide on ["Using TypeScript"](https://docs.expo.dev/guides/typescript/)

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.

## Figma design token workflow

This project includes a local Figma plugin and a dependency-free Node.js generator.
They produce reusable React Native theme files without modifying existing application theme files.

### Install the Figma plugin locally

1. Open Figma Desktop or Figma in the browser.
2. Open **Plugins > Development > Import plugin from manifest**.
3. Select:

   ```text
   figma-plugin/manifest.json
   ```

4. Run the plugin from **Plugins > Development > React Native Design Token Exporter**.

### Export variables and styles

In the plugin UI:

1. Open the Figma file that contains the variables and local paint styles.
2. Select **Export JSON**.
3. Figma downloads `figma-tokens.json`.
4. Move or copy it to:

   ```text
   design-tokens/figma-tokens.json
   ```

The exporter includes:

- Variable names, IDs, descriptions, scopes, code syntax, and collection metadata
- Light, dark, and custom variable modes
- Raw and resolved variable values
- Variable alias references
- Local paint/color styles
- Solid RGBA paint values

### Rebuild plugin code

The plugin source is TypeScript. Compile it after making exporter changes:

```bash
npm run figma-plugin:build
```

This generates `figma-plugin/code.js`, which is referenced by the plugin manifest.

### Generate TypeScript theme files

For an exported Figma file:

```bash
npm run tokens:generate
```

To validate the generator using the included schema example:

```bash
npm run tokens:generate:example
```

The generator creates or updates:

```text
src/theme/
  colors.ts
  spacing.ts
  typography.ts
  radius.ts
  shadows.ts
  booleans.ts
  index.ts
```

Generated files begin with a comment stating that they should not be edited manually.
The existing [theme.ts](src/constants/theme.ts) is not overwritten.

Optional generator arguments are supported:

```bash
node scripts/generate-design-tokens.js \
  --input design-tokens/figma-tokens.json \
  --output src/theme
```

### Using generated tokens

Import generated tokens by the barrel:

```tsx
import { Colors, LightColors, DarkColors, Spacing, Radius } from '@/theme';

<View style={{
  backgroundColor: LightColors.orange,
  padding: Spacing.spacing.small,
  borderRadius: Radius.small,
}} />
```

For nested Figma names such as `Primary/Main`, the generator creates nested TypeScript objects:

```tsx
import { Colors } from '@/theme';

Colors.primary.main
```

Variable metadata, source names, collection information, aliases, and export details are available in `DesignTokenMetadata`.

### Updating design tokens

1. Change variables or local paint styles in Figma.
2. Run the Figma plugin again.
3. Replace `design-tokens/figma-tokens.json`.
4. Run `npm run tokens:generate`.
5. Run `npx tsc --noEmit` and `npx expo lint`.

Missing values and unsupported variable types produce warnings without incorrectly converting the token.: Chat with Expo users and ask questions.

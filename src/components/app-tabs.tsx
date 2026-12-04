import {
  TabList,
  TabListProps,
  TabSlot,
  TabTrigger,
  TabTriggerSlotProps,
  Tabs,
} from 'expo-router/ui';
import { Image } from 'expo-image';
import { SymbolView } from 'expo-symbols';
import type { SymbolViewProps } from 'expo-symbols';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import { Palette } from '@/constants/theme';

export default function AppTabs() {
  return (
    <Tabs>
      <TabSlot style={{ height: '100%' }} />

      <TabList asChild>
        <CustomTabList>
          <TabTrigger name="home" href="/" asChild>
            <TabButton
              label="Home"
              icon={{ ios: 'house', android: 'home', web: 'home' }}
            />
          </TabTrigger>
          <TabTrigger name="orders" href="/orders" asChild>
            <TabButton
              label="Orders"
              icon={{ ios: 'cube.box', android: 'inventory_2', web: 'inventory_2' }}
            />
          </TabTrigger>
          <TabTrigger name="scan" href="/scan" asChild>
            <TabButton
              label="Scan"
              icon={{ ios: 'viewfinder', android: 'document_scanner', web: 'document_scanner' }}
              center
            />
          </TabTrigger>
          <TabTrigger name="closet" href="/closet" asChild>
            <TabButton
              label="My Closet"
              icon={{ ios: 'tshirt', android: 'checkroom', web: 'checkroom' }}
              customIcon={require('@assets/images/tabIcons/cloth.png')}
            />
          </TabTrigger>
          <TabTrigger name="profile" href="/profile" asChild>
            <TabButton
              label="Profile"
              icon={{ ios: 'person', android: 'person', web: 'person' }}
            />
          </TabTrigger>
        </CustomTabList>
      </TabList>
    </Tabs>
  );
}

type TabButtonProps = TabTriggerSlotProps & {
  label: string;
  icon: SymbolViewProps['name'];
  center?: boolean;
  customIcon?: number;
};

export function TabButton({
  label,
  icon,
  center = false,
  customIcon,
  isFocused,
  ref: _ref,
  ...props
}: TabButtonProps) {
  return (
    <Pressable
      {...props}
      style={({ pressed }) => [
        styles.tabButton,
        center && styles.centerButton,
        pressed && styles.pressed,
      ]}
    >
      {center ? (
        <View style={styles.scanCircle}>
          <SymbolView
            tintColor={Palette.white}
            name={icon}
            size={22}
            weight="semibold"
          />
        </View>
      ) : (
        <View style={styles.iconContainer}>
          {customIcon ? (
            <Image
              source={customIcon}
              style={[
                styles.customIcon,
                { tintColor: isFocused ? Palette.purple : '#60646C' },
              ]}
              contentFit="contain"
            />
          ) : (
            <SymbolView
              tintColor={isFocused ? Palette.purple : '#60646C'}
              name={icon}
              size={22}
              weight={isFocused ? 'semibold' : 'regular'}
            />
          )}
        </View>
      )}
      <Text
        numberOfLines={1}
        style={[
          styles.tabLabel,
          center && styles.scanLabel,
          isFocused && styles.selectedTabLabel,
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

export function CustomTabList(props: TabListProps) {
  return (
    <View {...props} style={styles.tabListContainer}>
      <View style={styles.tabList}>{props.children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  tabListContainer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 69,
    paddingHorizontal: 12,
    paddingTop: 7,
    paddingBottom: Platform.select({ ios: 8, android: 7, default: 8 }),
    backgroundColor: Palette.white,
    borderTopWidth: 0.5,
    borderTopColor: '#E5E7EB',
  },
  tabList: {
    height: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  tabButton: {
    width: 64,
    height: 54,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: 2,
  },
  centerButton: {
    justifyContent: 'flex-end',
  },
  iconContainer: {
    position: 'absolute',
    top: 6,
    left: 20,
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  customIcon: {
    width: 22,
    height: 22,
  },
  scanCircle: {
    position: 'absolute',
    top: -16,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Palette.purple,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.18,
    shadowRadius: 6,
    elevation: 6,
  },
  tabLabel: {
    position: 'absolute',
    bottom: 2,
    fontSize: 10,
    lineHeight: 12,
    color: '#60646C',
  },
  scanLabel: {
    position: 'absolute',
    bottom: 2,
  },
  selectedTabLabel: {
    color: Palette.purple,
    fontWeight: '700',
  },
  pressed: {
    opacity: 0.75,
  },
});

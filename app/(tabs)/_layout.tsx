import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { C } from '../../src/presentation/lib/constants';

type IoniconName = keyof typeof Ionicons.glyphMap;

function tabIcon(name: IoniconName, focused: boolean) {
  return (
    <Ionicons
      name={focused ? name : (`${name}-outline` as IoniconName)}
      size={24}
      color={focused ? C.onDark : C.onDarkSub}
    />
  );
}

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown:          false,
        tabBarStyle:          {
          backgroundColor:    C.ink,
          borderTopColor:     C.inkSoft,
          borderTopWidth:     1,
        },
        tabBarActiveTintColor:   C.onDark,
        tabBarInactiveTintColor: C.onDarkSub,
        tabBarLabelStyle: {
          fontSize:   12,
          fontWeight: '700',
          marginBottom: 2,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Inicio',
          tabBarIcon: ({ focused }) => tabIcon('home', focused),
        }}
      />
      <Tabs.Screen
        name="map"
        options={{
          title: 'Mapa',
          tabBarIcon: ({ focused }) => tabIcon('map', focused),
        }}
      />
      <Tabs.Screen
        name="my-reports"
        options={{
          title: 'Mis reportes',
          tabBarIcon: ({ focused }) => tabIcon('list', focused),
        }}
      />
    </Tabs>
  );
}

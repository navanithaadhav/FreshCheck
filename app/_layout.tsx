import { Tabs } from 'expo-router';

export default function Layout() {
  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: '#1A7A4A' },
        headerTintColor: '#fff',
        headerTitleStyle: { fontWeight: 'bold' },
        tabBarActiveTintColor: '#1A7A4A',
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Search', tabBarLabel: 'Search' }} />
      <Tabs.Screen name="favourites" options={{ title: 'Favourites', tabBarLabel: 'Saved' }} />
    </Tabs>
  );
}
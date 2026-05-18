import { NavigationContainer, DefaultTheme, DarkTheme, Theme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, Text, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppProvider, useApp } from './themes/ThemeContext';
import HomeScreen from './screens/HomeScreen';
import InsightsScreen from './screens/InsightsScreen';
import DataScreen from './screens/DataScreen';

const Tab = createBottomTabNavigator();

function TabIcon({ symbol, color }: { symbol: string; color: string }) {
  return <Text style={{ fontSize: 18, color }}>{symbol}</Text>;
}

function Nav() {
  const { palette, ready } = useApp();

  if (!ready) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: palette.background }}>
        <ActivityIndicator color={palette.primary} />
      </View>
    );
  }

  const navTheme: Theme = {
    ...(palette.name === 'dark-blue' ? DarkTheme : DefaultTheme),
    colors: {
      ...(palette.name === 'dark-blue' ? DarkTheme.colors : DefaultTheme.colors),
      background: palette.background,
      card: palette.surface,
      text: palette.text,
      border: palette.border,
      primary: palette.primary,
      notification: palette.primary,
    },
  };

  return (
    <NavigationContainer theme={navTheme}>
      <Tab.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: palette.surface },
          headerTitleStyle: { color: palette.text, fontWeight: '700' },
          tabBarStyle: { backgroundColor: palette.surface, borderTopColor: palette.border },
          tabBarActiveTintColor: palette.primary,
          tabBarInactiveTintColor: palette.textMuted,
        }}
      >
        <Tab.Screen
          name="Home"
          component={HomeScreen}
          options={{
            title: 'Period',
            tabBarIcon: ({ color }) => <TabIcon symbol="●" color={color} />,
          }}
        />
        <Tab.Screen
          name="Insights"
          component={InsightsScreen}
          options={{
            tabBarIcon: ({ color }) => <TabIcon symbol="▲" color={color} />,
          }}
        />
        <Tab.Screen
          name="Data"
          component={DataScreen}
          options={{
            tabBarIcon: ({ color }) => <TabIcon symbol="◧" color={color} />,
          }}
        />
      </Tab.Navigator>
      <StatusBar style={palette.name === 'dark-blue' ? 'light' : 'dark'} />
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <AppProvider>
        <Nav />
      </AppProvider>
    </SafeAreaProvider>
  );
}

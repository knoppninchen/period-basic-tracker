import { NavigationContainer, DefaultTheme, DarkTheme, Theme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, Platform, Text, View } from 'react-native';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppProvider, useApp } from './themes/ThemeContext';
import HomeScreen from './screens/HomeScreen';
import InsightsScreen from './screens/InsightsScreen';
import InfoScreen from './screens/InfoScreen';
import SettingsScreen from './screens/SettingsScreen';

const Tab = createBottomTabNavigator();

function TabIcon({ symbol, color }: { symbol: string; color: string }) {
  return <Text style={{ fontSize: 18, color }}>{symbol}</Text>;
}

function Nav() {
  const { palette, ready, t, rtl } = useApp();
  const insets = useSafeAreaInsets();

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

  const containerStyle =
    Platform.OS === 'web'
      ? ({ flex: 1, height: '100vh', direction: rtl ? 'rtl' : 'ltr' } as any)
      : { flex: 1 };

  return (
    <View style={containerStyle}>
      <NavigationContainer theme={navTheme}>
        <Tab.Navigator
          screenOptions={{
            headerStyle: { backgroundColor: palette.surface },
            headerTitleStyle: { color: palette.text, fontWeight: '700' },
            tabBarStyle: {
              backgroundColor: palette.surface,
              borderTopColor: palette.border,
              height: 64 + insets.bottom,
              paddingBottom: insets.bottom,
            },
            tabBarLabelStyle: { fontSize: 11 },
            tabBarLabelPosition: 'below-icon',
            tabBarActiveTintColor: palette.primary,
            tabBarInactiveTintColor: palette.textMuted,
          }}
        >
          <Tab.Screen
            name="Home"
            component={HomeScreen}
            options={{
              title: t('tab_home'),
              tabBarIcon: ({ color }) => <TabIcon symbol="●" color={color} />,
            }}
          />
          <Tab.Screen
            name="Insights"
            component={InsightsScreen}
            options={{
              title: t('tab_insights'),
              tabBarIcon: ({ color }) => <TabIcon symbol="▲" color={color} />,
            }}
          />
          <Tab.Screen
            name="Info"
            component={InfoScreen}
            options={{
              title: t('tab_info'),
              tabBarIcon: ({ color }) => <TabIcon symbol="i" color={color} />,
            }}
          />
          <Tab.Screen
            name="Settings"
            component={SettingsScreen}
            options={{
              title: t('tab_settings'),
              tabBarIcon: ({ color }) => <TabIcon symbol="◧" color={color} />,
            }}
          />
        </Tab.Navigator>
        <StatusBar style={palette.name === 'dark-blue' ? 'light' : 'dark'} />
      </NavigationContainer>
    </View>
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

import { NavigationContainer, DefaultTheme, DarkTheme, Theme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, Platform, Text, View } from 'react-native';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppProvider, useApp } from './themes/ThemeContext';
import HomeScreen from './screens/HomeScreen';
import InsightsScreen from './screens/InsightsScreen';
import SettingsScreen from './screens/SettingsScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function TabIcon({ symbol, color }: { symbol: string; color: string }) {
  return <Text style={{ fontSize: 18, color }}>{symbol}</Text>;
}

function HomeStack({ palette, t }: { palette: any; t: any }) {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: palette.surface },
        headerTitleStyle: { color: palette.text, fontWeight: '700' },
        headerTintColor: palette.text,
        headerShadowVisible: false,
      }}
    >
      <Stack.Screen
        name="HomeMain"
        component={HomeScreen}
        options={{
          title: t('tab_home'),
        }}
      />
    </Stack.Navigator>
  );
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
            headerShown: false,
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
            name="HomeTab"
            options={{
              title: t('tab_home'),
              tabBarIcon: ({ color }) => <TabIcon symbol="●" color={color} />,
            }}
          >
            {() => <HomeStack palette={palette} t={t} />}
          </Tab.Screen>
          <Tab.Screen
            name="Insights"
            component={InsightsScreen}
            options={{
              title: t('tab_insights'),
              tabBarIcon: ({ color }) => <TabIcon symbol="▲" color={color} />,
              headerStyle: { backgroundColor: palette.surface },
              headerTitleStyle: { color: palette.text, fontWeight: '700' },
            }}
          />
          <Tab.Screen
            name="Settings"
            component={SettingsScreen}
            options={{
              title: t('tab_settings'),
              tabBarIcon: ({ color }) => <TabIcon symbol="◧" color={color} />,
              headerStyle: { backgroundColor: palette.surface },
              headerTitleStyle: { color: palette.text, fontWeight: '700' },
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

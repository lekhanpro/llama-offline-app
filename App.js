import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { BackHandler, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { initialWindowMetrics, SafeAreaProvider } from 'react-native-safe-area-context';
import WelcomeScreen from './screens/WelcomeScreen';
import SetupScreen from './screens/SetupScreen';
import ModelSelectScreen from './screens/ModelSelectScreen';
import SimpleTest from './screens/SimpleTest';

// `back` is where the Android back button goes. Without it, back leaves the app.
const SCREENS = [
  { id: 'welcome', name: 'Welcome', component: WelcomeScreen },
  { id: 'setup', name: 'Setup Guide', component: SetupScreen, back: 'welcome' },
  { id: 'models', name: 'Model Select', component: ModelSelectScreen, back: 'setup' },
  { id: 'simple', name: 'Simple Test', component: SimpleTest, back: 'welcome' },
];

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('welcome');
  const [selectedModel, setSelectedModel] = useState(null);
  const [showDevMenu, setShowDevMenu] = useState(false);

  const { component: CurrentScreen, back } = SCREENS.find((s) => s.id === currentScreen);

  useEffect(() => {
    if (!back) return undefined;
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      setCurrentScreen(back);
      return true;
    });
    return () => subscription.remove();
  }, [back]);

  return (
    <SafeAreaProvider initialMetrics={initialWindowMetrics}>
      <CurrentScreen
        onNext={setCurrentScreen}
        selectedModel={selectedModel}
        onSelectModel={setSelectedModel}
      />

      {__DEV__ && (
        <>
          <TouchableOpacity 
            style={styles.devButton}
            onPress={() => setShowDevMenu(!showDevMenu)}
            accessibilityRole="button"
            accessibilityLabel="Dev menu"
          >
            <Text style={styles.devButtonText}>🔧</Text>
          </TouchableOpacity>

          {showDevMenu && (
            <View style={styles.devMenu}>
              <Text style={styles.devTitle}>Dev Menu</Text>
              {SCREENS.map(screen => (
                <TouchableOpacity
                  key={screen.id}
                  style={[
                    styles.devMenuItem,
                    currentScreen === screen.id && styles.devMenuItemActive
                  ]}
                  onPress={() => {
                    setCurrentScreen(screen.id);
                    setShowDevMenu(false);
                  }}
                >
                  <Text style={styles.devMenuText}>{screen.name}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </>
      )}

      <StatusBar style="light" />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  devButton: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#ff00ff',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
  },
  devButtonText: {
    fontSize: 24,
  },
  devMenu: {
    position: 'absolute',
    bottom: 80,
    right: 20,
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    padding: 15,
    borderWidth: 1,
    borderColor: '#ff00ff',
    minWidth: 200,
  },
  devTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ff00ff',
    marginBottom: 10,
  },
  devMenuItem: {
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 8,
    marginBottom: 5,
  },
  devMenuItemActive: {
    backgroundColor: '#ff00ff33',
  },
  devMenuText: {
    fontSize: 14,
    color: '#fff',
  },
});

import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '../components/Button';

const FEATURES = [
  {
    icon: '🔒',
    title: '100% Private',
    description: 'All conversations stay on your device',
  },
  {
    icon: '✈️',
    title: 'Works Offline',
    description: 'No internet needed after setup',
  },
  {
    icon: '🧠',
    title: 'Multiple Models',
    description: 'Choose the right AI for your needs',
  },
];

export default function WelcomeScreen({ onNext }) {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.logo}>🤖</Text>
        <Text style={styles.title} accessibilityRole="header">Offline AI Assistant</Text>
        <Text style={styles.subtitle}>Private • Offline • Powerful</Text>

        <View style={styles.features}>
          {FEATURES.map((feature) => (
            <View key={feature.title} style={styles.feature}>
              <Text style={styles.featureIcon}>{feature.icon}</Text>
              <View style={styles.featureText}>
                <Text style={styles.featureTitle}>{feature.title}</Text>
                <Text style={styles.featureDescription}>{feature.description}</Text>
              </View>
            </View>
          ))}
        </View>

        <Button title="Get Started" onPress={() => onNext('setup')} />
        <Text style={styles.preview}>
          Preview build: model download and chat are not available yet.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0a',
  },
  content: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 30,
    width: '100%',
    maxWidth: 640,
    alignSelf: 'center',
  },
  logo: {
    fontSize: 80,
    marginBottom: 20,
    textAlign: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#888',
    marginBottom: 50,
    textAlign: 'center',
  },
  features: {
    marginBottom: 15,
  },
  feature: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 25,
  },
  featureIcon: {
    fontSize: 36,
    marginRight: 20,
  },
  featureText: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 4,
  },
  featureDescription: {
    fontSize: 14,
    color: '#888',
    lineHeight: 20,
  },
  preview: {
    fontSize: 12,
    color: '#888',
    textAlign: 'center',
    marginTop: 20,
  },
});

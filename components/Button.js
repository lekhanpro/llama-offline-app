import { StyleSheet, Text, TouchableOpacity } from 'react-native';

export default function Button({ title, onPress, secondary = false }) {
  return (
    <TouchableOpacity
      style={[styles.button, secondary && styles.secondary]}
      onPress={onPress}
      accessibilityRole="button"
    >
      <Text style={[styles.text, secondary && styles.secondaryText]}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#00ff88',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
    borderWidth: 1,
    borderColor: '#00ff88',
  },
  secondary: {
    backgroundColor: 'transparent',
    borderColor: '#333',
  },
  text: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
  },
  secondaryText: {
    fontWeight: '600',
    color: '#fff',
  },
});

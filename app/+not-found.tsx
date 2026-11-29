import { router } from 'expo-router';
import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

export default function NotFoundScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.code}>404</Text>

      <Text style={styles.title}>Page not found</Text>

      <Text style={styles.description}>
        Sorry, this page does not exist.
      </Text>

      <Pressable
        style={styles.button}
        onPress={() => router.replace('/')}
      >
        <Text style={styles.buttonText}>
          Back to tasks
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F7F4',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  code: {
    fontSize: 64,
    fontWeight: '900',
    color: '#252525',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#252525',
    marginTop: 12,
  },
  description: {
    fontSize: 15,
    color: '#858585',
    marginTop: 8,
  },
  button: {
    backgroundColor: '#252525',
    minHeight: 50,
    paddingHorizontal: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 28,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
});
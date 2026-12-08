
import { StyleSheet, View } from 'react-native';

import AppBar from '@/components/AppBar';
import { ThemedText } from '@/components/themed-text';

export default function SignInScreen() {
  return (
    <View style={styles.container}>
      <AppBar />
      <View style={styles.content}>
        <ThemedText>The sign-in view</ThemedText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    padding: 16,
  },
});

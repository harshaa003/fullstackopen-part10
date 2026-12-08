
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import RepositoryList from '@/components/RepositoryList';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <RepositoryList />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
});

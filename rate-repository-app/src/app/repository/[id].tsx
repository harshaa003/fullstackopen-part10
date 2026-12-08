import {
  ActivityIndicator,
  FlatList,
  Linking,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';

import AppBar from '@/components/AppBar';
import RepositoryItem from '@/components/RepositoryItem';
import ReviewItem from '@/components/ReviewItem';
import useRepository from '@/hooks/useRepository';

const RepositoryDetails = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  const { repository, loading, error } = useRepository(id);

  if (loading) {
    return (
      <View style={styles.container}>
        <AppBar />
        <ActivityIndicator style={styles.loading} />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.container}>
        <AppBar />
        <Text style={styles.message}>
          Error loading repository: {error.message}
        </Text>
      </View>
    );
  }

  if (!repository) {
    return (
      <View style={styles.container}>
        <AppBar />
        <Text style={styles.message}>Repository not found.</Text>
      </View>
    );
  }

  const reviews = repository.reviews.edges.map((edge) => edge.node);

  const RepositoryHeader = () => (
    <View>
      <RepositoryItem repository={repository} />

      <Pressable
        style={styles.button}
        onPress={() => {
          if (repository.url) {
            Linking.openURL(repository.url);
          }
        }}
        disabled={!repository.url}
      >
        <Text style={styles.buttonText}>Open in GitHub</Text>
      </Pressable>

      <Pressable style={styles.backButton} onPress={() => router.back()}>
        <Text style={styles.backButtonText}>Back to repositories</Text>
      </Pressable>

      <Text style={styles.reviewsHeading}>Reviews</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <AppBar />

      <FlatList
        data={reviews}
        renderItem={({ item }) => <ReviewItem review={item} />}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={RepositoryHeader}
        ListEmptyComponent={
          <Text style={styles.message}>No reviews available.</Text>
        }
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e1e4e8',
  },
  loading: {
    marginTop: 30,
  },
  message: {
    padding: 16,
    color: '#777777',
  },
  button: {
    backgroundColor: '#0366d6',
    padding: 14,
    margin: 16,
    borderRadius: 4,
    alignItems: 'center',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  backButton: {
    padding: 14,
    marginHorizontal: 16,
    alignItems: 'center',
  },
  backButtonText: {
    color: '#0366d6',
    fontSize: 16,
    fontWeight: 'bold',
  },
  reviewsHeading: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#24292e',
    marginHorizontal: 16,
    marginTop: 12,
    marginBottom: 8,
  },
  listContent: {
    paddingBottom: 20,
  },
});

export default RepositoryDetails;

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

export default function RepositoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  const {
    repository,
    loading,
    error,
    loadMoreReviews,
    loadingMore,
  } = useRepository(id);

  if (loading && !repository) {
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
        <Text style={styles.message}>{error.message}</Text>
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

  const header = (
    <View>
      <RepositoryItem repository={repository} />

      <Pressable
        style={styles.button}
        onPress={() => {
          if (repository.url) {
            Linking.openURL(repository.url);
          }
        }}
      >
        <Text style={styles.buttonText}>Open in GitHub</Text>
      </Pressable>

      <Pressable style={styles.backButton} onPress={() => router.back()}>
        <Text style={styles.buttonText}>Back</Text>
      </Pressable>

      <Text style={styles.heading}>
        Reviews ({repository.reviews.totalCount})
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <AppBar />

      <FlatList
        data={reviews}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ReviewItem review={item} />}
        ListHeaderComponent={header}
        ListEmptyComponent={
          <Text style={styles.message}>No reviews yet.</Text>
        }
        ListFooterComponent={
          loadingMore ? <ActivityIndicator style={styles.loading} /> :  undefined
        }
        onEndReached={() => {
          void loadMoreReviews();
        }}
        onEndReachedThreshold={0.5}
        contentContainerStyle={styles.content}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    paddingBottom: 24,
  },
  loading: {
    marginTop: 30,
  },
  message: {
    padding: 16,
    color: '#24292e',
  },
  heading: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#24292e',
    padding: 16,
  },
  button: {
    backgroundColor: '#0366d6',
    padding: 12,
    marginHorizontal: 12,
    marginTop: 10,
    borderRadius: 5,
    alignItems: 'center',
  },
  backButton: {
    backgroundColor: '#586069',
    padding: 12,
    marginHorizontal: 12,
    marginTop: 8,
    borderRadius: 5,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});

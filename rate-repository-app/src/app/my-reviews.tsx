
import { gql } from '@apollo/client';
import { useMutation } from '@apollo/client/react';
import { useRouter } from 'expo-router';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import AppBar from '@/components/AppBar';
import ReviewItem from '@/components/ReviewItem';
import useMyReviews from '@/hooks/useMyReviews';

const DELETE_REVIEW = gql`
  mutation DeleteReview($id: ID!) {
    deleteReview(id: $id)
  }
`;

export default function MyReviewsScreen() {
  const { reviews, loading, error, refetch } = useMyReviews();
  const [deleteReview] = useMutation(DELETE_REVIEW);
  const router = useRouter();

  const handleDelete = async (id: string) => {
    try {
      await deleteReview({ variables: { id } });
      await refetch();
    } catch (deleteError) {
      console.log('Delete review failed:', deleteError);
    }
  };

  if (loading && reviews.length === 0) {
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

  return (
    <View style={styles.container}>
      <AppBar />
      <FlatList
        data={reviews}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListHeaderComponent={<Text style={styles.heading}>My reviews</Text>}
        ListEmptyComponent={
          <Text style={styles.message}>You have not written any reviews.</Text>
        }
        renderItem={({ item }) => (
          <View style={styles.reviewContainer}>
            <Pressable
              onPress={() =>
                router.push({
                  pathname: '/repository/[id]',
                  params: { id: item.repository.id },
                })
              }
            >
              <Text style={styles.repositoryName}>
                {item.repository.fullName}
              </Text>
            </Pressable>

            <ReviewItem review={item} />

            <Pressable
              style={styles.deleteButton}
              onPress={() => handleDelete(item.id)}
            >
              <Text style={styles.deleteText}>Delete review</Text>
            </Pressable>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  loading: {
    marginTop: 30,
  },
  list: {
    padding: 12,
    paddingBottom: 30,
  },
  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#24292e',
    marginBottom: 16,
  },
  reviewContainer: {
    marginBottom: 18,
  },
  repositoryName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0366d6',
    marginBottom: 6,
  },
  deleteButton: {
    alignSelf: 'flex-end',
    backgroundColor: '#d73a4a',
    padding: 10,
    borderRadius: 5,
    marginTop: 6,
  },
  deleteText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  message: {
    padding: 16,
    color: '#24292e',
  },
});

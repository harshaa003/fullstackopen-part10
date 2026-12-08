import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import type { Review } from '@/hooks/useRepository';

type Props = {
  review: Review;
};

const formatDate = (date: string): string => {
  return new Date(date).toLocaleDateString('en-GB');
};

const ReviewItem = ({ review }: Props) => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <ThemedText style={styles.username}>
          {review.user.username}
        </ThemedText>

        <ThemedText style={styles.rating}>
          Rating: {review.rating}/100
        </ThemedText>
      </View>

      <ThemedText style={styles.date}>
        {formatDate(review.createdAt)}
      </ThemedText>

      <ThemedText style={styles.text}>
        {review.text}
      </ThemedText>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    padding: 16,
    marginHorizontal: 12,
    marginVertical: 6,
    borderRadius: 8,
    elevation: 2,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  username: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#24292e',
  },
  rating: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#0366d6',
  },
  date: {
    fontSize: 12,
    color: '#777777',
    marginTop: 5,
  },
  text: {
    fontSize: 14,
    marginTop: 12,
    lineHeight: 20,
    color: '#24292e',
  },
});

export default ReviewItem;
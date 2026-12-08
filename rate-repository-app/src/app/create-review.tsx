
import { StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';

import AppBar from '@/components/AppBar';
import CreateReviewForm, {
  type CreateReviewFormValues,
} from '@/components/CreateReviewForm';
import useCreateReview from '@/hooks/useCreateReview';

export default function CreateReviewScreen() {
  const [createReview, result] = useCreateReview();
  const router = useRouter();

  const handleSubmit = async (values: CreateReviewFormValues) => {
    try {
      const response = await createReview({
        variables: {
          review: {
            ownerName: values.ownerName.trim(),
            repositoryName: values.repositoryName.trim(),
            rating: Number(values.rating),
            text: values.text.trim() || undefined,
          },
        },
      });

      const repositoryId = response.data?.createReview.repositoryId;

      if (repositoryId) {
        router.replace({
          pathname: '/repository/[id]',
          params: { id: repositoryId },
        });
      }
    } catch (error) {
      console.log('Create review failed:', error);
    }
  };

  return (
    <View style={styles.container}>
      <AppBar />

      <CreateReviewForm onSubmit={handleSubmit} />

      {result.error && (
        <Text style={styles.error}>
          {result.error.message}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  error: {
    color: '#d73a4a',
    paddingHorizontal: 16,
  },
});

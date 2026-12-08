
import { useFormik } from 'formik';
import * as yup from 'yup';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { Fonts } from '@/constants/theme';

export type CreateReviewFormValues = {
  ownerName: string;
  repositoryName: string;
  rating: string;
  text: string;
};

type Props = {
  onSubmit: (values: CreateReviewFormValues) => Promise<void>;
};

const validationSchema = yup.object({
  ownerName: yup.string().required('Repository owner is required'),
  repositoryName: yup.string().required('Repository name is required'),
  rating: yup
    .number()
    .typeError('Rating must be a number')
    .integer('Rating must be a whole number')
    .min(0, 'Rating must be at least 0')
    .max(100, 'Rating cannot exceed 100')
    .required('Rating is required'),
  text: yup.string(),
});

const CreateReviewForm = ({ onSubmit }: Props) => {
  const formik = useFormik<CreateReviewFormValues>({
    initialValues: {
      ownerName: '',
      repositoryName: '',
      rating: '',
      text: '',
    },
    validationSchema,
    onSubmit,
  });

  const renderError = (field: keyof CreateReviewFormValues) => {
    const error = formik.touched[field] && formik.errors[field];

    return error ? <Text style={styles.error}>{error}</Text> : null;
  };

  return (
    <View style={styles.content}>
      <Text style={styles.heading}>Create a review</Text>

      <TextInput
        style={styles.input}
        placeholder="Repository owner"
        value={formik.values.ownerName}
        onChangeText={formik.handleChange('ownerName')}
        onBlur={formik.handleBlur('ownerName')}
        autoCapitalize="none"
      />
      {renderError('ownerName')}

      <TextInput
        style={styles.input}
        placeholder="Repository name"
        value={formik.values.repositoryName}
        onChangeText={formik.handleChange('repositoryName')}
        onBlur={formik.handleBlur('repositoryName')}
        autoCapitalize="none"
      />
      {renderError('repositoryName')}

      <TextInput
        style={styles.input}
        placeholder="Rating (0–100)"
        value={formik.values.rating}
        onChangeText={formik.handleChange('rating')}
        onBlur={formik.handleBlur('rating')}
        keyboardType="numeric"
      />
      {renderError('rating')}

      <TextInput
        style={[styles.input, styles.reviewInput]}
        placeholder="Review (optional)"
        value={formik.values.text}
        onChangeText={formik.handleChange('text')}
        onBlur={formik.handleBlur('text')}
        multiline
        textAlignVertical="top"
      />
      {renderError('text')}

      <Pressable
        accessibilityRole="button"
        style={styles.button}
        onPress={() => formik.handleSubmit()}
        disabled={formik.isSubmitting}
      >
        <Text style={styles.buttonText}>Create a review</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  content: {
    padding: 16,
  },
  heading: {
    fontFamily: Fonts.sans,
    fontSize: 22,
    fontWeight: 'bold',
    color: '#24292e',
    marginBottom: 16,
  },
  input: {
    fontFamily: Fonts.sans,
    minHeight: 48,
    borderWidth: 1,
    borderColor: '#cccccc',
    borderRadius: 4,
    paddingHorizontal: 12,
    marginBottom: 8,
    backgroundColor: '#ffffff',
    color: '#24292e',
  },
  reviewInput: {
    minHeight: 110,
    paddingTop: 12,
  },
  error: {
    fontFamily: Fonts.sans,
    color: '#d73a4a',
    marginBottom: 8,
  },
  button: {
    backgroundColor: '#0366d6',
    padding: 14,
    borderRadius: 4,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonText: {
    fontFamily: Fonts.sans,
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default CreateReviewForm;

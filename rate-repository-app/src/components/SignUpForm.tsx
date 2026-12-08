
import { Formik } from 'formik';
import * as Yup from 'yup';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

export type SignUpFormValues = {
  username: string;
  password: string;
};

type Props = {
  onSubmit: (values: SignUpFormValues) => Promise<void>;
};

const validationSchema = Yup.object().shape({
  username: Yup.string()
    .min(1, 'Username is required')
    .max(30, 'Username must be at most 30 characters')
    .required('Username is required'),
  password: Yup.string()
    .min(5, 'Password must be at least 5 characters')
    .max(50, 'Password must be at most 50 characters')
    .required('Password is required'),
});

const SignUpForm = ({ onSubmit }: Props) => {
  return (
    <Formik
      initialValues={{ username: '', password: '' }}
      validationSchema={validationSchema}
      onSubmit={onSubmit}
    >
      {({
        handleChange,
        handleBlur,
        handleSubmit,
        values,
        errors,
        touched,
        isSubmitting,
      }) => (
        <View style={styles.container}>
          <Text style={styles.heading}>Create an account</Text>

          <TextInput
            style={styles.input}
            placeholder="Username"
            value={values.username}
            onChangeText={handleChange('username')}
            onBlur={handleBlur('username')}
            autoCapitalize="none"
          />
          {touched.username && errors.username ? (
            <Text style={styles.error}>{errors.username}</Text>
          ) : null}

          <TextInput
            style={styles.input}
            placeholder="Password"
            value={values.password}
            onChangeText={handleChange('password')}
            onBlur={handleBlur('password')}
            secureTextEntry
          />
          {touched.password && errors.password ? (
            <Text style={styles.error}>{errors.password}</Text>
          ) : null}

          <Pressable
            style={styles.button}
            disabled={isSubmitting}
            onPress={() => handleSubmit()}
          >
            <Text style={styles.buttonText}>Sign up</Text>
          </Pressable>
        </View>
      )}
    </Formik>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    gap: 12,
  },
  heading: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#24292e',
  },
  input: {
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 5,
    padding: 12,
    backgroundColor: '#fff',
  },
  error: {
    color: '#d73a4a',
  },
  button: {
    backgroundColor: '#0366d6',
    padding: 14,
    borderRadius: 5,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});

export default SignUpForm;

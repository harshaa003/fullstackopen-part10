
import { useFormik } from 'formik';
import * as yup from 'yup';
import { useRouter } from 'expo-router';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import AppBar from '@/components/AppBar';
import { Fonts } from '@/constants/theme';
import useSignIn from '@/hooks/useSignIn';

const validationSchema = yup.object({
  username: yup.string().required('Username is required'),
  password: yup.string().required('Password is required'),
});

export default function SignInScreen() {
  const [signIn] = useSignIn();
  const router = useRouter();

  const formik = useFormik({
    initialValues: {
      username: '',
      password: '',
    },
    validationSchema,
    onSubmit: async (values) => {
      try {
        const data = await signIn({
          username: values.username.trim(),
          password: values.password,
        });

        if (data?.accessToken) {
          router.replace('/');
        }
      } catch (error) {
        console.log('Sign in failed:', error);
      }
    },
  });

  return (
    <View style={styles.container}>
      <AppBar />

      <View style={styles.content}>
        <Text style={styles.heading}>Sign in</Text>

        <TextInput
          style={[
            styles.input,
            formik.touched.username &&
              formik.errors.username &&
              styles.invalidInput,
          ]}
          placeholder="Username"
          value={formik.values.username}
          onChangeText={formik.handleChange('username')}
          onBlur={formik.handleBlur('username')}
          autoCapitalize="none"
        />

        {formik.touched.username && formik.errors.username && (
          <Text style={styles.error}>{formik.errors.username}</Text>
        )}

        <TextInput
          style={[
            styles.input,
            formik.touched.password &&
              formik.errors.password &&
              styles.invalidInput,
          ]}
          placeholder="Password"
          value={formik.values.password}
          onChangeText={formik.handleChange('password')}
          onBlur={formik.handleBlur('password')}
          secureTextEntry
          autoCapitalize="none"
        />

        {formik.touched.password && formik.errors.password && (
          <Text style={styles.error}>{formik.errors.password}</Text>
        )}

        <Pressable
          style={styles.button}
          onPress={() => formik.handleSubmit()}
        >
          <Text style={styles.buttonText}>Sign in</Text>
        </Pressable>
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
  heading: {
    fontFamily: Fonts.sans,
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#24292e',
  },
  input: {
    fontFamily: Fonts.sans,
    height: 48,
    borderWidth: 1,
    borderColor: '#cccccc',
    borderRadius: 4,
    paddingHorizontal: 12,
    marginBottom: 8,
    backgroundColor: '#ffffff',
    color: '#24292e',
  },
  invalidInput: {
    borderColor: '#d73a4a',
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

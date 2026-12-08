
import { useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import AppBar from '@/components/AppBar';
import SignUpForm, { type SignUpFormValues } from '@/components/SignUpForm';
import useSignUp from '@/hooks/useSignUp';

export default function SignUpScreen() {
  const [createUser, { error }] = useSignUp();
  const router = useRouter();

  const handleSubmit = async (values: SignUpFormValues) => {
    try {
      await createUser({
        variables: {
          user: {
            username: values.username.trim(),
            password: values.password,
          },
        },
      });

      router.replace('/(tabs)/signin');
    } catch (submitError) {
      console.log('Sign up failed:', submitError);
    }
  };

  return (
    <View style={styles.container}>
      <AppBar />
      <SignUpForm onSubmit={handleSubmit} />
      {error ? <Text style={styles.error}>{error.message}</Text> : null}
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

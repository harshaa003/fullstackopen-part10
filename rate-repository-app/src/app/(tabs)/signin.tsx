
import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import AppBar from '@/components/AppBar';
import SignInForm, { type SignInFormValues } from '@/components/SignInForm';
import useSignIn from '@/hooks/useSignIn';

export default function SignInScreen() {
  const [signIn] = useSignIn();
  const router = useRouter();

  const handleSubmit = async (values: SignInFormValues) => {
    try {
      const data = await signIn({
        username: values.username.trim(),
        password: values.password,
      });

      if (data?.accessToken) {
        router.replace('/(tabs)/index');
      }
    } catch (error) {
      console.log('Sign in failed:', error);
    }
  };

  return (
    <View style={styles.container}>
      <AppBar />
      <SignInForm onSubmit={handleSubmit} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
});

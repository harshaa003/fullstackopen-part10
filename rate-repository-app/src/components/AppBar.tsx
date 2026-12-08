
import { gql } from '@apollo/client';
import { useApolloClient, useQuery } from '@apollo/client/react';
import { Link } from 'expo-router';
import Constants from 'expo-constants';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import useAuthStorage from '@/hooks/useAuthStorage';

const ME = gql`
  query {
    me {
      id
      username
    }
  }
`;

type MeData = {
  me: {
    id: string;
    username: string;
  } | null;
};

const AppBar = () => {
  const { data } = useQuery<MeData>(ME);
  const client = useApolloClient();
  const authStorage = useAuthStorage();

  const signOut = async () => {
    try {
      await authStorage.removeAccessToken();
      await client.resetStore();
    } catch (error) {
      console.log('Sign out failed:', error);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.tabs}
      >
        <Link href="/(tabs)" asChild>
          <Pressable>
            <Text style={styles.tabText}>Repositories</Text>
          </Pressable>
        </Link>

        {data?.me ? (
          <>
            <Link href="/create-review" asChild>
              <Pressable>
                <Text style={styles.tabText}>Create a review</Text>
              </Pressable>
            </Link>

            <Link href="/my-reviews" asChild>
              <Pressable>
                <Text style={styles.tabText}>My reviews</Text>
              </Pressable>
            </Link>

            <Pressable onPress={signOut}>
              <Text style={styles.tabText}>Sign out</Text>
            </Pressable>
          </>
        ) : (
          <>
            <Link href="/(tabs)/signin" asChild>
              <Pressable>
                <Text style={styles.tabText}>Sign in</Text>
              </Pressable>
            </Link>

            <Link href="/signup" asChild>
              <Pressable>
                <Text style={styles.tabText}>Sign up</Text>
              </Pressable>
            </Link>
          </>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingTop: Constants.statusBarHeight,
    backgroundColor: '#24292e',
  },
  tabs: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  tabText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
});

export default AppBar;

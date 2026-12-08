
import { gql } from '@apollo/client';
import { useApolloClient, useMutation } from '@apollo/client/react';

import useAuthStorage from '@/hooks/useAuthStorage';

type Credentials = {
  username: string;
  password: string;
};

type AuthenticateResponse = {
  authenticate: {
    accessToken: string;
  };
};

type AuthenticateVariables = {
  credentials: Credentials;
};

const AUTHENTICATE = gql`
  mutation Authenticate($credentials: AuthenticateInput!) {
    authenticate(credentials: $credentials) {
      accessToken
    }
  }
`;

const useSignIn = () => {
  const client = useApolloClient();
  const authStorage = useAuthStorage();

  const [mutate, result] = useMutation<
    AuthenticateResponse,
    AuthenticateVariables
  >(AUTHENTICATE);

  const signIn = async (credentials: Credentials) => {
    const response = await mutate({
      variables: { credentials },
    });

    const accessToken = response.data?.authenticate.accessToken;

    if (accessToken) {
      await authStorage.setAccessToken(accessToken);
      await client.resetStore();
    }

    return response.data?.authenticate;
  };

  return [signIn, result] as const;
};

export default useSignIn;

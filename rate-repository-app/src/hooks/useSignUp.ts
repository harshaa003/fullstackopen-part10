
import { gql } from '@apollo/client';
import { useMutation } from '@apollo/client/react';

const CREATE_USER = gql`
  mutation CreateUser($user: CreateUserInput!) {
    createUser(user: $user) {
      id
      username
    }
  }
`;

type CreateUserVariables = {
  user: {
    username: string;
    password: string;
  };
};

type CreateUserResponse = {
  createUser: {
    id: string;
    username: string;
  };
};

const useSignUp = () =>
  useMutation<CreateUserResponse, CreateUserVariables>(CREATE_USER);

export default useSignUp;

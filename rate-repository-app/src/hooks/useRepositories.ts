
import { gql } from '@apollo/client';
import { useQuery } from '@apollo/client/react';

import type { Repository } from '@/components/RepositoryItem';

const GET_REPOSITORIES = gql`
  query {
    repositories {
      edges {
        node {
          id
          fullName
          description
          language
          forksCount
          stargazersCount
          ratingAverage
          reviewCount
          ownerAvatarUrl
          url
        }
      }
    }
  }
`;

type RepositoriesData = {
  repositories: {
    edges: {
      node: Repository;
    }[];
  };
};

const useRepositories = () => {
  const { data, loading, error } = useQuery<RepositoriesData>(
    GET_REPOSITORIES,
    {
      fetchPolicy: 'cache-and-network',
    },
  );

  const repositories = data?.repositories.edges.map((edge) => edge.node) ?? [];

  return {
    repositories,
    loading,
    error,
  };
};

export default useRepositories;

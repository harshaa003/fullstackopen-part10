
import { gql } from '@apollo/client';
import { useQuery } from '@apollo/client/react';

import type { Repository } from '@/components/RepositoryItem';

const GET_REPOSITORIES = gql`
  query Repositories(
    $first: Int!
    $orderBy: AllRepositoriesOrderBy!
    $orderDirection: OrderDirection!
    $searchKeyword: String
  ) {
    repositories(
      first: $first
      orderBy: $orderBy
      orderDirection: $orderDirection
      searchKeyword: $searchKeyword
    ) {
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

export type RepositoryOrderBy = 'CREATED_AT' | 'RATING_AVERAGE';
export type RepositoryOrderDirection = 'ASC' | 'DESC';

type RepositoriesData = {
  repositories: {
    edges: {
      node: Repository;
    }[];
  };
};

type RepositoriesVariables = {
  first: number;
  orderBy: RepositoryOrderBy;
  orderDirection: RepositoryOrderDirection;
  searchKeyword: string;
};

const useRepositories = (
  orderBy: RepositoryOrderBy = 'CREATED_AT',
  orderDirection: RepositoryOrderDirection = 'DESC',
  searchKeyword = '',
) => {
  const { data, loading, error } = useQuery<
    RepositoriesData,
    RepositoriesVariables
  >(GET_REPOSITORIES, {
    variables: {
      first: 30,
      orderBy,
      orderDirection,
      searchKeyword: searchKeyword.trim(),
    },
    fetchPolicy: 'cache-and-network',
  });

  const repositories =
    data?.repositories.edges.map((edge) => edge.node) ?? [];

  return { repositories, loading, error };
};

export default useRepositories;

import { gql } from '@apollo/client';
import { useQuery } from '@apollo/client/react';

import type { Repository } from '@/components/RepositoryItem';

export type Review = {
  id: string;
  text: string;
  rating: number;
  createdAt: string;
  user: {
    id: string;
    username: string;
  };
};

type RepositoryWithReviews = Repository & {
  reviews: {
    edges: {
      node: Review;
    }[];
  };
};

const GET_REPOSITORY = gql`
  query Repository($repositoryId: ID!) {
    repository(id: $repositoryId) {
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
      reviews {
        edges {
          node {
            id
            text
            rating
            createdAt
            user {
              id
              username
            }
          }
        }
      }
    }
  }
`;

type RepositoryData = {
  repository: RepositoryWithReviews | null;
};

type RepositoryVariables = {
  repositoryId: string;
};

const useRepository = (repositoryId: string) => {
  const { data, loading, error } = useQuery<
    RepositoryData,
    RepositoryVariables
  >(GET_REPOSITORY, {
    variables: { repositoryId },
    skip: !repositoryId,
  });

  return {
    repository: data?.repository ?? null,
    loading,
    error,
  };
};

export default useRepository;
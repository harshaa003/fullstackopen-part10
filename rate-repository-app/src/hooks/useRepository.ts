
import { gql } from '@apollo/client';
import { useQuery } from '@apollo/client/react';
import { useRef, useState } from 'react';

import type { Repository } from '@/components/RepositoryItem';

export type Review = {
  id: string;
  text: string | null;
  rating: number;
  createdAt: string;
  user: {
    id: string;
    username: string;
  };
};

type ReviewEdge = {
  cursor: string;
  node: Review;
};

type ReviewConnection = {
  totalCount: number;
  pageInfo: {
    hasNextPage: boolean;
    endCursor: string | null;
  };
  edges: ReviewEdge[];
};

type RepositoryWithReviews = Repository & {
  reviews: ReviewConnection;
};

const GET_REPOSITORY = gql`
  query Repository(
    $repositoryId: ID!
    $first: Int!
    $after: String
  ) {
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
      reviews(first: $first, after: $after) {
        totalCount
        pageInfo {
          hasNextPage
          endCursor
        }
        edges {
          cursor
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
  first: number;
  after?: string;
};

const useRepository = (repositoryId: string) => {
  const [loadingMore, setLoadingMore] = useState(false);
  const loadingMoreRef = useRef(false);

  const {
    data,
    loading,
    error,
    fetchMore,
  } = useQuery<RepositoryData, RepositoryVariables>(GET_REPOSITORY, {
    variables: {
      repositoryId,
      first: 5,
    },
    skip: !repositoryId,
    fetchPolicy: 'cache-and-network',
    notifyOnNetworkStatusChange: true,
  });

  const loadMoreReviews = async () => {
    const pageInfo = data?.repository?.reviews.pageInfo;

    if (
      !pageInfo?.hasNextPage ||
      !pageInfo.endCursor ||
      loadingMoreRef.current
    ) {
      return;
    }

    loadingMoreRef.current = true;
    setLoadingMore(true);

    try {
      await fetchMore({
        variables: {
          repositoryId,
          first: 5,
          after: pageInfo.endCursor,
        },
        updateQuery: (previousResult, { fetchMoreResult }) => {
          const previousRepository = previousResult.repository;
          const nextRepository = fetchMoreResult?.repository;

          if (!previousRepository || !nextRepository) {
            return previousResult;
          }

          return {
            ...previousResult,
            repository: {
              ...previousRepository,
              reviews: {
                ...nextRepository.reviews,
                edges: [
                  ...previousRepository.reviews.edges,
                  ...nextRepository.reviews.edges,
                ],
              },
            },
          };
        },
      });
    } finally {
      loadingMoreRef.current = false;
      setLoadingMore(false);
    }
  };

  return {
    repository: data?.repository ?? null,
    loading,
    error,
    loadMoreReviews,
    loadingMore,
  };
};

export default useRepository;

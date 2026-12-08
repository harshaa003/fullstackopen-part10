
import { gql } from '@apollo/client';
import { useQuery } from '@apollo/client/react';

import type { Repository } from '@/components/RepositoryItem';
import type { Review } from '@/hooks/useRepository';

export const MY_REVIEWS = gql`
  query MyReviews {
    me {
      id
      username
      reviews(first: 30) {
        totalCount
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
            repository {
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
    }
  }
`;

export type MyReview = Review & {
  repository: Repository;
};

type MyReviewsData = {
  me: {
    id: string;
    username: string;
    reviews: {
      totalCount: number;
      edges: {
        node: MyReview;
      }[];
    };
  } | null;
};

const useMyReviews = () => {
  const { data, loading, error, refetch } =
    useQuery<MyReviewsData>(MY_REVIEWS, {
      fetchPolicy: 'cache-and-network',
    });

  const reviews = data?.me?.reviews.edges.map((edge) => edge.node) ?? [];

  return { reviews, loading, error, refetch };
};

export default useMyReviews;

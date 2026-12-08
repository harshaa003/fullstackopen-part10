
import { gql } from '@apollo/client';
import { useMutation } from '@apollo/client/react';

type ReviewInput = {
  ownerName: string;
  repositoryName: string;
  rating: number;
  text?: string;
};

type CreateReviewResponse = {
  createReview: {
    repositoryId: string;
  };
};

type CreateReviewVariables = {
  review: ReviewInput;
};

const CREATE_REVIEW = gql`
  mutation CreateReview($review: CreateReviewInput!) {
    createReview(review: $review) {
      repositoryId
    }
  }
`;

const useCreateReview = () => {
  return useMutation<CreateReviewResponse, CreateReviewVariables>(
    CREATE_REVIEW
  );
};

export default useCreateReview;

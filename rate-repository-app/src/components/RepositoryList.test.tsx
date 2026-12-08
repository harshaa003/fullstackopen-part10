import { beforeEach, describe, expect, it, jest } from '@jest/globals';
import { render, screen, within } from '@testing-library/react-native';

import RepositoryList from './RepositoryList';
import useRepositories from '@/hooks/useRepositories';

jest.mock('@/hooks/useRepositories');

const mockRepositories = [
  {
    id: 'jaredpalmer.formik',
    fullName: 'jaredpalmer/formik',
    description: 'Build forms in React, without the tears',
    language: 'TypeScript',
    forksCount: 1619,
    stargazersCount: 21856,
    ratingAverage: 88,
    reviewCount: 3,
    ownerAvatarUrl: 'https://avatars2.githubusercontent.com/u/4060187?v=4',
  },
  {
    id: 'async-library.react-async',
    fullName: 'async-library/react-async',
    description: 'Flexible promise-based React data loader',
    language: 'JavaScript',
    forksCount: 69,
    stargazersCount: 1760,
    ratingAverage: 72,
    reviewCount: 3,
    ownerAvatarUrl: 'https://avatars1.githubusercontent.com/u/54310907?v=4',
  },
];

describe('RepositoryList', () => {
  beforeEach(() => {
    jest.mocked(useRepositories).mockReturnValue({
      repositories: mockRepositories,
      loading: false,
      error: undefined,
    });
  });

  it('renders repository information correctly', async () => {
  await render(<RepositoryList />);

    const repositoryItems = screen.getAllByTestId('repositoryItem');

    expect(repositoryItems).toHaveLength(2);

    const firstRepository = within(repositoryItems[0]);

    expect(firstRepository.getByText('jaredpalmer/formik')).toBeTruthy();
    expect(firstRepository.getByText('Build forms in React, without the tears')).toBeTruthy();
    expect(firstRepository.getByText('TypeScript')).toBeTruthy();
    expect(firstRepository.getByText('1.6k')).toBeTruthy();
    expect(firstRepository.getByText('21.9k')).toBeTruthy();
    expect(firstRepository.getByText('88')).toBeTruthy();
    expect(firstRepository.getByText('3')).toBeTruthy();

    const secondRepository = within(repositoryItems[1]);

    expect(secondRepository.getByText('async-library/react-async')).toBeTruthy();
    expect(secondRepository.getByText('Flexible promise-based React data loader')).toBeTruthy();
    expect(secondRepository.getByText('JavaScript')).toBeTruthy();
    expect(secondRepository.getByText('69')).toBeTruthy();
    expect(secondRepository.getByText('1.8k')).toBeTruthy();
    expect(secondRepository.getByText('72')).toBeTruthy();
    expect(secondRepository.getByText('3')).toBeTruthy();
  });
});

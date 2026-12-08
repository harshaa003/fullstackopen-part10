
import { useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';

import useRepositories, {
  type RepositoryOrderBy,
  type RepositoryOrderDirection,
} from '@/hooks/useRepositories';

import RepositoryItem from './RepositoryItem';

const ItemSeparator = () => <View style={styles.separator} />;

type SortOption = 'latest' | 'highest' | 'lowest';

const RepositoryList = () => {
  const [sort, setSort] = useState<SortOption>('latest');
  const [keyword, setKeyword] = useState('');

  const orderBy: RepositoryOrderBy =
    sort === 'latest' ? 'CREATED_AT' : 'RATING_AVERAGE';

  const orderDirection: RepositoryOrderDirection =
    sort === 'lowest' ? 'ASC' : 'DESC';

  const { repositories, loading, error } = useRepositories(
    orderBy,
    orderDirection,
    keyword,
  );

  const router = useRouter();

  const sortButton = (value: SortOption, label: string) => (
    <Pressable
      style={[styles.sortButton, sort === value && styles.selectedButton]}
      onPress={() => setSort(value)}
    >
      <Text style={styles.sortText}>{label}</Text>
    </Pressable>
  );

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.search}
        placeholder="Search repositories"
        value={keyword}
        onChangeText={setKeyword}
        autoCapitalize="none"
      />

      <View style={styles.sortContainer}>
        {sortButton('latest', 'Latest')}
        {sortButton('highest', 'Highest rated')}
        {sortButton('lowest', 'Lowest rated')}
      </View>

      <FlatList
        data={repositories}
        renderItem={({ item }) => (
          <Pressable
            onPress={() =>
              router.push({
                pathname: '/repository/[id]',
                params: { id: item.id },
              })
            }
          >
            <RepositoryItem repository={item} />
          </Pressable>
        )}
        keyExtractor={(item) => item.id}
        ItemSeparatorComponent={ItemSeparator}
        contentContainerStyle={styles.contentContainer}
        ListEmptyComponent={
          error ? (
            <Text style={styles.message}>
              Error loading repositories: {error.message}
            </Text>
          ) : loading ? (
            <ActivityIndicator style={styles.loading} />
          ) : (
            <Text style={styles.message}>No repositories found.</Text>
          )
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  search: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    margin: 12,
    padding: 10,
  },
  sortContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    paddingHorizontal: 12,
    paddingBottom: 12,
  },
  sortButton: {
    backgroundColor: '#e1e4e8',
    padding: 9,
    borderRadius: 5,
  },
  selectedButton: {
    backgroundColor: '#0366d6',
  },
  sortText: {
    color: '#24292e',
    fontWeight: '600',
  },
  separator: {
    height: 10,
  },
  contentContainer: {
    paddingBottom: 20,
  },
  loading: {
    marginTop: 30,
  },
  message: {
    padding: 16,
    color: '#24292e',
  },
});

export default RepositoryList;

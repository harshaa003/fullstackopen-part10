import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import useRepositories from '@/hooks/useRepositories';

import RepositoryItem from './RepositoryItem';

const ItemSeparator = () => <View style={styles.separator} />;

const RepositoryList = () => {
  const { repositories, loading, error } = useRepositories();

  if (loading && repositories.length === 0) {
    return <ActivityIndicator style={styles.loading} />;
  }

  if (error) {
    return (
      <Text style={styles.message}>
        Error loading repositories: {error.message}
      </Text>
    );
  }

  return (
    <FlatList
      data={repositories}
      renderItem={({ item }) => <RepositoryItem repository={item} />}
      keyExtractor={(item) => item.id}
      ItemSeparatorComponent={ItemSeparator}
      contentContainerStyle={styles.contentContainer}
    />
  );
};

const styles = StyleSheet.create({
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
    color: '#d73a4a',
  },
});

export default RepositoryList;
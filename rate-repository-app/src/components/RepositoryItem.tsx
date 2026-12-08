
import { Image, StyleSheet, View } from 'react-native';

import { Colors } from '@/constants/theme';
import { ThemedText } from '@/components/themed-text';

export type Repository = {
  id: string;
  fullName: string;
  description: string;
  language: string;
  forksCount: number;
  stargazersCount: number;
  ratingAverage: number;
  reviewCount: number;
  ownerAvatarUrl: string;
  url?: string;
};

type Props = {
  repository: Repository;
};

type StatProps = {
  label: string;
  value: number;
};

const formatCount = (value: number): string => {
  if (value >= 1000) {
    return `${(value / 1000).toFixed(1)}k`;
  }

  return value.toString();
};

const Stat = ({ label, value }: StatProps) => (
  <View style={styles.stat}>
    <ThemedText style={styles.statValue}>
      {formatCount(value)}
    </ThemedText>
    <ThemedText style={styles.statLabel} themeColor="textSecondary">
      {label}
    </ThemedText>
  </View>
);

const RepositoryItem = ({ repository }: Props) => {
  return (
    <View style={styles.container} testID="repositoryItem">
      <View style={styles.header}>
        <Image
          style={styles.avatar}
          source={{ uri: repository.ownerAvatarUrl }}
        />

        <View style={styles.repositoryInfo}>
          <ThemedText style={styles.fullName}>
            {repository.fullName}
          </ThemedText>

          <ThemedText style={styles.description} themeColor="textSecondary">
            {repository.description}
          </ThemedText>

          <View style={styles.languageContainer}>
            <ThemedText style={styles.language}>
              {repository.language}
            </ThemedText>
          </View>
        </View>
      </View>

      <View style={styles.statsContainer}>
        <Stat label="Stars" value={repository.stargazersCount} />
        <Stat label="Forks" value={repository.forksCount} />
        <Stat label="Reviews" value={repository.reviewCount} />
        <Stat label="Rating" value={repository.ratingAverage} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 8,
    marginHorizontal: 12,
    marginVertical: 6,
    elevation: 2,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  avatar: {
    width: 55,
    height: 55,
    borderRadius: 6,
    marginRight: 16,
  },
  repositoryInfo: {
    flex: 1,
  },
 fullName: {
  fontSize: 18,
  fontWeight: 'bold',
  marginBottom: 6,
  color: '#24292e',
},
  description: {
    fontSize: 14,
    marginBottom: 10,
  },
  languageContainer: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.light.primary,
    borderRadius: 4,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  language: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 20,
  },
  stat: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#24292e',
  },
  statLabel: {
    fontSize: 12,
    marginTop: 4,
  },
});

export default RepositoryItem;

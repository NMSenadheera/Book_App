import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { FlatList, SafeAreaView, StyleSheet, Text, View } from 'react-native';

import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import type { FavouritesStackParamList } from '../../../app/navigation/types';
import { useTheme } from '../../../theme/ThemeProvider';
import { FavouriteBookRow } from '../components/FavouriteBookRow';
import { toggleFavourite } from '../favouritesSlice';

type Props = NativeStackScreenProps<FavouritesStackParamList, 'Favourites'>;

export function FavouritesScreen({ navigation }: Props) {
  const dispatch = useAppDispatch();
  const theme = useTheme();
  const workIds = useAppSelector((state) => state.favourites.workIds);
  const styles = StyleSheet.create({
    container: {
      backgroundColor: theme.colors.background,
      flex: 1,
    },
    header: {
      gap: theme.spacing.xs,
      padding: theme.spacing.lg,
    },
    title: {
      color: theme.colors.text,
      fontSize: theme.typography.title,
      fontWeight: '700',
    },
    subtitle: {
      color: theme.colors.secondaryText,
      fontSize: theme.typography.body,
    },
    list: {
      flexGrow: 1,
      gap: theme.spacing.md,
      paddingBottom: theme.spacing.lg,
      paddingHorizontal: theme.spacing.lg,
    },
    emptyState: {
      alignItems: 'center',
      flex: 1,
      justifyContent: 'center',
      padding: theme.spacing.lg,
    },
    emptyText: {
      color: theme.colors.secondaryText,
      fontSize: theme.typography.body,
      textAlign: 'center',
    },
  });

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Your favourites</Text>
        <Text style={styles.subtitle}>
          Books you save will be waiting here.
        </Text>
      </View>
      {workIds.length > 0 ? (
        <FlatList
          contentContainerStyle={styles.list}
          data={workIds}
          keyExtractor={(workId) => workId}
          renderItem={({ item: workId }) => (
            <FavouriteBookRow
              onOpen={() => navigation.navigate('Details', { workId })}
              onRemove={() => dispatch(toggleFavourite(workId))}
              workId={workId}
            />
          )}
        />
      ) : (
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>
            You haven’t saved any books yet. Tap the heart on a book to add it
            here.
          </Text>
        </View>
      )}
    </SafeAreaView>
  );
}

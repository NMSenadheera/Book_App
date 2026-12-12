import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useLayoutEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';

import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import type { HomeStackParamList } from '../../../app/navigation/types';
import { ActionButton } from '../../../components/ActionButton';
import { useTheme } from '../../../theme/ThemeProvider';
import { BookCard } from '../components/BookCard';
import { SubjectChips } from '../components/SubjectChips';
import { useGetBooksBySubjectQuery } from '../api/openLibraryApi';
import type { BookSubject } from '../types';
import { toggleFavourite } from '../../favourites/favouritesSlice';

type Props = NativeStackScreenProps<HomeStackParamList, 'Home'>;

export function HomeScreen({ navigation }: Props) {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const { width } = useWindowDimensions();
  const firstName = useAppSelector((state) => state.auth.user?.firstName);
  const favouriteWorkIds = useAppSelector(
    (state) => state.favourites.workIds,
  );
  const [selectedSubject, setSelectedSubject] =
    useState<BookSubject>('fiction');
  const {
    currentData: books,
    error,
    isError,
    isFetching,
    refetch,
  } = useGetBooksBySubjectQuery(selectedSubject);
  const columns = width >= 700 ? 2 : 1;
  const styles = StyleSheet.create({
    container: {
      backgroundColor: theme.colors.background,
      flex: 1,
    },
    header: {
      gap: theme.spacing.sm,
      paddingBottom: theme.spacing.md,
      paddingTop: theme.spacing.md,
    },
    heading: {
      color: theme.colors.text,
      fontSize: theme.typography.subtitle,
      fontWeight: '700',
      paddingHorizontal: theme.spacing.lg,
    },
    subheading: {
      color: theme.colors.secondaryText,
      fontSize: theme.typography.body,
      paddingHorizontal: theme.spacing.lg,
    },
    list: {
      flexGrow: 1,
      paddingBottom: theme.spacing.lg,
      paddingHorizontal: theme.spacing.lg,
    },
    row: {
      gap: theme.spacing.md,
      justifyContent: 'space-between',
    },
    item: {
      width: columns === 2 ? '48%' : '100%',
    },
    separator: {
      height: theme.spacing.md,
    },
    state: {
      alignItems: 'center',
      flex: 1,
      gap: theme.spacing.md,
      justifyContent: 'center',
      padding: theme.spacing.lg,
    },
    stateText: {
      color: theme.colors.secondaryText,
      fontSize: theme.typography.body,
      textAlign: 'center',
    },
    errorText: {
      color: theme.colors.error,
      fontSize: theme.typography.body,
      textAlign: 'center',
    },
  });

  useLayoutEffect(() => {
    navigation.setOptions({ title: firstName ? `Hi, ${firstName}` : 'Home' });
  }, [firstName, navigation]);

  const describeError = (): string => {
    if (error && 'status' in error) {
      if (typeof error.data === 'string') {
        return error.data;
      }
      if (
        typeof error.data === 'object' &&
        error.data !== null &&
        'message' in error.data &&
        typeof error.data.message === 'string'
      ) {
        return error.data.message;
      }
      return `Request failed (${error.status}). Check your connection and retry.`;
    }

    return error?.message ?? 'Could not load books. Please try again.';
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.heading}>Find your next read</Text>
        <Text style={styles.subheading}>Browse by subject</Text>
        <SubjectChips
          onSelectSubject={setSelectedSubject}
          selectedSubject={selectedSubject}
        />
      </View>
      {isFetching ? (
        <View style={styles.state}>
          <ActivityIndicator
            accessibilityLabel="Loading books"
            color={theme.colors.primary}
            size="large"
          />
          <Text style={styles.stateText}>Loading books…</Text>
        </View>
      ) : isError ? (
        <View style={styles.state}>
          <Text accessibilityRole="alert" style={styles.errorText}>
            {describeError()}
          </Text>
          <ActionButton
            label="Retry loading books"
            onPress={() => void refetch()}
            secondary
          />
        </View>
      ) : books && books.length > 0 ? (
        <FlatList
          columnWrapperStyle={columns === 2 ? styles.row : undefined}
          contentContainerStyle={styles.list}
          data={books}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          key={columns}
          keyExtractor={(book) => book.workId}
          numColumns={columns}
          renderItem={({ item }) => (
            <View style={styles.item}>
              <BookCard
                book={item}
                isFavourite={favouriteWorkIds.includes(item.workId)}
                onPress={() =>
                  navigation.navigate('Details', { workId: item.workId })
                }
                onToggleFavourite={() =>
                  dispatch(toggleFavourite(item.workId))
                }
              />
            </View>
          )}
        />
      ) : (
        <View style={styles.state}>
          <Text style={styles.stateText}>
            No books found for this subject yet.
          </Text>
        </View>
      )}
    </SafeAreaView>
  );
}

import { Feather } from '@expo/vector-icons';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useLayoutEffect, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import type {
  FavouritesStackParamList,
  HomeStackParamList,
} from '../../../app/navigation/types';
import { ActionButton } from '../../../components/ActionButton';
import { useTheme } from '../../../theme/ThemeProvider';
import { useGetWorkDetailsQuery } from '../api/openLibraryApi';
import { removeFavourite, addFavourite } from '../../favourites/favouritesSlice';
import { parseDescription } from '../utils/description';
import { buildCoverUrl } from '../utils/coverUrl';

type HomeProps = NativeStackScreenProps<HomeStackParamList, 'Details'>;
type FavouritesProps = NativeStackScreenProps<
  FavouritesStackParamList,
  'Details'
>;
type Props = CompositeScreenProps<HomeProps, FavouritesProps>;

export function BookDetailsScreen({ navigation, route }: Props) {
  const { workId } = route.params;
  const dispatch = useAppDispatch();
  const theme = useTheme();
  const [coverFailed, setCoverFailed] = useState(false);
  const isFavourite = useAppSelector((state) =>
    state.favourites.workIds.includes(workId),
  );
  const {
    currentData: book,
    error,
    isError,
    isFetching,
    refetch,
  } = useGetWorkDetailsQuery(workId);
  const description = parseDescription(book?.description);
  const coverUrl = buildCoverUrl(book?.covers?.[0]);
  const styles = StyleSheet.create({
    container: {
      backgroundColor: theme.colors.background,
      flex: 1,
    },
    content: {
      flexGrow: 1,
      gap: theme.spacing.md,
      padding: theme.spacing.lg,
    },
    coverFrame: {
      alignItems: 'center',
      alignSelf: 'center',
      backgroundColor: theme.colors.surface,
      borderColor: theme.colors.border,
      borderRadius: theme.radii.md,
      borderWidth: 1,
      height: 280,
      justifyContent: 'center',
      overflow: 'hidden',
      width: 190,
    },
    cover: {
      height: '100%',
      width: '100%',
    },
    title: {
      color: theme.colors.text,
      fontSize: theme.typography.title,
      fontWeight: '700',
    },
    sectionTitle: {
      color: theme.colors.text,
      fontSize: theme.typography.subtitle,
      fontWeight: '700',
    },
    body: {
      color: theme.colors.secondaryText,
      fontSize: theme.typography.body,
      lineHeight: theme.typography.body * 1.5,
    },
    subjects: {
      color: theme.colors.primary,
      fontSize: theme.typography.body,
      lineHeight: theme.typography.body * 1.5,
    },
    state: {
      alignItems: 'center',
      flex: 1,
      gap: theme.spacing.md,
      justifyContent: 'center',
      padding: theme.spacing.lg,
    },
    error: {
      color: theme.colors.error,
      fontSize: theme.typography.body,
      textAlign: 'center',
    },
    placeholder: {
      color: theme.colors.secondaryText,
    },
    favouriteButton: {
      alignSelf: 'flex-start',
    },
  });

  useLayoutEffect(() => {
    navigation.setOptions({ title: book?.title ?? 'Book details' });
  }, [book?.title, navigation]);

  const getErrorMessage = (): string => {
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
      return `Could not load this book (request failed: ${error.status}).`;
    }

    return error?.message ?? 'Could not load this book. Please try again.';
  };

  const toggleFavourite = () => {
    dispatch(
      isFavourite ? removeFavourite(workId) : addFavourite(workId),
    );
  };

  if (isFetching) {
    return (
      <SafeAreaView style={[styles.container, styles.state]}>
        <ActivityIndicator
          accessibilityLabel="Loading book details"
          color={theme.colors.primary}
          size="large"
        />
        <Text style={styles.body}>Loading book details…</Text>
      </SafeAreaView>
    );
  }

  if (isError) {
    return (
      <SafeAreaView style={[styles.container, styles.state]}>
        <Text accessibilityRole="alert" style={styles.error}>
          {getErrorMessage()}
        </Text>
        <ActionButton
          label="Retry loading book"
          onPress={() => void refetch()}
          secondary
        />
      </SafeAreaView>
    );
  }

  if (!book) {
    return (
      <SafeAreaView style={[styles.container, styles.state]}>
        <Text style={styles.body}>No details were found for this book.</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View
          accessibilityLabel={coverUrl && !coverFailed ? undefined : 'Cover unavailable'}
          style={styles.coverFrame}
        >
          {coverUrl && !coverFailed ? (
            <Image
              accessibilityLabel={`Cover of ${book.title}`}
              onError={() => setCoverFailed(true)}
              resizeMode="cover"
              source={{ uri: coverUrl }}
              style={styles.cover}
            />
          ) : (
            <Feather
              accessible
              accessibilityLabel="Book cover placeholder"
              color={theme.colors.secondaryText}
              name="book"
              size={48}
              style={styles.placeholder}
            />
          )}
        </View>
        <Text style={styles.title}>{book.title}</Text>
        <View style={styles.favouriteButton}>
          <ActionButton
            label={isFavourite ? 'Remove from favourites' : 'Add to favourites'}
            onPress={toggleFavourite}
            secondary={!isFavourite}
          >
            <Feather
              accessible={false}
              color={isFavourite ? theme.colors.onPrimary : theme.colors.primary}
              fill={isFavourite ? theme.colors.onPrimary : 'transparent'}
              name="heart"
              size={20}
            />
          </ActionButton>
        </View>
        <Text style={styles.sectionTitle}>Description</Text>
        <Text style={styles.body}>
          {description || 'No description is available for this book.'}
        </Text>
        {book.subjects && book.subjects.length > 0 ? (
          <>
            <Text style={styles.sectionTitle}>Subjects</Text>
            <Text style={styles.subjects}>{book.subjects.join(' · ')}</Text>
          </>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}

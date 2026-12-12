import { Feather } from '@expo/vector-icons';
import { useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { ActionButton } from '../../../components/ActionButton';
import { useAppSelector } from '../../../app/hooks';
import { useTheme } from '../../../theme/ThemeProvider';
import { useGetWorkDetailsQuery } from '../../books/api/openLibraryApi';
import { buildCoverUrl } from '../../books/utils/coverUrl';
import { FavouriteToggle } from './FavouriteToggle';

interface FavouriteBookRowProps {
  workId: string;
  onOpen: () => void;
}

export function FavouriteBookRow({
  workId,
  onOpen,
}: FavouriteBookRowProps) {
  const theme = useTheme();
  const [coverFailed, setCoverFailed] = useState(false);
  const note = useAppSelector((state) => state.favourites.notes?.[workId]);
  const photoUri = useAppSelector(
    (state) => state.favourites.photoUris?.[workId],
  );
  const { currentData: book, isError, isFetching, refetch } =
    useGetWorkDetailsQuery(workId);
  const coverUrl = buildCoverUrl(book?.covers?.[0]);
  const styles = StyleSheet.create({
    card: {
      backgroundColor: theme.colors.surface,
      borderColor: theme.colors.border,
      borderRadius: theme.radii.md,
      borderWidth: 1,
      gap: theme.spacing.sm,
      padding: theme.spacing.md,
    },
    row: {
      alignItems: 'center',
      flexDirection: 'row',
      gap: theme.spacing.md,
    },
    details: {
      alignItems: 'center',
      flex: 1,
      flexDirection: 'row',
      gap: theme.spacing.md,
      minHeight: 48,
    },
    coverFrame: {
      alignItems: 'center',
      backgroundColor: theme.colors.background,
      borderRadius: theme.radii.sm,
      height: 88,
      justifyContent: 'center',
      overflow: 'hidden',
      width: 62,
    },
    cover: {
      height: '100%',
      width: '100%',
    },
    title: {
      color: theme.colors.text,
      flex: 1,
      fontSize: theme.typography.body,
      fontWeight: '700',
    },
    subtitle: {
      color: theme.colors.secondaryText,
      fontSize: theme.typography.caption,
    },
    personalData: {
      alignItems: 'center',
      flexDirection: 'row',
      gap: theme.spacing.sm,
    },
    notePreview: {
      color: theme.colors.secondaryText,
      flex: 1,
      fontSize: theme.typography.caption,
    },
    personalPhoto: {
      borderRadius: theme.radii.sm,
      height: 48,
      width: 48,
    },
    error: {
      color: theme.colors.error,
      fontSize: theme.typography.caption,
    },
  });

  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <Pressable
          accessibilityLabel={`Open ${book?.title ?? 'saved book'} details`}
          accessibilityRole="button"
          onPress={onOpen}
          style={styles.details}
        >
          <View
            accessibilityLabel={coverUrl && !coverFailed ? undefined : 'Cover unavailable'}
            style={styles.coverFrame}
          >
            {coverUrl && !coverFailed ? (
              <Image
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
                size={28}
              />
            )}
          </View>
          <View style={{ flex: 1, gap: theme.spacing.xs }}>
            <Text numberOfLines={2} style={styles.title}>
              {book?.title ?? 'Saved book'}
            </Text>
            {book?.subjects && book.subjects.length > 0 ? (
              <Text numberOfLines={2} style={styles.subtitle}>
                {book.subjects.slice(0, 2).join(' · ')}
              </Text>
            ) : null}
            {note || photoUri ? (
              <View style={styles.personalData}>
                {note ? (
                  <Text numberOfLines={2} style={styles.notePreview}>
                    {note}
                  </Text>
                ) : null}
                {photoUri ? (
                  <Image
                    accessibilityLabel="Attached personal photo"
                    source={{ uri: photoUri }}
                    style={styles.personalPhoto}
                  />
                ) : null}
              </View>
            ) : null}
            {isFetching ? (
              <ActivityIndicator
                accessibilityLabel="Loading saved book"
                color={theme.colors.primary}
                size="small"
              />
            ) : null}
          </View>
        </Pressable>
        <FavouriteToggle workId={workId} />
      </View>
      {isError ? (
        <View>
          <Text accessibilityRole="alert" style={styles.error}>
            Could not load this saved book.
          </Text>
          <ActionButton
            label="Retry loading saved book"
            onPress={() => void refetch()}
            secondary
          />
        </View>
      ) : null}
    </View>
  );
}

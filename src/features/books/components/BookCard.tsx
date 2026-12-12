import { Feather } from '@expo/vector-icons';
import { useState } from 'react';
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { useTheme } from '../../../theme/ThemeProvider';
import { FavouriteToggle } from '../../favourites/components/FavouriteToggle';
import type { BookSummary } from '../types';
import { buildCoverUrl } from '../utils/coverUrl';

interface BookCardProps {
  book: BookSummary;
  onPress: () => void;
  isFavourite: boolean;
  onToggleFavourite: () => void;
}

export function BookCard({
  book,
  onPress,
  isFavourite,
  onToggleFavourite,
}: BookCardProps) {
  const theme = useTheme();
  const [coverFailed, setCoverFailed] = useState(false);
  const coverUrl = buildCoverUrl(book.coverId);
  const styles = StyleSheet.create({
    card: {
      alignItems: 'center',
      backgroundColor: theme.colors.surface,
      borderColor: theme.colors.border,
      borderRadius: theme.radii.md,
      borderWidth: 1,
      gap: theme.spacing.md,
      minHeight: 148,
      padding: theme.spacing.md,
    },
    cardContent: {
      alignItems: 'center',
      flexDirection: 'row',
      gap: theme.spacing.md,
      width: '100%',
    },
    detailsPressable: {
      alignItems: 'center',
      flex: 1,
      flexDirection: 'row',
      gap: theme.spacing.md,
      minHeight: 48,
    },
    cover: {
      alignItems: 'center',
      backgroundColor: theme.colors.background,
      borderRadius: theme.radii.sm,
      height: 116,
      justifyContent: 'center',
      overflow: 'hidden',
      width: 82,
    },
    coverImage: {
      height: '100%',
      width: '100%',
    },
    details: {
      flex: 1,
      gap: theme.spacing.xs,
    },
    title: {
      color: theme.colors.text,
      fontSize: theme.typography.body,
      fontWeight: '700',
    },
    metadata: {
      color: theme.colors.secondaryText,
      fontSize: theme.typography.caption,
    },
  });

  return (
    <View style={styles.card}>
      <View style={styles.cardContent}>
        <Pressable
          accessibilityLabel={`Open ${book.title} details`}
          accessibilityRole="button"
          onPress={onPress}
          style={styles.detailsPressable}
        >
          <View
            accessibilityLabel={coverUrl && !coverFailed ? undefined : 'Cover unavailable'}
            style={styles.cover}
          >
            {coverUrl && !coverFailed ? (
              <Image
                onError={() => setCoverFailed(true)}
                resizeMode="cover"
                source={{ uri: coverUrl }}
                style={styles.coverImage}
              />
            ) : (
              <Feather
                accessible
                accessibilityLabel="Book cover placeholder"
                color={theme.colors.secondaryText}
                name="book"
                size={32}
              />
            )}
          </View>
          <View style={styles.details}>
            <Text numberOfLines={3} style={styles.title}>
              {book.title}
            </Text>
            <Text numberOfLines={2} style={styles.metadata}>
              {book.authors.length > 0
                ? book.authors.join(', ')
                : 'Unknown author'}
            </Text>
            {book.firstPublishYear ? (
              <Text style={styles.metadata}>{book.firstPublishYear}</Text>
            ) : null}
          </View>
        </Pressable>
        <FavouriteToggle
          isFavourite={isFavourite}
          onPress={onToggleFavourite}
        />
      </View>
    </View>
  );
}

import { Feather } from '@expo/vector-icons';
import { useState } from 'react';
import { Alert, Pressable, StyleSheet } from 'react-native';

import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { useTheme } from '../../../theme/ThemeProvider';
import { addFavourite } from '../favouritesSlice';
import { removeFavouriteAndCleanup } from '../favouriteThunks';

interface FavouriteToggleProps {
  workId: string;
}

export function FavouriteToggle({ workId }: FavouriteToggleProps) {
  const dispatch = useAppDispatch();
  const theme = useTheme();
  const isFavourite = useAppSelector((state) =>
    state.favourites.workIds.includes(workId),
  );
  const hasNote = useAppSelector(
    (state) => Boolean(state.favourites.notes?.[workId]),
  );
  const hasPhoto = useAppSelector(
    (state) => Boolean(state.favourites.photoUris?.[workId]),
  );
  const [isRemoving, setIsRemoving] = useState(false);
  const label = isFavourite ? 'Remove from favourites' : 'Add to favourites';
  const styles = StyleSheet.create({
    button: {
      alignItems: 'center',
      backgroundColor: theme.colors.surface,
      borderColor: theme.colors.border,
      borderRadius: theme.radii.pill,
      borderWidth: 1,
      justifyContent: 'center',
      minHeight: 48,
      minWidth: 48,
    },
  });

  const remove = () => {
    setIsRemoving(true);
    void dispatch(removeFavouriteAndCleanup(workId))
      .unwrap()
      .catch((error: unknown) => {
        Alert.alert(
          'Could not remove favourite',
          typeof error === 'string'
            ? error
            : 'The saved photo could not be deleted. Please try again.',
        );
      })
      .finally(() => setIsRemoving(false));
  };

  const handlePress = () => {
    if (!isFavourite) {
      dispatch(addFavourite(workId));
      return;
    }

    if (hasNote || hasPhoto) {
      const personalData = [
        hasNote ? 'your personal note' : null,
        hasPhoto ? 'your attached photo' : null,
      ]
        .filter((item): item is string => item !== null)
        .join(' and ');

      Alert.alert(
        'Remove favourite?',
        `This will also permanently delete ${personalData}.`,
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Remove', style: 'destructive', onPress: remove },
        ],
      );
      return;
    }

    remove();
  };

  return (
    <Pressable
      accessibilityLabel={label}
      accessibilityRole="button"
      accessibilityState={{ selected: isFavourite }}
      disabled={isRemoving}
      onPress={handlePress}
      style={styles.button}
    >
      <Feather
        accessible={false}
        color={isFavourite ? theme.colors.favourite : theme.colors.primary}
        fill={isFavourite ? theme.colors.favourite : 'transparent'}
        name="heart"
        size={22}
      />
    </Pressable>
  );
}

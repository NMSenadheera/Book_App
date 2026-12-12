import { Feather } from '@expo/vector-icons';
import { Pressable, StyleSheet } from 'react-native';

import { useTheme } from '../../../theme/ThemeProvider';

interface FavouriteToggleProps {
  isFavourite: boolean;
  onPress: () => void;
}

export function FavouriteToggle({
  isFavourite,
  onPress,
}: FavouriteToggleProps) {
  const theme = useTheme();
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

  return (
    <Pressable
      accessibilityLabel={label}
      accessibilityRole="button"
      accessibilityState={{ selected: isFavourite }}
      onPress={onPress}
      style={styles.button}
    >
      <Feather
        accessible={false}
        color={theme.colors.primary}
        fill={isFavourite ? theme.colors.primary : 'transparent'}
        name="heart"
        size={22}
      />
    </Pressable>
  );
}

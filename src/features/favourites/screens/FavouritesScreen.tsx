import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import type { FavouritesStackParamList } from '../../../app/navigation/types';
import { ActionButton } from '../../../components/ActionButton';
import { ScreenLayout } from '../../../components/ScreenLayout';

type Props = NativeStackScreenProps<FavouritesStackParamList, 'Favourites'>;

export function FavouritesScreen({ navigation }: Props) {
  return (
    <ScreenLayout
      title="Your favourites"
      description="Your saved books will appear here. You can also open a sample details page from this tab."
    >
      <ActionButton
        label="Open sample book"
        onPress={() =>
          navigation.navigate('Details', { workId: 'OL45883W' })
        }
      />
    </ScreenLayout>
  );
}

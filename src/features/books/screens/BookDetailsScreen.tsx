import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { CompositeScreenProps } from '@react-navigation/native';

import type {
  FavouritesStackParamList,
  HomeStackParamList,
} from '../../../app/navigation/types';
import { ScreenLayout } from '../../../components/ScreenLayout';

type HomeProps = NativeStackScreenProps<HomeStackParamList, 'Details'>;
type FavouritesProps = NativeStackScreenProps<
  FavouritesStackParamList,
  'Details'
>;
type Props = CompositeScreenProps<HomeProps, FavouritesProps>;

export function BookDetailsScreen({ route }: Props) {
  return (
    <ScreenLayout
      title="Book details"
      description={`Details will load for work ID ${route.params.workId}.`}
    />
  );
}

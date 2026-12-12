import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import type { HomeStackParamList } from '../../../app/navigation/types';
import { ActionButton } from '../../../components/ActionButton';
import { ScreenLayout } from '../../../components/ScreenLayout';

type Props = NativeStackScreenProps<HomeStackParamList, 'Home'>;

export function HomeScreen({ navigation }: Props) {
  return (
    <ScreenLayout
      title="Discover books"
      description="Book discovery will appear here. Open a sample details screen to preview the typed work-ID route."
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

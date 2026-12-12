import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useLayoutEffect } from 'react';

import type { HomeStackParamList } from '../../../app/navigation/types';
import { useAppSelector } from '../../../app/hooks';
import { ActionButton } from '../../../components/ActionButton';
import { ScreenLayout } from '../../../components/ScreenLayout';

type Props = NativeStackScreenProps<HomeStackParamList, 'Home'>;

export function HomeScreen({ navigation }: Props) {
  const firstName = useAppSelector((state) => state.auth.user?.firstName);

  useLayoutEffect(() => {
    navigation.setOptions({ title: firstName ? `Hi, ${firstName}` : 'Home' });
  }, [firstName, navigation]);

  return (
    <ScreenLayout
      title={`Welcome, ${firstName ?? 'Reader'}`}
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

import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import type { AuthStackParamList } from '../../../app/navigation/types';
import { ActionButton } from '../../../components/ActionButton';
import { ScreenLayout } from '../../../components/ScreenLayout';

type Props = NativeStackScreenProps<AuthStackParamList, 'Register'>;

export function RegisterScreen({ navigation }: Props) {
  return (
    <ScreenLayout
      title="Create your account"
      description="Registration will be added in a later step. This screen confirms the typed auth stack is connected."
    >
      <ActionButton
        label="Back to sign in"
        onPress={() => navigation.goBack()}
      />
    </ScreenLayout>
  );
}

import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { useAppDispatch } from '../../../app/hooks';
import type { AuthStackParamList } from '../../../app/navigation/types';
import { ActionButton } from '../../../components/ActionButton';
import { ScreenLayout } from '../../../components/ScreenLayout';
import { setAuthenticatedUser } from '../authSlice';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

export function LoginScreen({ navigation }: Props) {
  const dispatch = useAppDispatch();

  return (
    <ScreenLayout
      title="Welcome to ReadList"
      description="Sign-in is a placeholder for this navigation step. Continue to preview the signed-in app."
    >
      <ActionButton
        label="Continue with placeholder account"
        onPress={() =>
          dispatch(
            setAuthenticatedUser({
              firstName: 'ReadList',
              lastName: 'Reader',
              username: 'reader',
            }),
          )
        }
      />
      <ActionButton
        label="Create account"
        onPress={() => navigation.navigate('Register')}
        secondary
      />
    </ScreenLayout>
  );
}

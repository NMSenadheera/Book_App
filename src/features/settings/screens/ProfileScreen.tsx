import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { ActionButton } from '../../../components/ActionButton';
import { ScreenLayout } from '../../../components/ScreenLayout';
import { signOut } from '../../auth/authSlice';

export function ProfileScreen() {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);

  return (
    <ScreenLayout
      title="Profile"
      description={`Signed in as ${user?.firstName ?? 'Reader'}. Settings will be added in a later step.`}
    >
      <ActionButton
        label="Sign out"
        onPress={() => dispatch(signOut())}
        secondary
      />
    </ScreenLayout>
  );
}

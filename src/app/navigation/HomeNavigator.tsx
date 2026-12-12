import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { BookDetailsScreen } from '../../features/books/screens/BookDetailsScreen';
import { HomeScreen } from '../../features/books/screens/HomeScreen';
import type { HomeStackParamList } from './types';

const Stack = createNativeStackNavigator<HomeStackParamList>();

export function HomeNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen component={HomeScreen} name="Home" options={{ title: 'Home' }} />
      <Stack.Screen
        component={BookDetailsScreen}
        name="Details"
        options={{ title: 'Book details' }}
      />
    </Stack.Navigator>
  );
}

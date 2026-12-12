import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { BookDetailsScreen } from '../../features/books/screens/BookDetailsScreen';
import { FavouritesScreen } from '../../features/favourites/screens/FavouritesScreen';
import type { FavouritesStackParamList } from './types';

const Stack = createNativeStackNavigator<FavouritesStackParamList>();

export function FavouritesNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        component={FavouritesScreen}
        name="Favourites"
        options={{ title: 'Favourites' }}
      />
      <Stack.Screen
        component={BookDetailsScreen}
        name="Details"
        options={{ title: 'Book details' }}
      />
    </Stack.Navigator>
  );
}

import type { NavigatorScreenParams } from '@react-navigation/native';

export type RootStackParamList = {
  Auth: NavigatorScreenParams<AuthStackParamList> | undefined;
  App: NavigatorScreenParams<AppTabParamList> | undefined;
};

export type AuthStackParamList = {
  Login: { registrationSuccess?: boolean } | undefined;
  Register: undefined;
};

export type AppTabParamList = {
  Home: NavigatorScreenParams<HomeStackParamList> | undefined;
  Favourites: NavigatorScreenParams<FavouritesStackParamList> | undefined;
  Profile: undefined;
};

export type HomeStackParamList = {
  Home: undefined;
  Details: { workId: string };
};

export type FavouritesStackParamList = {
  Favourites: undefined;
  Details: { workId: string };
};

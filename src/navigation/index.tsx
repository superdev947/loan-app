import * as React from 'react';
import { ITheme } from 'native-base';
import { NavigationContainer } from '@react-navigation/native';

import { useSelector } from 'lib/redux/store';
import { navDarkTheme, navLightTheme } from 'lib/theme';

import GuestNavigation from './Guest';
import ClientNavigation from './Client';

export default function Navigator({ theme }: { theme: ITheme }) {
  const { isLoginned } = useSelector((state) => state.auth);

  return (
    <NavigationContainer
      theme={
        theme.config?.initialColorMode === 'dark' ? navDarkTheme : navLightTheme
      }
    >
      {isLoginned ? <ClientNavigation /> : <GuestNavigation />}
    </NavigationContainer>
  );
}

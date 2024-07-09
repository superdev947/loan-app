// core
import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

// components & theme
import { Spinner, NativeBaseProvider } from 'native-base';
import { useColorScheme } from 'react-native';

// redux & persister
import { Provider as ReduxProvider } from 'react-redux';
import { PersistGate } from 'redux-persist/es/integration/react';

import { theme } from 'lib/theme';
import { store, persistor } from 'lib/redux/store';
import { Root } from './src/Root';

export default function App() {
  const mode = useColorScheme();
  // Changing initialColorMode to 'dark' or 'light' or system(mode)
  theme.config.initialColorMode = mode;
  return (
    <NativeBaseProvider theme={theme}>
      <ReduxProvider store={store}>
        <PersistGate loading={<Spinner size="lg" />} persistor={persistor}>
          <SafeAreaProvider>
            <Root theme={theme} />
          </SafeAreaProvider>
        </PersistGate>
      </ReduxProvider>
    </NativeBaseProvider>
  );
}

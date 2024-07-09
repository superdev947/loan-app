import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from './types';

import { SigninScreen } from 'screens/Auth/Signin';
import { SignupScreen } from 'screens/Auth/Signup';
import { ForgotPasswordScreen } from 'screens/Auth/ForgotPassword';
import { SetPasswordScreen } from 'screens/Auth/SetPassword';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function GuestNavigation() {
  return (
    <Stack.Navigator initialRouteName="Signin">
      <Stack.Screen
        name="Signin"
        component={SigninScreen}
        options={() => ({
          title: 'Signin',
          headerShown: false,
        })}
      />
      <Stack.Screen
        name="Signup"
        component={SignupScreen}
        options={() => ({
          title: 'Signup',
          headerShown: false,
        })}
      />
      <Stack.Screen
        name="ForgotPassword"
        component={ForgotPasswordScreen}
        options={() => ({
          title: 'ForgotPassword',
          headerShown: false,
        })}
      />
      <Stack.Screen
        name="SetPassword"
        component={SetPasswordScreen}
        options={() => ({
          title: 'SetPassword',
          headerShown: false,
        })}
      />
    </Stack.Navigator>
  );
}

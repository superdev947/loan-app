import React from 'react';

import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { AntDesign, Feather, MaterialIcons } from '@expo/vector-icons';

import { RootStackParamList, TabStackParamList } from './types';

import { useSelector } from 'lib/redux/store';

import { HomeScreen } from 'screens/Home';
import { OffersScreen } from 'screens/Offers';
import { LoanScreen } from 'screens/Loan';
import { LoanEligibilityScreen } from 'screens/Loan/Eligibility';

import { AboutJHBScreen } from 'screens/Terms/AboutJHB';
import { ConnnectUsScreen } from 'screens/Terms/ConnectUs';
import { CompliancePolicyScreen } from 'screens/Terms/CompliancePolicy';
import { ComplaintGrievanceScreen } from 'screens/Terms/ComplaintGrievance';

import { RePaymentScreen } from 'screens/RePayment/Repayment';
import { LoanStatusScreen } from 'screens/RePayment/LoanStatus';

import { VerificationScreen } from 'screens/KYC';

import { ProfileScreen } from 'screens/Account/Profile';
import { ProfileEditScreen } from 'screens/Account/Profile/Edit';
import { BankDetailScreen } from 'screens/Account/Bank/BankDetail';
import { ESignScreen } from 'screens/ESign';
import { OtpScreen } from 'screens/Otp';

const Stack = createNativeStackNavigator<RootStackParamList>();
const BottomTab = createBottomTabNavigator<TabStackParamList>();

function HomeTabs() {
  return (
    <BottomTab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused }) => {
          switch (route.name) {
            case 'Home':
              return (
                <MaterialIcons
                  name="home-filled"
                  size={30}
                  color={focused ? '#008184' : '#5E5E5E'}
                />
              );
            case 'LoanStatus':
              return (
                <Feather
                  name="repeat"
                  size={30}
                  color={focused ? '#008184' : '#5E5E5E'}
                />
              );
            case 'Offers':
              return (
                <AntDesign
                  name="gift"
                  size={30}
                  color={focused ? '#008184' : '#5E5E5E'}
                />
              );
            case 'Account':
              return (
                <AntDesign
                  name="user"
                  size={30}
                  color={focused ? '#008184' : '#5E5E5E'}
                />
              );
            default:
              return <></>;
          }
        },
        tabBarActiveTintColor: '#008184',
        tabBarStyle: {
          borderTopWidth: 0,
          paddingTop: 15,
          paddingBottom: 15,
          height: 75,
          borderTopRightRadius: 15,
          borderTopLeftRadius: 15,
          position: 'absolute',
        },
      })}
    >
      <BottomTab.Screen
        name="Home"
        component={HomeScreen}
        options={() => ({
          title: 'Home',
          headerShown: false,
        })}
      />
      <BottomTab.Screen
        name="LoanStatus"
        component={LoanStatusScreen}
        options={() => ({
          title: 'Repayment',
          headerShown: false,
        })}
      />
      <BottomTab.Screen
        name="Offers"
        component={OffersScreen}
        options={() => ({
          title: 'Offers',
          headerShown: false,
        })}
      />
      <BottomTab.Screen
        name="Account"
        component={ProfileScreen}
        options={{
          title: 'Account',
          headerShown: false,
        }}
      />
    </BottomTab.Navigator>
  );
}

export default function ClientNavigation() {
  const { user } = useSelector((store) => store.auth);
  return (
    <Stack.Navigator initialRouteName={user?.mobilenumber ? 'Root' : 'Otp'}>
      <Stack.Screen
        name="Root"
        component={HomeTabs}
        options={() => ({
          headerShown: false,
        })}
      />
      <Stack.Screen
        name="ProfileEdit"
        component={ProfileEditScreen}
        options={{
          headerTitle: 'Profile Edit',
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="ESign"
        component={ESignScreen}
        options={{
          headerTitle: 'Compliance Policy',
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="CompliancePolicy"
        component={CompliancePolicyScreen}
        options={{
          headerTitle: 'Compliance Policy',
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="ConnnectUs"
        component={ConnnectUsScreen}
        options={{
          headerTitle: 'Connnect Us',
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="AboutJHB"
        component={AboutJHBScreen}
        options={{
          headerTitle: 'About JHB',
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="ComplaintGrievance"
        component={ComplaintGrievanceScreen}
        options={{
          headerTitle: 'Complaint Grievance',
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="Verification"
        component={VerificationScreen}
        options={{
          headerTitle: 'Personal Info',
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="Loan"
        component={LoanScreen}
        options={{
          headerTitle: 'Loan',
        }}
      />
      <Stack.Screen
        name="RePayment"
        component={RePaymentScreen}
        options={{
          headerTitle: '',
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="LoanEligibility"
        component={LoanEligibilityScreen}
        options={{
          headerTitle: '',
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="BankDetail"
        component={BankDetailScreen}
        options={{
          headerTitle: '',
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="Otp"
        component={OtpScreen}
        options={() => ({
          title: 'OTP',
          headerShown: false,
        })}
      />
    </Stack.Navigator>
  );
}

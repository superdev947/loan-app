/**
 * Learn more about using TypeScript with React Navigation:
 * https://reactnavigation.org/docs/typescript/
 */

import { NavigatorScreenParams } from '@react-navigation/native';

export type RootStackParamList = {
  Root: NavigatorScreenParams<TabStackParamList>;

  Signin: undefined;
  Signup: undefined;
  Otp: undefined;
  ForgotPassword: undefined;
  SetPassword: { userId: string };

  Home: undefined;
  RePayment: undefined;
  Offers: undefined;
  Account: undefined;

  ProfileEdit: undefined;
  TFKGold: undefined;
  Healthcare: undefined;
  Help: undefined;

  Verification: { loan?: number; page?: number };

  Loan: undefined;
  LoanStatus: undefined;
  LoanEligibility: { loan?: number };

  BankDetail: undefined;
  ConnnectUs: undefined;
  AboutJHB: undefined;
  CompliancePolicy: undefined;
  ComplaintGrievance: undefined;
  ESign: undefined;
};

export type TabStackParamList = {
  Home: undefined;
  LoanStatus: undefined;
  Offers: undefined;
  Account: undefined;
};

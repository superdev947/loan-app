declare module '@maniac-tech/react-native-expo-read-sms' {
  export declare function startReadSMS(
    handler: (status: string, sms: string, error?: string) => void
  ): Promise<void>;

  export declare function checkIfHasSMSPermission(): Promise<{
    hasReceiveSmsPermission: boolean;
    hasReadSmsPermission: boolean;
  }>;

  export declare function requestReadSMSPermission(): Promise<boolean>;

  export declare function stopReadSMS(): void;
}

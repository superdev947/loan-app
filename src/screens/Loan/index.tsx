import React, { useState } from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  Button,
  Center,
  FormControl,
  Input,
  Text,
  VStack,
  View,
} from 'native-base';

import { RootStackParamList } from 'navigation/types';

import { useSelector } from 'lib/redux/store';
import { generateCebilOtp, validateCebilOtp } from 'lib/api';

type Props = NativeStackScreenProps<RootStackParamList, 'Loan'>;

export const LoanScreen: React.FC<Props> = ({ navigation }) => {
  const { user } = useSelector((state) => state.auth);

  const [loading, setLoading] = useState<boolean>(false);
  const [sentOtp, setSentOtp] = useState<boolean>(false);

  const [otpCode, setOtpCode] = useState<string>('');

  const onSendOTP = async () => {
    setLoading(true);
    generateCebilOtp({
      userId: user._id,
    })
      .then(({ data }) => {
        setSentOtp(true);
        setOtpCode('');
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  };

  const onVerifyOtp = async () => {
    setLoading(true);
    if (!otpCode) return;
    validateCebilOtp({
      userId: user._id,
      otpCode,
    })
      .then(({ data }) => {
        if (data.data.score < 600) {
          alert("You're not eligible to loan");
          return navigation.navigate('Home');
        } else if (data.data.score > 600 && data.data.score < 700) {
          alert("You're eligible to loan upto 20000");
        } else if (data.data.score > 700 && data.data.score < 800) {
          alert("You're eligible to loan upto 50000");
        } else if (data.data.score > 800) {
          alert("You're eligible to loan upto 100000");
        }
      })
      .catch(() => {
        setSentOtp(false);
        setOtpCode('');
      });
  };
  return (
    <View height="full" p={4}>
      {sentOtp ? (
        <VStack space={4}>
          <FormControl mb="5">
            <FormControl.Label>
              <Text color="gray.500">
                We&apos;ve sent an OTP to the mobile which is connected to your
                PAN card
              </Text>
            </FormControl.Label>
            <Input
              variant="underlined"
              value={otpCode}
              onChangeText={setOtpCode}
            />
          </FormControl>
          <Button isLoading={loading} onPress={onVerifyOtp}>
            Verify
          </Button>
        </VStack>
      ) : (
        <Center height="full">
          <Button isLoading={loading} onPress={onSendOTP}>
            Send OTP
          </Button>
        </Center>
      )}
    </View>
  );
};

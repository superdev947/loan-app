import React, { useEffect, useRef, useState } from 'react';

import OTPTextInput from 'react-native-otp-textinput';

import {
  Box,
  Center,
  Column,
  FormControl,
  HStack,
  Image,
  Input,
  Text,
  VStack,
  View,
  useToast,
} from 'native-base';
import { Ionicons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { socket } from 'socket';
import { Images } from 'config/constants';
import { RootStackParamList } from 'navigation/types';
import { GradientButton } from 'components/GradientButton';

import { LAYOUT } from 'lib/theme';
import { forgotPassword, verifyOTPF } from 'lib/api';
// import {
//   requestReadSMSPermission,
//   startReadSMS,
//   stopReadSMS,
// } from '@maniac-tech/react-native-expo-read-sms';

type Props = NativeStackScreenProps<RootStackParamList, 'ForgotPassword'>;

export const ForgotPasswordScreen: React.FC<Props> = ({ navigation }) => {
  const toast = useToast();
  // const otpInput = useRef<any>(null);

  const [loading, setLoading] = useState<boolean>(false);
  const [mobileNumber, onChangeMobilenumber] = useState<string>('');
  const [otpCode, setOtpCode] = useState<string>('');
  const [otpSent, setOtpSent] = useState<boolean>(false);

  const onPressSendOtpButton = async (): Promise<void> => {
    const mobile = '91' + mobileNumber;
    if (mobileNumber.length !== 10) {
      return alert('Invaild Mobile Number');
    }
    setLoading(true);
    forgotPassword({ mobilenumber: mobile })
      .then(() => {
        socket.emit('otpsession', mobile);
        setOtpSent(true);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  };

  const onVerifyOtp = async (): Promise<void> => {
    setLoading(true);
    const mobile = `91${mobileNumber}`;
    verifyOTPF({ mobilenumber: mobile, otpCode })
      .then(({ data }) => {
        toast.show({
          description: `You've verified mobile number successfully`,
        });
        navigation.navigate('SetPassword', { userId: data.data });
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  };

  const udpateNumber = (): void => {
    setOtpCode('');
    setOtpSent(false);
    onChangeMobilenumber('');
  };

  useEffect(() => {
    socket.on('otpresult', (status) => {
      if (!status) {
        alert('The OTP is not sent successfully');
      }
      setOtpSent(status);
    });

    return () => {
      socket.off('otpresult');
    };
  }, []);

  // useEffect(() => {
  //   if (otpInput) {
  //     requestReadSMSPermission();
  //     startReadSMS((status, sms) => {
  //       if (status === 'success') {
  //         const tempArray = sms?.substring(1, sms.length - 1).split(',');
  //         const otp = /(\d{4})/g.exec(tempArray[1])[1];
  //         if (otpInput.current && otpInput.current?.setValue) {
  //           otpInput.current.setValue(otp || '');
  //         }
  //         setOtpCode(otp);
  //       }
  //     });
  //   }

  //   return () => {
  //     if (otpInput) stopReadSMS();
  //   };
  // }, [otpInput]);

  return (
    <View>
      <Image
        source={Images.AuthBackground}
        alt="Background"
        style={{
          position: 'absolute',
          width: LAYOUT.width,
          height: LAYOUT.height,
          flex: 1,
          objectFit: 'fill',
        }}
      />
      <Center width="full" height="full">
        <VStack px={8} width="full" py={12}>
          <HStack justifyContent="space-between">
            <HStack alignItems="flex-start" space={1}>
              <Ionicons
                name="chevron-back-circle"
                size={35}
                color="#004558"
                onPress={navigation.goBack}
              />
              <Image
                source={Images.Logo}
                alt="Logo"
                width="29.81px"
                height="32.48px"
              />
            </HStack>
            <Text
              textAlign="right"
              fontSize={24}
              fontWeight={700}
              color="#008184"
            >
              Forgot Password
            </Text>
          </HStack>
          <Column
            mt={8}
            p={8}
            rounded="lg"
            borderColor="#008184"
            borderWidth={1}
          >
            {otpSent && (
              <Text
                color="#5E5E5E"
                fontSize={12}
              >{`We've sent an OTP code to +91 ${mobileNumber}.`}</Text>
            )}
            <FormControl>
              <FormControl.Label>
                <Text color="#008184">
                  {otpSent
                    ? `Enter 4 digital code`
                    : `Enter 10 Digital Mobile Number`}
                </Text>
              </FormControl.Label>
              {otpSent ? (
                <OTPTextInput
                  // ref={otpInput}
                  inputCount={4}
                  keyboardType="numeric"
                  textInputStyle={{
                    borderWidth: 2,
                    borderRadius: 8,
                    backgroundColor: '#F6F6F6',
                    borderColor: '#F6F6F6',
                    borderBottomWidth: 2,
                  }}
                  handleTextChange={setOtpCode}
                  defaultValue={otpCode}
                />
              ) : (
                <Input
                  keyboardType="numeric"
                  value={mobileNumber}
                  onChangeText={onChangeMobilenumber}
                  InputLeftElement={
                    <Box backgroundColor="#EBEBEB" ml={2} p={1} rounded="md">
                      <Text mx={1} fontSize={13} color="#008184">
                        +91
                      </Text>
                    </Box>
                  }
                />
              )}
            </FormControl>
          </Column>
          {otpSent ? (
            <Center>
              <GradientButton
                title="Verify OTP"
                gradientProps={{
                  colors: ['#005E6A', '#00B899'],
                  style: {
                    paddingVertical: 10,
                    paddingHorizontal: 24,
                    borderRadius: 50,
                    width: '100%',
                    marginTop: 24,
                  },
                }}
                buttonProps={{
                  onPress: onVerifyOtp,
                  isLoading: loading,
                }}
              />
              <Text
                onPress={udpateNumber}
                color="#004558"
                textAlign="center"
                fontSize={12}
                underline
                mt={2}
              >
                Not your number?
              </Text>
            </Center>
          ) : (
            <GradientButton
              title="Send OTP"
              gradientProps={{
                colors: ['#005E6A', '#00B899'],
                style: {
                  paddingVertical: 10,
                  paddingHorizontal: 24,
                  borderRadius: 50,
                  width: '100%',
                  marginTop: 24,
                },
              }}
              buttonProps={{
                onPress: onPressSendOtpButton,
                isLoading: loading,
              }}
            />
          )}
        </VStack>
      </Center>
    </View>
  );
};

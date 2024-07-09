import React, { useState } from 'react';

import OTPTextInput from 'react-native-otp-textinput';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import {
  Center,
  FormControl,
  Image,
  Input,
  Modal,
  Text,
  VStack,
} from 'native-base';

import { RootStackParamList } from 'navigation/types';

import { Images } from 'config/constants';

import { useSelector } from 'lib/redux/store';
import { validateCebilOtp, verifyPanCode } from 'lib/api';

import { GradientButton } from 'components/GradientButton';
// import {
//   requestReadSMSPermission,
//   startReadSMS,
//   stopReadSMS,
// } from '@maniac-tech/react-native-expo-read-sms';

type AppProps = {
  setActiveStep: (step: number) => void;
};
type Props = NativeStackScreenProps<RootStackParamList, 'Verification'>;

export const Pan: React.FC<Props & AppProps> = ({ setActiveStep }) => {
  // const otpInput = useRef<any>(null);
  const { user, token } = useSelector((state) => state.auth);
  const [panCode, setPanCode] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [sentOtp, setSentOtp] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);

  const onPressNext = async () => {
    if (!panCode || !user._id) return;
    setLoading(true);
    verifyPanCode({
      userId: user._id,
      panCode: panCode.trim().toUpperCase(),
    })
      .then(() => {
        setModalVisible(true);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  };

  const onVerifyOtp = async () => {
    if (!otpCode || !user._id) return;
    setSentOtp(true);
    validateCebilOtp({
      userId: user._id,
      otpCode,
    })
      .then(() => {
        setSentOtp(false);
        setModalVisible(false);
        setActiveStep(2);
      })
      .catch(() => {
        setSentOtp(false);
        setModalVisible(false);
      });
  };

  // useEffect(() => {
  //   if (otpInput) {
  //     requestReadSMSPermission();
  //     startReadSMS((status, sms) => {
  //       if (status === 'success') {
  //         const tempArray = sms?.substring(1, sms.length - 1).split(',');
  //         const otp = /(\d{6})/g.exec(tempArray[1])[1];
  //         console.log('otp', otp);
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
    <VStack p={8} justifyContent="center" flex={1}>
      <Image
        source={Images.PanCard}
        alt="Pan Card"
        style={{
          objectFit: 'contain',
          height: 250,
        }}
      />
      <Center
        p={8}
        rounded="xl"
        borderColor="#008184"
        borderWidth={1}
        backgroundColor="white"
      >
        <FormControl>
          <FormControl.Label>
            <Text color="#008184">Enter your PAN Number</Text>
          </FormControl.Label>
          <Input
            autoCapitalize="characters"
            textTransform="uppercase"
            placeholder="ABCDE1234F"
            placeholderTextColor="#C2C2C2"
            value={panCode}
            onChangeText={setPanCode}
          />
        </FormControl>
      </Center>
      <GradientButton
        title="Continue"
        gradientProps={{
          colors: ['#005E6A', '#00B899'],
          style: {
            paddingVertical: 10,
            paddingHorizontal: 24,
            borderRadius: 50,
            width: '100%',
            marginTop: 32,
          },
        }}
        buttonProps={{
          onPress: onPressNext,
          isLoading: loading,
        }}
      />
      <Modal isOpen={modalVisible} size="md">
        <Modal.Content maxH="212">
          <Modal.Body>
            <FormControl>
              <FormControl.Label>
                <Text color="#008184">
                  We&apos;ve sent an OTP to the mobile which is connected to
                  your PAN card
                </Text>
              </FormControl.Label>
              <OTPTextInput
                // ref={otpInput}
                inputCount={6}
                keyboardType="numeric"
                textInputStyle={{
                  borderWidth: 2,
                  borderRadius: 8,
                  backgroundColor: '#F6F6F6',
                  borderColor: '#F6F6F6',
                  borderBottomWidth: 2,
                  flex: 1,
                  height: 'auto',
                }}
                handleTextChange={setOtpCode}
              />
            </FormControl>
            <GradientButton
              title="Verify"
              gradientProps={{
                colors: ['#005E6A', '#00B899'],
                style: {
                  paddingVertical: 8,
                  paddingHorizontal: 24,
                  borderRadius: 50,
                  width: '100%',
                  marginTop: 10,
                },
              }}
              buttonProps={{
                onPress: onVerifyOtp,
                isLoading: sentOtp,
              }}
            />
          </Modal.Body>
        </Modal.Content>
      </Modal>
    </VStack>
  );
};

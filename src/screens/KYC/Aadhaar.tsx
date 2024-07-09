import React, { useState } from 'react';
import { ImageBackground } from 'react-native';

import OTPTextInput from 'react-native-otp-textinput';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { FontAwesome5 } from '@expo/vector-icons';
import {
  CameraType,
  MediaTypeOptions,
  launchCameraAsync,
  launchImageLibraryAsync,
} from 'expo-image-picker';

import {
  Box,
  Button,
  Center,
  FormControl,
  Image,
  Input,
  Modal,
  Text,
  VStack,
} from 'native-base';

import { FormDataType } from 'types';
import { Images } from 'config/constants';
import { RootStackParamList } from 'navigation/types';

import { LAYOUT } from 'lib/theme';
import { setUser } from 'lib/redux/reducers/authReducer';
import { useDispatch, useSelector } from 'lib/redux/store';
import { indianOcr, verifyCaptcha, verifyKycOtp } from 'lib/api';

import { GradientButton } from 'components/GradientButton';

type AppProps = {
  setActiveStep: (step: number) => void;
};
type Props = NativeStackScreenProps<RootStackParamList, 'Verification'>;

export const Aadhaar: React.FC<Props & AppProps> = ({ setActiveStep }) => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  const [loading, setLoading] = useState<boolean>(false);
  const [step, setStep] = useState<number>(0);
  const [otpCode, setOtpCode] = useState<string>('');
  const [captcha, setCaptcha] = useState<string>('');
  const [captchaCode, setCaptchaCode] = useState<string>('');
  const [activeSide, setActiveSide] = useState<number>(0);
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const [aadhaarCard, setAadhaarCard] = useState({
    front: '',
    back: '',
  });

  const onSelectImagePicker = async (value: string) => {
    setModalVisible(false);
    if (value === 'camera') {
      const result = await launchCameraAsync({
        cameraType: CameraType.back,
        mediaTypes: MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 1,
      });
      if (activeSide) {
        setAadhaarCard({
          ...aadhaarCard,
          back: (result.assets && result.assets[0].uri) || '',
        });
      } else {
        setAadhaarCard({
          ...aadhaarCard,
          front: (result.assets && result.assets[0].uri) || '',
        });
      }
    } else {
      const result = await launchImageLibraryAsync({
        mediaTypes: MediaTypeOptions.Images,
        allowsEditing: true,
        allowsMultipleSelection: false,
        aspect: [4, 3],
        quality: 1,
      });
      if (!result.canceled && result.assets.length) {
        const { uri } = result.assets[0];
        if (activeSide) {
          setAadhaarCard({
            ...aadhaarCard,
            back: uri,
          });
        } else {
          setAadhaarCard({
            ...aadhaarCard,
            front: uri,
          });
        }
      }
    }
  };

  const onSendOCR = async () => {
    if (!aadhaarCard.front || !aadhaarCard.back) return;

    const frontUriParts = aadhaarCard.front.split('.');
    const frontFileType = frontUriParts[frontUriParts.length - 1];
    const backUriParts = aadhaarCard.back.split('.');
    const backFileType = backUriParts[backUriParts.length - 1];

    setLoading(true);
    const formData: FormDataType = new FormData();
    formData.append('front', {
      uri: aadhaarCard.front,
      name: `front.${frontFileType}`,
      type: `image/${frontFileType}`,
    });
    formData.append('back', {
      uri: aadhaarCard.back,
      name: `back.${backFileType}`,
      type: `image/${backFileType}`,
    });
    formData.append('userId', user._id);

    indianOcr(formData)
      .then(({ data }) => {
        if (data.status) {
          setCaptcha(data.data.captcha);
          setStep(1);
        }
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  };

  const onPressCard = (side: number) => {
    setModalVisible(true);
    setActiveSide(side);
  };

  const onVerify = async () => {
    if (!captchaCode) return;

    setLoading(true);
    verifyCaptcha({
      userId: user._id,
      captchaCode,
    })
      .then(() => {
        setStep(2);
      })
      .catch(() => {
        setActiveStep(1);
        setLoading(false);
      });
  };

  const onPressNext = async () => {
    if (!otpCode) return;
    setLoading(true);
    verifyKycOtp({
      userId: user._id,
      otpCode,
    })
      .then(({ data }) => {
        if (data.status) {
          setActiveStep(2);
          dispatch(setUser(data.data));
        } else {
          alert(data.message);
          if (!data.data) {
            setActiveStep(1);
          }
        }
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  };

  return (
    <VStack px={8} py={4}>
      {step === 0 ? (
        <VStack space={4}>
          <VStack
            space={4}
            width="full"
            p={8}
            pt={6}
            backgroundColor="white"
            borderRadius="lg"
            borderColor="#008184"
            borderWidth={1}
          >
            <VStack>
              <Text fontSize={12} color="#008184" mb={1}>
                Upload Aadhaar Front Side
              </Text>
              <Box
                p={2}
                borderWidth={1}
                borderColor="#5E5E5E"
                borderStyle="dotted"
                rounded="lg"
              >
                <Center
                  rounded="lg"
                  overflow="hidden"
                  onTouchEnd={() => onPressCard(0)}
                >
                  <ImageBackground
                    source={
                      aadhaarCard.front
                        ? { uri: aadhaarCard.front }
                        : Images.AadhaarCard
                    }
                    imageStyle={{
                      resizeMode: 'contain',
                    }}
                    style={{
                      width: LAYOUT.width * 0.6,
                      height: LAYOUT.width * 0.6 * 0.62,
                    }}
                  >
                    <Center
                      backgroundColor="rgba(0, 0, 0, 0.4)"
                      width="full"
                      height="full"
                    >
                      <Center
                        rounded="full"
                        backgroundColor="rgba(0, 0, 0, 0.6)"
                        p={2}
                      >
                        <FontAwesome5 name="camera" size={18} color="white" />
                      </Center>
                    </Center>
                  </ImageBackground>
                </Center>
              </Box>
            </VStack>
            <VStack>
              <Text fontSize={12} color="#008184" mb={1}>
                Upload Aadhaar Back Side
              </Text>
              <Box
                p={2}
                borderWidth={1}
                borderColor="#5E5E5E"
                borderStyle="dotted"
                rounded="lg"
              >
                <Center
                  rounded="lg"
                  overflow="hidden"
                  onTouchEnd={() => onPressCard(1)}
                >
                  <ImageBackground
                    source={
                      aadhaarCard.back
                        ? { uri: aadhaarCard.back }
                        : Images.AadhaarCard
                    }
                    imageStyle={{
                      resizeMode: 'contain',
                    }}
                    style={{
                      width: LAYOUT.width * 0.6,
                      height: LAYOUT.width * 0.6 * 0.62,
                    }}
                  >
                    <Center
                      backgroundColor="rgba(0, 0, 0, 0.4)"
                      width="full"
                      height="full"
                    >
                      <Center
                        rounded="full"
                        backgroundColor="rgba(0, 0, 0, 0.6)"
                        p={2}
                      >
                        <FontAwesome5 name="camera" size={18} color="white" />
                      </Center>
                    </Center>
                  </ImageBackground>
                </Center>
              </Box>
            </VStack>
          </VStack>
          <GradientButton
            title="Continue"
            gradientProps={{
              colors: ['#005E6A', '#00B899'],
              style: {
                paddingVertical: 10,
                paddingHorizontal: 24,
                borderRadius: 50,
                width: '100%',
              },
            }}
            buttonProps={{
              onPress: onSendOCR,
              isLoading: loading,
            }}
          />
        </VStack>
      ) : step === 1 ? (
        <VStack space={4}>
          <VStack space={4}>
            <Center>
              <Image
                width={LAYOUT.width * 0.8}
                height="20"
                source={{ uri: `data:image/png;base64,${captcha}` }}
                alt="captcha"
              />
            </Center>
            <Center
              borderColor="#008184"
              borderWidth={1}
              rounded="lg"
              p={8}
              pt={6}
            >
              <FormControl>
                <FormControl.Label>
                  <Text color="#008184">CAPTCHA Code</Text>
                </FormControl.Label>
                <Input
                  placeholder="Please enter the text in the image"
                  placeholderTextColor="#C2C2C2"
                  value={captchaCode}
                  onChangeText={setCaptchaCode}
                />
              </FormControl>
            </Center>
          </VStack>
          <GradientButton
            title="Verify CAPTCHA"
            gradientProps={{
              colors: ['#005E6A', '#00B899'],
              style: {
                paddingVertical: 10,
                paddingHorizontal: 24,
                borderRadius: 50,
                width: '100%',
              },
            }}
            buttonProps={{
              onPress: onVerify,
              isLoading: loading,
            }}
          />
        </VStack>
      ) : step === 2 ? (
        <VStack space={4}>
          <Text color="#5E5E5E" fontSize={12}>
            Please enter the OTP which is sent to the{' '}
            <Text color="#1C2C31" fontWeight={500}>
              registered number of your Aadhaar Card.
            </Text>
          </Text>
          <Center
            p={6}
            rounded="lg"
            borderColor="#008184"
            borderWidth={1}
            backgroundColor="white"
          >
            <FormControl mb="5">
              <FormControl.Label>
                <Text color="#008184">Enter 6-digit OTP</Text>
              </FormControl.Label>
              <OTPTextInput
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
          </Center>
          <GradientButton
            title="Verify OTP"
            gradientProps={{
              colors: ['#005E6A', '#00B899'],
              style: {
                paddingVertical: 10,
                paddingHorizontal: 24,
                borderRadius: 50,
                width: '100%',
              },
            }}
            buttonProps={{
              onPress: onPressNext,
              isLoading: loading,
            }}
          />
        </VStack>
      ) : null}
      <Modal
        isOpen={modalVisible}
        onClose={() => setModalVisible(false)}
        size="md"
      >
        <Modal.Content maxH="212" mt="auto" mb="0">
          <Modal.Body>
            <VStack space={2}>
              <Button
                width="full"
                variant="ghost"
                onPress={() => onSelectImagePicker('camera')}
              >
                <Text color="#008184">Camera</Text>
              </Button>
              <Button
                width="full"
                variant="ghost"
                onPress={() => onSelectImagePicker('library')}
              >
                <Text color="#008184">Choose from a photo</Text>
              </Button>
            </VStack>
          </Modal.Body>
          <Modal.Footer p={0}>
            <Button
              variant="ghost"
              colorScheme="blueGray"
              width="full"
              onPress={() => {
                setModalVisible(false);
              }}
            >
              Cancel
            </Button>
          </Modal.Footer>
        </Modal.Content>
      </Modal>
    </VStack>
  );
};

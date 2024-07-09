import React, { useState, useEffect, useCallback } from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Camera } from 'expo-camera';
import * as MediaLibrary from 'expo-media-library';
import { LinearGradient } from 'expo-linear-gradient';

import {
  Box,
  Center,
  Container,
  HStack,
  Image,
  ScrollView,
  Text,
  VStack,
  View,
} from 'native-base';

import { LAYOUT } from 'lib/theme';
import { Images } from 'config/constants';
import { RootStackParamList } from 'navigation/types';

import Header from 'components/Header';

import { Pan } from './Pan';
import { Aadhaar } from './Aadhaar';
import { Confirm } from './Confirm';
import { Address } from './Address';
import { References } from './References';

type Props = NativeStackScreenProps<RootStackParamList, 'Verification'>;

const StepView = ({
  label,
  status,
  done,
}: {
  label: string;
  status: boolean;
  done: boolean;
}) =>
  status ? (
    <LinearGradient
      colors={['#005E6A', '#00B899']}
      start={[0, 0]}
      end={[1, 1]}
      locations={[0.1, 0.9]}
      style={{
        width: 25,
        height: 25,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 50,
      }}
    >
      <Text fontSize={14} color="white">
        {label}
      </Text>
    </LinearGradient>
  ) : (
    <Center
      width="5"
      height="5"
      backgroundColor={done ? '#008184' : '#F6F6F6'}
      rounded="full"
      borderColor="#5E5E5E"
      borderWidth={done ? 0 : 1}
    >
      <Text fontSize={10} color={done ? 'white' : '#5E5E5E'}>
        {label}
      </Text>
    </Center>
  );

export const VerificationScreen: React.FC<Props> = (props) => {
  const [cameraPermission, requestCameraPermission] =
    Camera.useCameraPermissions();
  const [mediaPermission, requestMediaPermission] =
    MediaLibrary.usePermissions();

  const [activeStep, setActiveStep] = useState<number>(1);

  const askPermission = useCallback(
    async (target: string) => {
      if (target === 'camera') {
        await requestCameraPermission();
      } else if (target === 'media') {
        await requestMediaPermission();
      }
    },
    [requestCameraPermission, requestMediaPermission]
  );

  useEffect(() => {
    if (!cameraPermission?.granted) {
      askPermission('camera');
    } else if (!mediaPermission?.granted) {
      askPermission('media');
    }
  }, [askPermission, cameraPermission, mediaPermission]);

  useEffect(() => {
    setActiveStep(props.route.params.page || 1);
  }, [props.route.params.page]);

  return (
    <View height="full">
      <Image
        source={Images.KYCBackground}
        alt="Background"
        style={{
          position: 'absolute',
          width: LAYOUT.width,
          height: LAYOUT.height,
          flex: 1,
          objectFit: 'fill',
        }}
      />
      <ScrollView>
        <Header title="Personal Info" back style={{ px: 8, flex: 1 }} />
        <VStack height="full" width="full" flex={1}>
          <Center my={6}>
            <Container>
              <HStack alignItems="center">
                <StepView
                  label="1"
                  status={activeStep === 1}
                  done={activeStep > 1}
                />
                <Box
                  mx={2}
                  borderBottomWidth={1}
                  borderColor="#5E5E5E"
                  borderStyle="dotted"
                  flex={1}
                ></Box>
                <StepView
                  label="2"
                  status={activeStep === 2}
                  done={activeStep > 2}
                />
                <Box
                  mx={2}
                  borderBottomWidth={1}
                  borderColor="#5E5E5E"
                  borderStyle="dotted"
                  flex={1}
                ></Box>
                <StepView
                  label="3"
                  status={activeStep === 3}
                  done={activeStep > 3}
                />
                <Box
                  mx={2}
                  borderBottomWidth={1}
                  borderColor="#5E5E5E"
                  borderStyle="dotted"
                  flex={1}
                ></Box>
                <StepView
                  label="4"
                  status={activeStep === 4}
                  done={activeStep > 4}
                />
                <Box
                  mx={2}
                  borderBottomWidth={1}
                  borderColor="#5E5E5E"
                  borderStyle="dotted"
                  flex={1}
                ></Box>
                <StepView
                  label="5"
                  status={activeStep === 5}
                  done={activeStep > 5}
                />
              </HStack>
            </Container>
          </Center>
          {activeStep === 1 ? (
            <Pan {...props} setActiveStep={setActiveStep} />
          ) : activeStep === 2 ? (
            <Aadhaar {...props} setActiveStep={setActiveStep} />
          ) : activeStep === 3 ? (
            <Confirm {...props} setActiveStep={setActiveStep} />
          ) : activeStep === 4 ? (
            <Address {...props} setActiveStep={setActiveStep} />
          ) : activeStep === 5 ? (
            <References {...props} setActiveStep={setActiveStep} />
          ) : null}
        </VStack>
      </ScrollView>
    </View>
  );
};

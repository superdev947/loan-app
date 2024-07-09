import React from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import {
  Center,
  Checkbox,
  Image,
  ScrollView,
  Text,
  VStack,
  View,
} from 'native-base';

import { LAYOUT } from 'lib/theme';
import { RootStackParamList } from 'navigation/types';
import { Images } from 'config/constants';
import Header from 'components/Header';
import { GradientButton } from 'components/GradientButton';

type Props = NativeStackScreenProps<RootStackParamList, 'ESign'>;

export const ESignScreen: React.FC<Props> = () => {
  return (
    <View>
      <Image
        source={Images.Background1}
        alt="Background"
        style={{
          position: 'absolute',
          width: LAYOUT.width,
          height: LAYOUT.height,
          flex: 1,
          objectFit: 'fill',
        }}
      />
      <Header title="E-Sign" back style={{ px: 8 }} />
      <VStack px={7} pt={5} style={{ height: LAYOUT.height * 0.64 }}>
        <VStack
          p={5}
          rounded="lg"
          borderWidth={1}
          borderColor="#008184"
          backgroundColor="white"
        >
          <ScrollView showsVerticalScrollIndicator={false}>
            <Text color="#008184" fontSize={10}>
              {`By using our banking app, you agree to the following terms and conditions:\n\n • You are responsible for the accuracy and completeness of the information you provide to us, such as your name, address, date of birth, email, phone number, etc. You must update this information whenever it changes.\n\n • You authorize us to collect, store, use, and share your personal information with our affiliates, service providers, regulators, and other third parties as necessary for the operation of our banking app and the provision of our services. We will protect your personal information in accordance with applicable laws and regulations.\n\n • You acknowledge that we may use cookies, web beacons, and other technologies to collect and analyze data about your usage of our banking app. We may also use this data to personalize your experience and offer you relevant products and services. \n\n • You agree that we may contact you from time to time via email or phone to inform you about new features, offers, promotions, or other matters related to our banking app. You can opt out of receiving such communications at any time by following the instructions in each message or by contacting us at email.\n\n • You understand that by using our banking app, you accept the risk of losing access to your account or data due to technical issues, human errors, hacking attempts, or other causes beyond our control. We are not liable for any damages or losses arising from such events.\n\n • You agree that these terms and conditions are governed by the laws of India and any disputes arising from them shall be subject to the exclusive jurisdiction of the courts of India. \n\n • If you have any questions or concerns about these terms and conditions or our banking app in general, please feel free to contact us at email. We appreciate your feedback and cooperation. Thank you for choosing our banking app! 😊`}
            </Text>
          </ScrollView>
        </VStack>
        <Center>
          <Checkbox value="terms" size="sm" colorScheme="green" my={4}>
            <Text color="#5E5E5E" fontSize={10}>
              I agree to the{' '}
              <Text fontWeight={700} color="#008184">
                submit my details
              </Text>{' '}
              to{' '}
              <Text fontWeight={700} color="#008184">
                E-Nach Mandate
              </Text>
            </Text>
          </Checkbox>
          <GradientButton
            title="Proceed"
            gradientProps={{
              colors: ['#005E6A', '#00B899'],
              style: {
                borderRadius: 50,
                width: '100%',
              },
            }}
            buttonProps={{
              style: {
                paddingTop: 10,
                paddingBottom: 10,
              },
            }}
          />
        </Center>
      </VStack>
    </View>
  );
};

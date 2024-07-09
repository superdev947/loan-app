import React from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Entypo, Ionicons } from '@expo/vector-icons';

import {
  Box,
  Center,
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
import { GradientButton } from 'components/GradientButton';

type Props = NativeStackScreenProps<RootStackParamList, 'RePayment'>;

export const RePaymentScreen: React.FC<Props> = ({ navigation }) => {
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
      <ScrollView px={8}>
        <Header title="Repayment" />
        <Center mt={8}>
          <Image
            source={Images.CoinsIcon}
            alt="Cash"
            width={187}
            height={187}
          />
          <Text color="#008184" fontSize={26} fontWeight={700} mt={-8}>
            Pay your EMI Now!
          </Text>
          <Text
            color="#5E5E5E"
            fontSize={12}
            textAlign="center"
            mt={2}
          >{`Pay EMI bills safely, conveniently & easily.\nEnter amount below to pay for next bill!`}</Text>
        </Center>
        <VStack
          space={2}
          borderWidth={1}
          borderColor="#00B899"
          px={5}
          pt={5}
          pb={8}
          rounded="md"
          mt={6}
          backgroundColor="white"
          marginBottom={125}
          position="relative"
        >
          <HStack justifyContent="space-between">
            <Text fontSize={15} color="#008184">
              Monthly EMI
            </Text>
            <Text fontSize={15} color="#004558" fontWeight={500}>
              ₹139.95
            </Text>
          </HStack>
          <HStack justifyContent="space-between" alignItems="center">
            <Text fontSize={15} color="#008184">
              Other Amount
            </Text>
            <HStack
              alignItems="center"
              space={1}
              borderWidth={1}
              borderColor="#008184"
              borderStyle="dotted"
              rounded="md"
              px={2}
              py={1}
            >
              <Text fontSize={13} color="#004558" fontWeight={500}>
                ₹123.00
              </Text>
              <Ionicons name="md-close-circle" size={17} color="#004558" />
            </HStack>
          </HStack>
          <HStack justifyContent="space-between">
            <Text fontSize={15} color="#008184" fontWeight={700}>
              Total Payable Amount
            </Text>
            <Text fontSize={15} color="#004558" fontWeight={700}>
              ₹262.95
            </Text>
          </HStack>
          <HStack justifyContent="space-between" alignItems="center">
            <Text fontSize={13} color="#5E5E5E">
              Status
            </Text>
            <Box px={3} py={1} backgroundColor="#FFEFEF" rounded="md">
              <Text fontSize={11} color="#E31315" fontWeight={700}>
                Unpaid
              </Text>
            </Box>
          </HStack>
          <Center>
            <GradientButton
              title="Pay Now"
              gradientProps={{
                colors: ['#005E6A', '#00B899'],
                style: {
                  position: 'absolute',
                  bottom: -47.5,
                  paddingVertical: 7,
                  paddingHorizontal: 20,
                  borderRadius: 50,
                },
              }}
              buttonProps={{
                endIcon: (
                  <Entypo
                    name="chevron-small-right"
                    size={14}
                    color="black"
                    style={{ backgroundColor: '#C9FBE0', borderRadius: 50 }}
                  />
                ),
                onPress: () => navigation.navigate('LoanStatus'),
              }}
            />
          </Center>
        </VStack>
      </ScrollView>
    </View>
  );
};

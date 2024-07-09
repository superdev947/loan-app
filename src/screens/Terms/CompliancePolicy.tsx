import React from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { ScrollView, HStack, Image, Text, VStack, Box } from 'native-base';

import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

// navigation
import { LAYOUT } from 'lib/theme';
import { Images } from 'config/constants';
import { RootStackParamList } from 'navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'CompliancePolicy'>;

export const CompliancePolicyScreen: React.FC<Props> = ({ navigation }) => {
  return (
    <Box flex={1}>
      <Image
        source={Images.Background2}
        alt="Background"
        style={{
          position: 'absolute',
          width: LAYOUT.width,
          height: LAYOUT.height,
          flex: 1,
          objectFit: 'fill',
        }}
      />
      <LinearGradient
        colors={['#005E6A', '#00B899']}
        start={[0, 0]}
        end={[1, 1]}
        locations={[0.1, 0.9]}
        style={{
          width: LAYOUT.width,
          height: LAYOUT.height * 0.33,
          borderBottomLeftRadius: 20,
          borderBottomRightRadius: 20,
        }}
      >
        <HStack
          pt={12}
          px={8}
          justifyContent="space-between"
          alignItems="center"
        >
          <HStack alignItems="flex-start" space={1}>
            <Ionicons
              name="chevron-back-circle"
              size={35}
              color="#C9FBE0"
              onPress={() => navigation.goBack()}
            />
          </HStack>
        </HStack>
        <Text
          px={9}
          color="#fff"
          fontSize={30}
          fontWeight={700}
          style={{ position: 'absolute', bottom: 10 }}
        >
          {'Compliance\nPolicy'}
        </Text>
        <Image
          source={Images.Logo2}
          alt="logo"
          style={{
            resizeMode: 'contain',
            position: 'absolute',
            right: -10,
            bottom: -10,
            height: LAYOUT.width * 0.45,
            width: LAYOUT.width * 0.45,
          }}
        />
      </LinearGradient>
      <ScrollView flex={1}>
        <VStack px={7} pt={5} space={5}>
          <HStack
            p={3}
            rounded="lg"
            borderWidth={1}
            borderColor="#008184"
            backgroundColor="white"
            justifyContent="space-between"
            alignItems="center"
          >
            <HStack space={2} alignItems="center">
              <Image
                alt="lock"
                source={Images.LockIcon}
                style={{ resizeMode: 'contain', width: 20, height: 20 }}
              />
              <Text color="#008184">Privacy Policy</Text>
            </HStack>
            <Ionicons name="chevron-forward-circle" size={26} color="#004558" />
          </HStack>
          <HStack
            p={3}
            rounded="lg"
            borderWidth={1}
            borderColor="#008184"
            backgroundColor="white"
            justifyContent="space-between"
            alignItems="center"
          >
            <HStack space={2} alignItems="center">
              <Image
                source={Images.RefundIcon}
                style={{ resizeMode: 'contain', width: 20, height: 20 }}
                alt="card"
              />
              <Text color="#008184">{'Refund &\nCancellation Policy'}</Text>
            </HStack>
            <Ionicons name="chevron-forward-circle" size={26} color="#004558" />
          </HStack>
          <HStack
            p={3}
            rounded="lg"
            borderWidth={1}
            borderColor="#008184"
            backgroundColor="white"
            justifyContent="space-between"
            alignItems="center"
          >
            <HStack space={2} alignItems="center">
              <Image
                source={Images.BookIcon}
                style={{ resizeMode: 'contain', width: 20, height: 20 }}
                alt="book"
              />
              <Text color="#008184">Terms & Conditions</Text>
            </HStack>
            <Ionicons name="chevron-forward-circle" size={26} color="#004558" />
          </HStack>
          <HStack
            p={3}
            rounded="lg"
            borderWidth={1}
            borderColor="#008184"
            backgroundColor="white"
            justifyContent="space-between"
            alignItems="center"
          >
            <HStack space={2} alignItems="center">
              <Image
                source={Images.InfoIcon}
                style={{ resizeMode: 'contain', width: 20, height: 20 }}
                alt="info"
              />
              <Text color="#008184">Grievance Policy</Text>
            </HStack>
            <Ionicons
              name="chevron-forward-circle"
              size={26}
              color="#004558"
              onPress={() => navigation.navigate('ComplaintGrievance')}
            />
          </HStack>
        </VStack>
      </ScrollView>
    </Box>
  );
};

import React from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { ScrollView, HStack, Image, Text, VStack, Box } from 'native-base';

import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

// navigation
import { LAYOUT } from 'lib/theme';
import { Images } from 'config/constants';
import { RootStackParamList } from 'navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'AboutJHB'>;

export const AboutJHBScreen: React.FC<Props> = ({ navigation }) => {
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
          {'About\nJHB'}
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
      <VStack px={7} pt={5} style={{ height: LAYOUT.height * 0.64 }}>
        <VStack
          p={5}
          rounded="lg"
          borderWidth={1}
          borderColor="#008184"
          backgroundColor="white"
        >
          <ScrollView showsVerticalScrollIndicator={false}>
            <Text color="#008184">
              PayRupik is a full-process credit platform based on the mobile
              Internet. The product provides the users with instant I personal
              loans with less documents. We focus on the resolution of urgent
              cases to borrow money. In particular, we solve the daily needs of
              the working class for urgent and instant loans. We control risk
              based on Big Data and users can complete the loan without a
              mortgage. The refund also supports multiple methods of online
              transfer and offline payment. We invented a platform to grant
              loans through fully automated mobile phones, sending data for
              review in 10 minutes, and the money will arrive to your account
              within 24 hours. Our goal is to provide a fast, simple and secure
              loan service. The cash loan products we provide are with an amount
              of •1,000 to 220,000. PayRupik is a product of Sayyam Investments
              Private Limited, which is registered under RBI. Agyathuri,
              Chamajali, Amingaon Guwahati Kamrup AS 781031
            </Text>
          </ScrollView>
        </VStack>
      </VStack>
    </Box>
  );
};

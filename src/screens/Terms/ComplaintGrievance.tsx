import React from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { ScrollView, HStack, Image, Text, VStack, Box } from 'native-base';

import {
  FontAwesome,
  FontAwesome5,
  Ionicons,
  MaterialIcons,
} from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

// navigation
import { LAYOUT } from 'lib/theme';
import { Images } from 'config/constants';
import { RootStackParamList } from 'navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'ComplaintGrievance'>;

export const ComplaintGrievanceScreen: React.FC<Props> = ({ navigation }) => {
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
          borderBottomLeftRadius: 20,
          borderBottomRightRadius: 20,
          paddingBottom: 15,
        }}
      >
        <HStack pt={12} px={8} justifyContent="space-between">
          <HStack alignItems="flex-start" space={1}>
            <Ionicons
              name="chevron-back-circle"
              size={35}
              color="#C9FBE0"
              onPress={() => navigation.goBack()}
            />
          </HStack>
          <Text
            color="#fff"
            fontSize={30}
            fontWeight={700}
            style={{ textAlign: 'right' }}
          >
            {'Complaint\n& Grievance'}
          </Text>
        </HStack>
      </LinearGradient>
      <ScrollView flex={1}>
        <VStack px={8} my={5}>
          <HStack>
            <FontAwesome
              name="circle"
              size={5}
              color="#008184"
              style={{ marginTop: 8.5, marginRight: 10 }}
            />
            <Text color="#008184">
              There is a premium version of the dedicated team for complaints.
              Have complaints on PayRupik loan or Customer Service? Contact us
              in the following ways and it will be resolved in 24 hours.
            </Text>
          </HStack>
          <HStack>
            <FontAwesome
              name="circle"
              size={5}
              color="#008184"
              style={{ marginTop: 8.5, marginRight: 10 }}
            />
            <Text color="#008184">
              For help or product Q&A, please contact online customer service.
              The following contact details are for complaints only.
            </Text>
          </HStack>
          <VStack
            mt={3}
            p={5}
            rounded="lg"
            borderWidth={1}
            borderColor="#008184"
            backgroundColor="white"
            space={4}
          >
            <HStack alignItems="center" space={5}>
              <MaterialIcons name="local-phone" size={40} color="#008184" />
              <VStack>
                <Text color="#008184" fontSize={13}>
                  Complaint Number:
                </Text>
                <Text color="#008184" fontSize={13} fontWeight={700}>
                  +971 50 1233 456
                </Text>
              </VStack>
            </HStack>
            <HStack alignItems="center" space={5}>
              <MaterialIcons name="mail" size={40} color="#008184" />
              <VStack>
                <Text color="#008184" fontSize={13}>
                  Complaint Email:
                </Text>
                <Text color="#008184" fontSize={13} fontWeight={700}>
                  support@bank.org
                </Text>
              </VStack>
            </HStack>
            <HStack alignItems="center" space={5}>
              <FontAwesome5 name="stopwatch" size={40} color="#008184" />
              <VStack>
                <Text color="#008184" fontSize={13}>
                  Working Time:
                </Text>
                <Text color="#008184" fontSize={13} fontWeight={700}>
                  10:00 - 18:00 Hrs
                </Text>
              </VStack>
            </HStack>
          </VStack>
        </VStack>
      </ScrollView>
    </Box>
  );
};

import React from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { TouchableOpacity } from 'react-native';

import {
  ScrollView,
  HStack,
  Image,
  Text,
  VStack,
  Box,
  Center,
} from 'native-base';

import { LinearGradient } from 'expo-linear-gradient';
import { FontAwesome5, Ionicons, MaterialIcons } from '@expo/vector-icons';

// navigation

import { LAYOUT } from 'lib/theme';
import { Images } from 'config/constants';
import { RootStackParamList } from 'navigation/types';
import { GradientButton } from 'components/GradientButton';

type Props = NativeStackScreenProps<RootStackParamList, 'ConnnectUs'>;

export const ConnnectUsScreen: React.FC<Props> = ({ navigation }) => {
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
      <ScrollView flex={1}>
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
            Connect{'\n'}With Us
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
        <HStack px={8} mt={4} space={4}>
          <Image
            source={Images.ConnectUsAvatar}
            alt="avatar"
            style={{
              resizeMode: 'contain',
              height: LAYOUT.width * 0.35,
              width: LAYOUT.width * 0.35,
            }}
          />
          <VStack style={{ paddingRight: 20 }}>
            <Text fontSize={18} color="#008184" fontWeight={700} mb={1}>
              {'Our online quick\ncustomer support\nis available 24/7!'}
            </Text>
            <GradientButton
              title="Online Chat"
              gradientProps={{
                colors: ['#005E6A', '#00B899'],
                style: {
                  borderRadius: 50,
                  paddingHorizontal: 28,
                },
              }}
              buttonProps={{
                startIcon: (
                  <TouchableOpacity>
                    <Image
                      source={Images.Chat2Icon}
                      alt="avatar"
                      style={{ resizeMode: 'contain', width: 22, height: 22 }}
                    />
                  </TouchableOpacity>
                ),
                style: {
                  paddingTop: 6,
                  paddingBottom: 6,
                },
              }}
            />
          </VStack>
        </HStack>
        <Center px={7} mt={4}>
          <Text fontSize={12} color="#5E5E5E">
            Or, you can choose the following ways to contact us:
          </Text>
        </Center>
        <VStack px={8}>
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
                  Customer Service:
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
                  Email:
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
                  9:00 - 18:00 Hrs
                </Text>
              </VStack>
            </HStack>
          </VStack>
        </VStack>
      </ScrollView>
    </Box>
  );
};

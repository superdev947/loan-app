import React, { useState } from 'react';
import {
  Center,
  Button,
  ScrollView,
  HStack,
  Image,
  View,
  Text,
  VStack,
  Input,
  FormControl,
  Box,
} from 'native-base';
import { TouchableOpacity } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Entypo, Fontisto, MaterialCommunityIcons } from '@expo/vector-icons';

import Carousel from 'react-native-reanimated-carousel';
import { useSharedValue } from 'react-native-reanimated';

import { Images } from 'config/constants';

import { LAYOUT } from 'lib/theme';
import { useSelector } from 'lib/redux/store';

import { RootStackParamList } from 'navigation/types';

import Header from 'components/Header';
import { GradientButton } from 'components/GradientButton';
import { PaginationItem } from 'components/PaginationItem';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export const HomeScreen: React.FC<Props> = ({ navigation }) => {
  const { user } = useSelector((state) => state.auth);
  const progressValue = useSharedValue<number>(0);
  const [loan, setLoan] = useState('20000');

  const onChange = (value: string) => {
    setLoan(value.replace(/[^0-9]/g, ''));
  };

  const addNumber = () => {
    setLoan((e) => String(Number(e) + 1));
  };

  const minusNumber = () => {
    setLoan((e) => {
      const number = Number(e) - 1;
      return number >= 0 ? String(number) : e;
    });
  };

  const getMyLoan = () => {
    // navigation.navigate('LoanEligibility', {
    //   loan: Number(loan),
    // });
    // return;
    // navigation.navigate('Verification', {
    //   loan: Number(loan),
    // });
    // return;
    if (Number(loan) < 500) {
      alert('The loan amount must be 500 or more.');
      return;
    }
    if (!user.idVerified) {
      navigation.navigate('Verification', {
        loan: Number(loan),
      });
    } else {
      navigation.navigate('Verification', {
        loan: Number(loan),
        page: 3,
      });
    }
  };

  return (
    <View>
      <Image
        source={Images.HomeBackground}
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
        <Header
          title="Home"
          leftIcon={
            <TouchableOpacity onPress={() => navigation.navigate('AboutJHB')}>
              <Image
                source={Images.Logo}
                alt="Logo"
                width="32px"
                height="35px"
              />
            </TouchableOpacity>
          }
          rightIcon={
            <TouchableOpacity onPress={() => navigation.navigate('ConnnectUs')}>
              <Image source={Images.ChatIcon} alt="Support" width="44px" />
            </TouchableOpacity>
          }
          style={{ px: 8 }}
        />
        <VStack space={3} mt={8} px={8}>
          <Center>
            <Text color="#005E6A">Start with</Text>
          </Center>
          <Center
            p={6}
            pb={10}
            mb={8}
            rounded="md"
            style={{
              backgroundColor: 'white',
              shadowColor: '#35d4aa',
              shadowOffset: {
                width: 0,
                height: 7,
              },
              shadowOpacity: 0.21,
              shadowRadius: 7.68,
              elevation: 20,
              position: 'relative',
            }}
          >
            <HStack space={2} justifyContent="space-between">
              <FormControl
                boxSize="border-box"
                borderColor="#008184"
                borderBottomWidth={1}
                borderStyle="dotted"
                flex={1}
              >
                <Input
                  flex={1}
                  pb={0}
                  pt={0}
                  color="#008184"
                  fontSize={32}
                  fontWeight="bold"
                  variant="unstyled"
                  keyboardType="numeric"
                  InputLeftElement={
                    <Text
                      color="#008184"
                      fontWeight="bold"
                      fontSize={16}
                      mt={2.5}
                    >
                      ₹
                    </Text>
                  }
                  _input={{ px: 0 }}
                  onChangeText={(text) => onChange(text)}
                  value={loan}
                />
              </FormControl>
              <VStack space={1}>
                <Button
                  py={0.1}
                  px={1.5}
                  variant="ghost"
                  borderBottomWidth={2}
                  borderColor="rgba(0, 69, 88, 0.20)"
                  rounded="sm"
                  borderWidth={0.1}
                  onPress={addNumber}
                >
                  <Text color="#008184" fontSize={12}>
                    +
                  </Text>
                </Button>
                <Button
                  py={0.1}
                  px={1.5}
                  variant="ghost"
                  borderBottomWidth={2}
                  borderColor="rgba(0, 69, 88, 0.20)"
                  rounded="sm"
                  borderWidth={0.1}
                  onPress={minusNumber}
                >
                  <Text color="#008184" fontSize={12}>
                    -
                  </Text>
                </Button>
              </VStack>
            </HStack>
            <GradientButton
              title="Get my Loan"
              gradientProps={{
                colors: ['#005E6A', '#00B899'],
                style: {
                  position: 'absolute',
                  bottom: -18,
                  borderRadius: 50,
                  paddingHorizontal: 28,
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
                onPress: getMyLoan,
                style: {
                  paddingTop: 9,
                  paddingBottom: 9,
                },
              }}
            />
          </Center>
          <VStack
            p={6}
            rounded="md"
            borderColor="#00B899"
            borderWidth={1}
            backgroundColor="white"
          >
            <HStack alignItems="center" space={2} justifyContent="flex-start">
              <Text color="#008184" fontSize={18} fontWeight="bold">
                Loan in 3 steps
              </Text>
              <Entypo
                name="chevron-small-right"
                size={18}
                color="white"
                style={{ backgroundColor: '#004558', borderRadius: 50 }}
              />
            </HStack>
            <HStack
              alignItems="center"
              space={2}
              justifyContent="space-between"
              mt={4}
            >
              <VStack alignItems="center" space={1}>
                <Image
                  source={Images.PenIcon}
                  alt="Fill in"
                  width={44}
                  height={44}
                />
                <Text fontSize={12} color="#5E5E5E">
                  Fill in
                </Text>
              </VStack>
              <Box
                borderBottomWidth={1}
                borderStyle="dotted"
                borderColor="#008184"
                flex={1}
                mt={-4}
              ></Box>
              <VStack alignItems="center" space={1}>
                <Image
                  source={Images.ClockIcon}
                  alt="Fill in"
                  width={44}
                  height={44}
                />
                <Text fontSize={12} color="#5E5E5E">
                  Reviewing
                </Text>
              </VStack>
              <Box
                borderBottomWidth={1}
                borderStyle="dotted"
                borderColor="#008184"
                flex={1}
                mt={-4}
              ></Box>
              <VStack alignItems="center" space={1}>
                <Image
                  source={Images.CardIcon}
                  alt="Fill in"
                  width={44}
                  height={44}
                />
                <Text fontSize={12} color="#5E5E5E">
                  Disbursement
                </Text>
              </VStack>
            </HStack>
          </VStack>
        </VStack>
        <Carousel
          loop
          width={LAYOUT.width}
          height={LAYOUT.width / 3}
          style={{
            marginTop: 22,
          }}
          pagingEnabled={true}
          snapEnabled={true}
          mode="parallax"
          modeConfig={{
            parallaxScrollingScale: 0.75,
            parallaxScrollingOffset: 110,
          }}
          data={[...new Array(6).keys()]}
          scrollAnimationDuration={1000}
          onProgressChange={(_, absoluteProgress) =>
            (progressValue.value = absoluteProgress)
          }
          renderItem={({ index }) => (
            <HStack
              key={index}
              style={{
                flex: 1,
                borderWidth: 1.5,
                borderRadius: 13,
                borderColor: '#00B899',
                justifyContent: 'center',
                backgroundColor: 'white',
                overflow: 'hidden',
              }}
            >
              <VStack p={6} justifyContent="space-between" space={2} flex={1}>
                <Text color="#008184" fontSize={18}>
                  Main Heading
                </Text>
                <Text color="#5E5E5E" fontSize={12} flex={1} flexWrap="wrap">
                  Main paragraph text, this is where content will be written
                </Text>
              </VStack>
              <Image
                source={Images.WalletIcon}
                alt="wallet"
                width={110}
                height={110}
                mt={7}
              />
            </HStack>
          )}
        />
        <Center>
          <HStack
            space={1}
            justifyContent="center"
            padding={1}
            backgroundColor="white"
            rounded="full"
            borderColor="#00B899"
            borderWidth={1}
          >
            {[...new Array(6).keys()].map((index) => (
              <PaginationItem
                animValue={progressValue}
                index={index}
                key={index}
                isRotate={false}
                length={6}
              />
            ))}
          </HStack>
        </Center>
        <Center marginBottom={100} mt={4}>
          <HStack space={3}>
            <HStack space={1} alignItems="center">
              <Fontisto name="locked" size={12} color="black" />
              <Text fontSize={13} fontWeight="bold">
                SAFE AND SECURE
              </Text>
            </HStack>
            <HStack space={1} alignItems="center">
              <MaterialCommunityIcons
                name="shield-check"
                size={13}
                color="black"
              />
              <Text fontSize={13} fontWeight="bold">
                Private
              </Text>
            </HStack>
          </HStack>
          <Text
            color="#5E5E5E"
            fontSize={10}
            textAlign="center"
            maxWidth={LAYOUT.width / 1.5}
            mt={2}
          >
            Your personal details will only be used to access your application &
            won&apos;t be shared with 3rd parties
          </Text>
        </Center>
      </ScrollView>
    </View>
  );
};

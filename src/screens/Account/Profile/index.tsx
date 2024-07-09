import React, { useEffect, useState } from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import {
  Center,
  HStack,
  Image,
  ScrollView,
  Text,
  VStack,
  View,
} from 'native-base';
import { TouchableOpacity } from 'react-native';
import Carousel from 'react-native-reanimated-carousel';
import { useSharedValue } from 'react-native-reanimated';

import moment from 'moment';
import { Entypo, EvilIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

import { getMonthly } from 'utils';
import { Images } from 'config/constants';
import { RootStackParamList } from 'navigation/types';
import { getLoan } from 'lib/api';
import { LAYOUT } from 'lib/theme';
import { LoanModel } from 'lib/api/loan/model';
import { logout } from 'lib/redux/reducers/authReducer';
import { dispatch, useSelector } from 'lib/redux/store';
import Header from 'components/Header';
import { GradientButton } from 'components/GradientButton';
import { PaginationItem } from 'components/PaginationItem';

type Props = NativeStackScreenProps<RootStackParamList, 'Account'>;

export const ProfileScreen: React.FC<Props> = ({ navigation }) => {
  const { user } = useSelector((state) => state.auth);
  const progressValue = useSharedValue<number>(0);
  const [loan, setLoan] = useState<LoanModel[]>([]);

  const onLogout = () => {
    dispatch(logout());
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      getLoan().then(({ data }) => {
        setLoan(data.data);
      });
    });

    return unsubscribe;
  }, [navigation]);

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
      <ScrollView>
        <Header title="Welcome!" style={{ px: 8 }} />
        <VStack my={4} px={8} space={2} marginBottom={125}>
          <HStack alignItems="center" justifyContent="space-between">
            <VStack>
              <Text
                fontWeight={700}
                fontSize={40}
                color="#008184"
                style={{ textTransform: 'capitalize' }}
              >
                {user.firstname}
              </Text>
              <Text
                fontSize={18}
                fontWeight={700}
                color="#008184"
                style={{ textTransform: 'capitalize' }}
              >
                {user.lastname}
              </Text>
              <GradientButton
                title="Edit Details"
                gradientProps={{
                  colors: ['#005E6A', '#00B899'],
                  style: {
                    borderRadius: 50,
                    width: '100%',
                  },
                }}
                buttonProps={{
                  onPress: () => navigation.navigate('ProfileEdit'),
                  style: {
                    paddingTop: 5,
                    paddingBottom: 5,
                    paddingLeft: 15,
                    paddingRight: 15,
                  },
                }}
              />
            </VStack>
            {user.photo ? (
              <Image
                source={{ uri: user.photo }}
                alt="avatar"
                style={{
                  width: 120,
                  height: 120,
                  borderRadius: 20,
                }}
              />
            ) : (
              <EvilIcons name="user" size={150} color="black" />
            )}
          </HStack>
          <VStack
            mt={5}
            p={4}
            rounded="lg"
            borderWidth={1}
            borderColor="#008184"
            backgroundColor="white"
            space={4}
          >
            <Text fontSize={20} color="#008184" fontWeight={700}>
              Payment Statistics
            </Text>
            <HStack justifyContent="space-between">
              <HStack
                py={1}
                px={3}
                backgroundColor="#FFEFEF"
                rounded="md"
                alignItems="center"
                space={2}
              >
                <VStack>
                  <Text fontWeight={500} fontSize={16} color="#E31315">
                    Total Due
                  </Text>
                  <Text fontWeight={700} fontSize={18} color="#E31315">
                    ₹{Number(user.totalDue.toFixed(2)).toLocaleString()}
                  </Text>
                </VStack>
                <TouchableOpacity>
                  <LinearGradient
                    start={[0, 0]}
                    end={[1, 1]}
                    locations={[0.1, 0.9]}
                    colors={['#8B1B1B', '#E31315']}
                    style={{
                      justifyContent: 'center',
                      alignItems: 'center',
                      padding: 10,
                      borderRadius: 8,
                    }}
                  >
                    <Entypo
                      name="chevron-small-right"
                      size={14}
                      color="#E31315"
                      style={{ backgroundColor: '#FFEFEF', borderRadius: 50 }}
                    />
                  </LinearGradient>
                </TouchableOpacity>
              </HStack>
              <VStack py={1} px={3} backgroundColor="#005E6A" rounded="md">
                <Text
                  textAlign="center"
                  fontSize={16}
                  color="#C9FBE0"
                  fontWeight={500}
                >
                  Total Paid
                </Text>
                <Text
                  textAlign="center"
                  fontSize={18}
                  color="#C9FBE0"
                  fontWeight={700}
                >
                  ₹{Number(user.totalPaid.toFixed(2)).toLocaleString()}
                </Text>
              </VStack>
            </HStack>
          </VStack>
          <Carousel
            loop
            width={LAYOUT.width}
            height={LAYOUT.width * 0.4}
            style={{
              marginTop: 10,
            }}
            pagingEnabled={true}
            snapEnabled={true}
            mode="parallax"
            modeConfig={{
              parallaxScrollingScale: 0.75,
              parallaxScrollingOffset: 110,
            }}
            data={loan}
            scrollAnimationDuration={1000}
            onProgressChange={(_, absoluteProgress) =>
              (progressValue.value = absoluteProgress)
            }
            renderItem={({ index, item }) => (
              <VStack
                key={index}
                style={{
                  borderWidth: 1.5,
                  borderRadius: 13,
                  borderColor: '#00B899',
                  justifyContent: 'center',
                  backgroundColor: 'white',
                  overflow: 'hidden',
                  padding: 20,
                }}
              >
                <Text color="#005E6A" fontSize={18} fontWeight={700}>
                  Recent Transactions
                </Text>
                <HStack justifyContent="space-between">
                  <Text fontSize={16} color="#005E6A">
                    Purpose of Loan
                  </Text>
                  <Text fontSize={16} color="#1C2C31">
                    {item.purpose}
                  </Text>
                </HStack>
                <HStack justifyContent="space-between">
                  <Text fontSize={16} color="#005E6A">
                    Next Repayment Date
                  </Text>
                  <Text fontSize={16} color="#1C2C31">
                    {moment(item.nextAt)
                      .add(1, 'months')
                      .format('Do MMM, YYYY')}
                  </Text>
                </HStack>
                <HStack justifyContent="space-between">
                  <Text fontSize={16} color="#005E6A">
                    Interest Rate
                  </Text>
                  <Text fontSize={16} color="#1C2C31">
                    {item.interest}%
                  </Text>
                </HStack>
                <HStack justifyContent="space-between">
                  <Text fontSize={16} color="#005E6A">
                    Monthly Payment
                  </Text>
                  <Text fontSize={16} color="#1C2C31">
                    ₹{Number(getMonthly(item).toFixed(2)).toLocaleString()}
                  </Text>
                </HStack>
              </VStack>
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
              {loan.map((item, key) => (
                <PaginationItem
                  animValue={progressValue}
                  index={key}
                  key={key}
                  isRotate={false}
                  length={6}
                />
              ))}
            </HStack>
          </Center>
          <GradientButton
            title="Log Out"
            gradientProps={{
              colors: ['#005E6A', '#00B899'],
              style: {
                borderRadius: 50,
                width: '100%',
              },
            }}
            buttonProps={{
              onPress: onLogout,
              style: {
                paddingTop: 10,
                paddingBottom: 10,
              },
            }}
          />
        </VStack>
      </ScrollView>
    </View>
  );
};

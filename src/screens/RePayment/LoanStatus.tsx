import React, { useEffect, useState } from 'react';

import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Entypo } from '@expo/vector-icons';

import moment from 'moment';
import { Box, FlatList, HStack, Image, Text, VStack, View } from 'native-base';

import { Images } from 'config/constants';
import { RootStackParamList } from 'navigation/types';

import { getLoan } from 'lib/api';
import { LAYOUT } from 'lib/theme';
import { LoanModel } from 'lib/api/loan/model';

import Header from 'components/Header';
import { GradientButton } from 'components/GradientButton';

type Props = NativeStackScreenProps<RootStackParamList, 'LoanStatus'>;

const statusColors: { [key: string]: string[] } = {
  waiting: ['#8B1B1B', '#E31315'],
  approved: ['#008184', '#1C2C31'],
  rejected: ['#008184', '#008184'],
};

export const LoanStatusScreen: React.FC<Props> = ({ navigation }) => {
  const [loading, setLoading] = useState(false);
  const [loan, setLoan] = useState<LoanModel[]>([]);

  const loadDate = () => {
    setLoading(true);
    getLoan()
      .then(({ data }) => {
        setLoan(data.data);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  };

  const getTotal = (item: LoanModel) => {
    const monthly =
      (((item.amount * item.interest) / 100 / 12) *
        (1 + item.interest / 100 / 12) ** item.months) /
      ((1 + item.interest / 100 / 12) ** item.months - 1);
    const total = Number((monthly * item.months).toFixed(2));
    return total;
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', loadDate);

    return unsubscribe;
  }, [navigation]);

  return (
    <View>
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
      <Header title="Loan Status" back style={{ px: 8 }} />
      <HStack space={2} mt={4} px={7}>
        <Image
          source={Images.CoinsIcon}
          alt="Background"
          width="80px"
          height="80px"
          ml={-2}
        />
        <VStack space={1}>
          <Text fontSize={20} fontWeight={700} color="#008184">
            Pay your EMI now!
          </Text>
          <Text fontSize={10} color="#5E5E5E">
            {`Pay EMI bills safelly, conveniently & easily.\nEnter amount below to pay for next bill!`}
          </Text>
        </VStack>
      </HStack>
      <FlatList
        px={8}
        data={loan}
        refreshing={loading}
        onRefresh={loadDate}
        height={LAYOUT.height - 200}
        showsVerticalScrollIndicator={false}
        keyExtractor={(item, index) => `${index}`}
        renderItem={({ item, index }) => (
          <VStack
            p={4}
            rounded="lg"
            borderWidth={1}
            borderColor="#008184"
            backgroundColor="white"
            space={4}
            mb={loan.length === index + 1 ? 70 : 2}
            key={index}
          >
            <HStack justifyContent="space-between" alignItems="center">
              <Text fontSize={20} color="#008184" fontWeight={700}>
                {item.purpose}
              </Text>
              <GradientButton
                title={
                  item.status.charAt(0).toUpperCase() + item.status.slice(1)
                }
                gradientProps={{
                  colors: statusColors[item.status],
                  style: {
                    paddingVertical: 5,
                    paddingHorizontal: 14,
                    borderRadius: 8,
                  },
                }}
                buttonProps={{
                  endIcon: (
                    <>
                      {item.status !== 'closed' && (
                        <Entypo
                          name="chevron-small-right"
                          size={14}
                          color={item.status === 'due' ? '#E31315' : '#1C2C31'}
                          style={{
                            backgroundColor: '#FFEFEF',
                            borderRadius: 50,
                          }}
                        />
                      )}
                    </>
                  ),
                }}
              />
            </HStack>
            <VStack>
              <HStack justifyContent="space-between" alignItems="center">
                <Text color="#005E6A" fontSize={13}>
                  Date of Loan
                </Text>
                <Text color="#1C2C31" fontSize={13}>
                  {moment(item.startedAt).format('Do MMM, YYYY')}
                </Text>
              </HStack>
              <HStack justifyContent="space-between" alignItems="center">
                <Text color="#005E6A" fontSize={13}>
                  Loan Amount
                </Text>
                <Text color="#1C2C31" fontSize={13}>
                  ₹{Number(item.amount.toFixed(2)).toLocaleString()}
                </Text>
              </HStack>
            </VStack>
            <HStack justifyContent="space-between">
              <Box py={1} px={3} backgroundColor="#C9FBE0" rounded="md">
                <Text fontSize={12} color="#008184">
                  Paid ₹0
                </Text>
              </Box>
              <Box py={1} px={3} backgroundColor="#FFEFEF" rounded="md">
                <Text fontSize={12} color="#E31315">
                  Due ₹{getTotal(item)}
                </Text>
              </Box>
            </HStack>
          </VStack>
        )}
      />
    </View>
  );
};

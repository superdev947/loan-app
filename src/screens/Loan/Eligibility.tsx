import React, { useEffect, useState } from 'react';

import {
  Box,
  Button,
  Center,
  Checkbox,
  HStack,
  Image,
  ScrollView,
  Text,
  VStack,
  View,
} from 'native-base';

import moment from 'moment';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from 'navigation/types';

import { Images } from 'config/constants';
import { LAYOUT } from 'lib/theme';
import { getLoan, requestLoan } from 'lib/api';
import Header from 'components/Header';
import { GradientButton } from 'components/GradientButton';

type Props = NativeStackScreenProps<RootStackParamList, 'LoanEligibility'>;

export const LoanEligibilityScreen: React.FC<Props> = ({
  navigation,
  route,
}) => {
  const { loan } = route.params;
  const purpose = 'School Fees';
  const interest = 15;
  const months = 6;
  const monthly =
    ((((loan || 0) * interest) / 100 / 12) *
      (1 + interest / 100 / 12) ** months) /
    ((1 + interest / 100 / 12) ** months - 1);
  const total = monthly * months;
  const nextAt = new Date();

  const [count, setCount] = useState(1);
  const [agree, setAgree] = useState(false);
  const [loading, setLoading] = useState(false);

  const onRequestLoan = async () => {
    if (!agree) return;
    setLoading(true);
    requestLoan({
      purpose,
      interest,
      months,
      amount: Number(loan),
    })
      .then(({ data }) => {
        navigation.navigate('BankDetail');
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    getLoan().then(({ data }) => {
      setCount(data.data.length + 1);
    });
  }, []);

  return (
    <View>
      <Image
        source={Images.Background3}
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
        <Header back title="Loan Eligibility" style={{ px: 8 }} />
        <HStack alignItems="center" mt={8}>
          <Image
            source={Images.ExpIcon}
            alt="Congrats"
            style={{
              width: 179,
              height: 149,
            }}
          />
          <VStack flex={1} ml={-3}>
            <Text color="#008184" fontWeight={700} fontSize={26}>
              Congrats!
            </Text>
            <Text color="#008184" fontWeight={500} fontSize={18}>
              You are eligible
            </Text>
            <Text color="#5E5E5E" fontSize={12} flexWrap="wrap" flex={1}>
              Kindly allow 3-4 hours for the amount to reflect in your bank
              account.
            </Text>
          </VStack>
        </HStack>
        <Center px={4} mb={8}>
          <VStack
            p={6}
            backgroundColor="white"
            borderWidth={1}
            borderColor="#00B899"
            borderStyle="dotted"
            rounded="lg"
            width="full"
          >
            <Text
              color="#008184"
              fontWeight={700}
              fontSize={20}
              textAlign="center"
            >
              Transaction Summary
            </Text>
            <Box
              borderBottomWidth={1}
              borderStyle="dotted"
              width="full"
              borderColor="#00B899"
              my={1}
            ></Box>
            <HStack alignItems="center" justifyContent="space-between" mt={3}>
              <Text color="#008184">Purpose of Loan</Text>
              <Text>{purpose}</Text>
            </HStack>
            <HStack alignItems="center" justifyContent="space-between">
              <Text color="#008184">Next Repayment Date</Text>
              <Text>
                {moment(nextAt).add(1, 'months').format('Do MMM, YYYY')}
              </Text>
            </HStack>
            <HStack alignItems="center" justifyContent="space-between">
              <Text color="#008184">Interest Rate</Text>
              <Text>{interest}%</Text>
            </HStack>
            <Center backgroundColor="#DDD" rounded="md" my={2} py={1}>
              <Text color="#5E5E5E">Number of Payments: {count}</Text>
            </Center>
            <HStack space={2}>
              <VStack
                flex={1}
                rounded="md"
                backgroundColor="#C9FBE0"
                flexWrap="wrap"
                py={4}
                alignItems="center"
              >
                <Text color="#008184" width="full" textAlign="center">
                  Monthly
                </Text>
                <Text color="#008184">Payment</Text>
                <Text color="#008184" fontWeight={700}>
                  ₹{Number(monthly.toFixed(2)).toLocaleString()}
                </Text>
              </VStack>
              <Center
                flex={1}
                rounded="md"
                backgroundColor="#005E6A"
                flexWrap="wrap"
                py={4}
              >
                <Text color="#C9FBE0" width="full" textAlign="center">
                  Total Payback
                </Text>
                <Text color="#C9FBE0">Amount</Text>
                <Text color="#C9FBE0" fontWeight={700}>
                  ₹{Number(total.toFixed(2)).toLocaleString()}
                </Text>
              </Center>
            </HStack>
          </VStack>
          <Checkbox
            value="terms"
            size="sm"
            colorScheme="green"
            my={4}
            isChecked={agree}
            onChange={(isSelected) => setAgree(isSelected)}
          >
            <Text color="#5E5E5E" fontSize={10}>
              I agree to the{' '}
              <Text
                fontWeight={700}
                color="#008184"
                onPress={() => navigation.navigate('CompliancePolicy')}
              >
                Terms and Conditions
              </Text>{' '}
              &{' '}
              <Text
                fontWeight={700}
                color="#008184"
                onPress={() => navigation.navigate('CompliancePolicy')}
              >
                Policy
              </Text>
              .
            </Text>
          </Checkbox>
          <GradientButton
            title="Accept"
            gradientProps={{
              colors: agree ? ['#005E6A', '#00B899'] : ['#5E7571', '#5E7571'],
              style: {
                paddingVertical: 10,
                paddingHorizontal: 24,
                borderRadius: 50,
              },
            }}
            buttonProps={{
              onPress: onRequestLoan,
              disabled: loading,
              isLoading: loading,
            }}
          />
          <Button variant="ghost" rounded="full" px={6} py={2.5} mt={2}>
            <Text color="#008184">Decline</Text>
          </Button>
        </Center>
      </ScrollView>
    </View>
  );
};

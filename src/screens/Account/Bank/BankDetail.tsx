import React, { useState } from 'react';

import {
  Center,
  Checkbox,
  FormControl,
  Image,
  Input,
  ScrollView,
  Text,
  VStack,
  View,
} from 'native-base';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Images } from 'config/constants';
import { RootStackParamList } from 'navigation/types';

import { LAYOUT } from 'lib/theme';
import { verifyBank } from 'lib/api';
import { useSelector } from 'lib/redux/store';

import Header from 'components/Header';
import { GradientButton } from 'components/GradientButton';

type Props = NativeStackScreenProps<RootStackParamList, 'BankDetail'>;

export const BankDetailScreen: React.FC<Props> = ({ navigation }) => {
  const { user } = useSelector((state) => state.auth);
  const [agree, setAgree] = useState(false);
  const [loading, setLoading] = useState(false);
  const [accountNumber, setAccountNumber] = useState(user.accountNumber || '');
  const [confirmAccountNumber, setConfirmAccountNumber] = useState(
    user.accountNumber || ''
  );
  const [accountHolderName, setAccountHolderName] = useState(
    user.accountHolderName || ''
  );
  const [ifscCode, setIfscCode] = useState(user.ifscCode || '');

  const onBankDetailUpdate = async () => {
    if (loading || accountNumber !== confirmAccountNumber) return;
    setLoading(true);
    verifyBank({ accountNumber, accountHolderName, ifscCode })
      .then(() => {
        setLoading(false);
        navigation.navigate('LoanStatus');
      })
      .catch(() => {
        setLoading(false);
      });
  };

  return (
    <View>
      <Image
        source={Images.Background4}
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
        <Header title="Account Details" back style={{ px: 8 }} />
        <Center px={4}>
          <VStack
            backgroundColor="white"
            rounded="md"
            borderWidth={1}
            borderColor="#00B899"
            p={6}
            width="full"
            mt={16}
            space={2}
          >
            <FormControl>
              <FormControl.Label>
                <Text color="#008184">Account Holder Name</Text>
              </FormControl.Label>
              <Input
                type="text"
                placeholder="Enter your name"
                placeholderTextColor="#C2C2C2"
                onChangeText={(text) => setAccountHolderName(text)}
                value={accountHolderName}
              />
            </FormControl>
            <FormControl>
              <FormControl.Label>
                <Text color="#008184">Enter your Account Number</Text>
              </FormControl.Label>
              <Input
                type="text"
                placeholder="XXXX - XXXX - XXXX - XXXX"
                placeholderTextColor="#C2C2C2"
                onChangeText={(text) => setAccountNumber(text)}
                value={accountNumber}
              />
            </FormControl>
            <FormControl>
              <FormControl.Label>
                <Text color="#008184">Confirm your Account Number</Text>
              </FormControl.Label>
              <Input
                type="text"
                placeholder="XXXX - XXXX - XXXX - XXXX"
                placeholderTextColor="#C2C2C2"
                onChangeText={(text) => setConfirmAccountNumber(text)}
                value={confirmAccountNumber}
              />
            </FormControl>
            <FormControl>
              <FormControl.Label>
                <Text color="#008184">IFSC CODE</Text>
              </FormControl.Label>
              <Input
                type="text"
                placeholder="IFSC Code"
                placeholderTextColor="#C2C2C2"
                onChangeText={(text) => setIfscCode(text)}
                value={ifscCode}
              />
            </FormControl>
          </VStack>
          <Checkbox
            value="terms"
            size="sm"
            colorScheme="green"
            my={4}
            onChange={(isSelected) => setAgree(isSelected)}
            isChecked={agree}
          >
            <Text color="#5E5E5E" fontSize={10}>
              I agree to the{' '}
              <Text fontWeight={700} color="#008184">
                submit my details
              </Text>{' '}
              &{' '}
              <Text
                fontWeight={700}
                color="#008184"
                onPress={() => navigation.navigate('ESign')}
              >
                E-Nach Mandate
              </Text>
              .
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
              disabled: !agree,
              isLoading: loading,
              onPress: onBankDetailUpdate,
            }}
          />
        </Center>
      </ScrollView>
    </View>
  );
};

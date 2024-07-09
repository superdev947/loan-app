import React, { useState } from 'react';
import { HStack, Image, VStack, View, useToast } from 'native-base';
import { Text, Column, FormControl, Input, Center } from 'native-base';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import { LAYOUT } from 'lib/theme';
import { resetPassword } from 'lib/api';

// navigation
import { Images } from 'config/constants';
import { RootStackParamList } from 'navigation/types';
import { GradientButton } from 'components/GradientButton';

type Props = NativeStackScreenProps<RootStackParamList, 'SetPassword'>;

export const SetPasswordScreen: React.FC<Props> = ({ navigation, route }) => {
  const toast = useToast();

  const [loading, setLoading] = useState<boolean>(false);
  const [password, setPassword] = useState<string>('');
  const [confirmPassword, setConfirmPassword] = useState<string>('');

  const onPressSignup = async () => {
    if (password !== confirmPassword) {
      return;
    }
    const values = {
      userId: route.params.userId,
      password,
    };
    setLoading(true);
    resetPassword(values)
      .then(({ data }) => {
        toast.show({
          description: `You've signed up successfully`,
        });
        navigation.navigate('Signin');
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  };

  return (
    <View>
      <Image
        source={Images.AuthBackground}
        alt="Background"
        style={{
          position: 'absolute',
          width: LAYOUT.width,
          height: LAYOUT.height,
          flex: 1,
          objectFit: 'fill',
        }}
      />
      <Center width="full" height="full">
        <VStack px={8} width="full" py={12}>
          <HStack justifyContent="space-between">
            <HStack alignItems="flex-start" space={1}>
              <Ionicons
                name="chevron-back-circle"
                size={35}
                color="#004558"
                onPress={() => navigation.goBack()}
              />
              <Image
                source={Images.Logo}
                alt="Logo"
                width="29.81px"
                height="32.48px"
              />
            </HStack>
            <Text
              textAlign="right"
              fontSize={28}
              fontWeight={700}
              color="#008184"
            >
              Reset Pin Code
            </Text>
          </HStack>
          <Column
            space={4}
            mt={6}
            p={8}
            rounded="md"
            borderColor="#008184"
            borderWidth={1}
            pb={7}
          >
            <FormControl>
              <FormControl.Label>
                <Text color="#008184">Pin Code</Text>
              </FormControl.Label>
              <Input
                value={password}
                onChangeText={setPassword}
                type="password"
                placeholder="Enter 6-digit PIN Code"
                placeholderTextColor="#C2C2C2"
              />
            </FormControl>
            <FormControl>
              <FormControl.Label>
                <Text color="#008184">Confirm Pin Code</Text>
              </FormControl.Label>
              <Input
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                type="password"
                placeholder="Enter 6-digit PIN Code"
                placeholderTextColor="#C2C2C2"
              />
            </FormControl>
          </Column>
          <GradientButton
            title="Submit"
            gradientProps={{
              colors: ['#005E6A', '#00B899'],
              style: {
                paddingVertical: 10,
                paddingHorizontal: 24,
                borderRadius: 50,
                width: '100%',
                marginTop: 24,
              },
            }}
            buttonProps={{
              onPress: onPressSignup,
              isLoading: loading,
            }}
          />
        </VStack>
      </Center>
    </View>
  );
};

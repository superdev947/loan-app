import React, { useState } from 'react';
import { HStack, Image, ScrollView, VStack, View, useToast } from 'native-base';
import { Text, Column, FormControl, Input, Center } from 'native-base';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import { signup } from 'lib/api';
import { LAYOUT } from 'lib/theme';
import { dispatch } from 'lib/redux/store';
import { setAxiosToken } from 'lib/axios/http';
import { setToken, setUser } from 'lib/redux/reducers/authReducer';

// navigation
import { Images } from 'config/constants';
import { RootStackParamList } from 'navigation/types';
import { GradientButton } from 'components/GradientButton';

type Props = NativeStackScreenProps<RootStackParamList, 'Signup'>;

export const SignupScreen: React.FC<Props> = ({ navigation }) => {
  const toast = useToast();

  const [loading, setLoading] = useState<boolean>(false);
  const [email, onChangeEmail] = useState<string>('');
  const [first_name, onChangeFirstName] = useState<string>('');
  const [last_name, onChangeLastName] = useState<string>('');
  const [password, onChangePassword] = useState<string>('');
  const [username, onChangeUsername] = useState<string>('');

  const onPressSignup = async () => {
    const reg = new RegExp('^[0-9]{6}$');
    if (!reg.test(password)) {
      return alert('Invalid Pin Code!');
    }
    const values = {
      email,
      password,
      firstname: first_name,
      lastname: last_name,
      username,
    };
    setLoading(true);
    signup(values)
      .then(({ data }) => {
        toast.show({
          description: `You've signed up successfully`,
        });
        dispatch(setUser(data.data.user));
        dispatch(setToken(data.data.token));
        setAxiosToken();
        navigation.navigate('Otp');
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
      <ScrollView>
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
                Registeration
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
                  <Text color="#008184">Username</Text>
                </FormControl.Label>
                <Input
                  value={username}
                  onChangeText={onChangeUsername}
                  type="text"
                  placeholder="Enter your username"
                  placeholderTextColor="#C2C2C2"
                />
              </FormControl>
              <FormControl>
                <FormControl.Label>
                  <Text color="#008184">Email</Text>
                </FormControl.Label>
                <Input
                  value={email}
                  onChangeText={onChangeEmail}
                  type="text"
                  placeholder="example@mail.com"
                  placeholderTextColor="#C2C2C2"
                />
              </FormControl>
              <HStack space={2}>
                <FormControl flex={1}>
                  <FormControl.Label>
                    <Text color="#008184">First Name</Text>
                  </FormControl.Label>
                  <Input
                    value={first_name}
                    onChangeText={onChangeFirstName}
                    placeholder="John"
                    placeholderTextColor="#C2C2C2"
                  />
                </FormControl>
                <FormControl flex={1}>
                  <FormControl.Label>
                    <Text color="#008184">Last Name</Text>
                  </FormControl.Label>
                  <Input
                    value={last_name}
                    onChangeText={onChangeLastName}
                    placeholder="Doe"
                    placeholderTextColor="#C2C2C2"
                  />
                </FormControl>
              </HStack>
              <FormControl>
                <FormControl.Label>
                  <Text color="#008184">Pin Code</Text>
                </FormControl.Label>
                <Input
                  value={password}
                  onChangeText={onChangePassword}
                  type="password"
                  placeholder="Enter 6-digit PIN Code"
                  placeholderTextColor="#C2C2C2"
                />
                <FormControl.HelperText>
                  <Text fontSize={10} color="#5E5E5E">
                    This is <Text color="#1C2C31">6 digital code</Text> which
                    will you use for your Login
                  </Text>
                </FormControl.HelperText>
              </FormControl>
            </Column>
            <GradientButton
              title="Sign up"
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
      </ScrollView>
    </View>
  );
};

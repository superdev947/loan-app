import React, { useState } from 'react';
import { TouchableOpacity } from 'react-native';

import {
  Text,
  Column,
  FormControl,
  Input,
  Link,
  Row,
  Center,
  Checkbox,
  Spacer,
  View,
  Image,
  HStack,
  VStack,
  Pressable,
  Icon,
} from 'native-base';

import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { MaterialIcons } from '@expo/vector-icons';

import { Images } from 'config/constants';
import { signin } from 'lib/api';
import { LAYOUT } from 'lib/theme';
import { useDispatch, useSelector } from 'lib/redux/store';
import {
  setUser,
  setToken,
  setLoginEmail,
} from 'lib/redux/reducers/authReducer';

import { RootStackParamList } from 'navigation/types';
import { GradientButton } from 'components/GradientButton';

type Props = NativeStackScreenProps<RootStackParamList, 'Signin'>;

export const SigninScreen: React.FC<Props> = ({ navigation }) => {
  const dispatch = useDispatch();
  const { loginInfo } = useSelector((state) => state.auth);

  const [loading, setLoading] = useState<boolean>(false);
  const [show, setShow] = useState<boolean>(false);
  const [email, onChangeEmail] = useState<string>(loginInfo?.email);
  const [password, onChangePassword] = useState<string>(loginInfo?.password);
  const [rememberMe, setRememberMe] = useState<boolean>(!!loginInfo?.email);

  const onPressSigninButton = async () => {
    const values = {
      email,
      password,
      rememberMe,
    };
    setLoading(true);
    signin(values)
      .then(({ data }) => {
        dispatch(setUser(data.data.user));
        dispatch(setToken(data.data.token));
        // Set auth token
        if (rememberMe) {
          dispatch(setLoginEmail({ email, password }));
        }
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  };

  const onPressSignupLink = () => {
    navigation.navigate('Signup');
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
        <VStack px={8} width="full">
          <HStack justifyContent="space-between">
            <Image source={Images.Logo} alt="Logo" width="52px" height="56px" />
            <Text
              textAlign="right"
              fontSize={20}
              fontWeight={700}
              color="#008184"
            >{`Welcome to\nJubilee Hills Bank!`}</Text>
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
                <Text color="#008184">Email</Text>
              </FormControl.Label>
              <Input
                value={email}
                onChangeText={onChangeEmail}
                type="text"
                placeholder="Enter your Email Address"
                placeholderTextColor="#C2C2C2"
              />
            </FormControl>
            <FormControl>
              <FormControl.Label>
                <Text color="#008184">PIN Code</Text>
              </FormControl.Label>
              <Input
                value={password}
                onChangeText={onChangePassword}
                type={show ? 'text' : 'password'}
                InputRightElement={
                  <Pressable onPress={() => setShow(!show)}>
                    <Icon
                      as={
                        <MaterialIcons
                          name={show ? 'visibility' : 'visibility-off'}
                        />
                      }
                      size={5}
                      mr="2"
                      color="muted.400"
                    />
                  </Pressable>
                }
                placeholder="Enter your PIN Code"
                placeholderTextColor="#C2C2C2"
              />
            </FormControl>
            <Row space={3} width="100%">
              <Checkbox
                value=""
                isChecked={rememberMe}
                onChange={setRememberMe}
                size="sm"
                colorScheme="green"
              >
                <Text color="#5E5E5E">Remember me</Text>
              </Checkbox>
              <Spacer />
              <TouchableOpacity
                onPress={() => navigation.navigate('ForgotPassword')}
              >
                <Text underline color="#5E5E5E">
                  Forgot Password?
                </Text>
              </TouchableOpacity>
            </Row>
          </Column>
          <GradientButton
            title="Proceed"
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
              onPress: onPressSigninButton,
              isLoading: loading,
            }}
          />
          <Row mt="6" justifyContent="center">
            <Text color="#5E5E5E">I&apos;m a new user. </Text>
            <Link onPress={onPressSignupLink}>
              <Text color="#004558" underline>
                Sign Up
              </Text>
            </Link>
          </Row>
        </VStack>
      </Center>
    </View>
  );
};

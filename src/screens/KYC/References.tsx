import React, { useEffect, useState } from 'react';
import { Center, Text, VStack, Input, FormControl, Box } from 'native-base';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { RootStackParamList } from 'navigation/types';

import { updateProfile } from 'lib/api';
import { setUser } from 'lib/redux/reducers/authReducer';
import { useDispatch, useSelector } from 'lib/redux/store';

import { GradientButton } from 'components/GradientButton';

type AppProps = {
  setActiveStep: (step: number) => void;
};
type Props = NativeStackScreenProps<RootStackParamList, 'Verification'>;

export const References: React.FC<Props & AppProps> = ({
  navigation,
  route,
}) => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const [loading, setLoading] = useState(false);
  const [name1, setName1] = useState('');
  const [name2, setName2] = useState('');
  const [mobile1, setMobile1] = useState('');
  const [mobile2, setMobile2] = useState('');

  const onSubmit = () => {
    const references = [
      {
        name: name1,
        mobile: mobile1,
      },
      {
        name: name2,
        mobile: mobile2,
      },
    ];
    setLoading(true);
    updateProfile({
      references,
    })
      .then(({ data }) => {
        dispatch(setUser(data.data));
        setLoading(false);
        navigation.navigate('LoanEligibility', {
          loan: route.params.loan,
        });
      })
      .catch(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    if (user.references?.length) {
      setName1(user.references[0].name);
      setMobile1(user.references[0].mobile);
      setName2(user.references[1].name);
      setMobile2(user.references[1].mobile);
    }
  }, [user]);

  return (
    <VStack space={3} mt={3} px={8}>
      <Text textAlign="center" color="#5E5E5E" mb={5}>
        Add details of any references.
      </Text>
      <Center
        p={6}
        mb={5}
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
        <VStack width="100%">
          <Text fontSize={20} fontWeight="700" color="#005E6A">
            Reference 1
          </Text>
        </VStack>
        <FormControl>
          <FormControl.Label>
            <Text color="#008184">Name</Text>
          </FormControl.Label>
          <Input
            type="text"
            placeholder="Enter Name"
            placeholderTextColor="#C2C2C2"
            value={name1}
            onChangeText={setName1}
          />
        </FormControl>
        <FormControl>
          <FormControl.Label>
            <Text color="#008184">Mobile Number</Text>
          </FormControl.Label>
          <Input
            keyboardType="numeric"
            value={mobile1}
            onChangeText={setMobile1}
            InputLeftElement={
              <Box backgroundColor="#EBEBEB" ml={2} p={1} rounded="md">
                <Text mx={1} fontSize={13} color="#008184">
                  +91
                </Text>
              </Box>
            }
          />
        </FormControl>
      </Center>
      <Center
        p={6}
        mb={5}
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
        <VStack width="100%">
          <Text fontSize={20} fontWeight="700" color="#005E6A">
            Reference 2
          </Text>
        </VStack>
        <FormControl>
          <FormControl.Label>
            <Text color="#008184">Name</Text>
          </FormControl.Label>
          <Input
            type="text"
            placeholder="Enter Name"
            placeholderTextColor="#C2C2C2"
            value={name2}
            onChangeText={setName2}
          />
        </FormControl>
        <FormControl>
          <FormControl.Label>
            <Text color="#008184">Mobile Number</Text>
          </FormControl.Label>
          <Input
            keyboardType="numeric"
            value={mobile2}
            onChangeText={setMobile2}
            InputLeftElement={
              <Box backgroundColor="#EBEBEB" ml={2} p={1} rounded="md">
                <Text mx={1} fontSize={13} color="#008184">
                  +91
                </Text>
              </Box>
            }
          />
        </FormControl>
      </Center>
      <GradientButton
        title="Submit"
        gradientProps={{
          colors: ['#005E6A', '#00B899'],
          style: {
            marginBottom: 50,
            paddingVertical: 10,
            paddingHorizontal: 24,
            borderRadius: 50,
            width: '100%',
          },
        }}
        buttonProps={{
          isLoading: loading,
          onPress: onSubmit,
        }}
      />
    </VStack>
  );
};

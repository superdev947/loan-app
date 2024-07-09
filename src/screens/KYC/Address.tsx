import React, { useEffect, useState } from 'react';

import { FormControl, Input, Text, VStack } from 'native-base';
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

export const Address: React.FC<Props & AppProps> = ({ setActiveStep }) => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const [loading, setLoading] = useState(false);
  const [landmark, setLandmark] = useState('');
  const [locality, setLocality] = useState('');
  const [pincode, setPincode] = useState('');
  const [postOffice, setPostOffice] = useState('');

  const onConfirm = async () => {
    setLoading(true);
    updateProfile({
      landmark,
      locality,
      pincode,
      postOffice,
    })
      .then(({ data }) => {
        dispatch(setUser(data.data));
        setLoading(false);
        setActiveStep(5);
      })
      .catch(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    setLandmark(user.landmark || '');
    setLocality(user.locality || '');
    setPincode(user.pincode || '');
    setPostOffice(user.postOffice || '');
  }, [user]);

  return (
    <VStack p={8} space={4}>
      <VStack
        backgroundColor="white"
        rounded="md"
        borderWidth={1}
        borderColor="#00B899"
        p={6}
        width="full"
        space={2}
      >
        <Text color="#005E6A" fontWeight="700" fontSize={24}>
          Address
        </Text>
        <FormControl>
          <FormControl.Label>
            <Text color="#008184">Landmark</Text>
          </FormControl.Label>
          <Input
            type="text"
            placeholder="Enter closest Landmark"
            placeholderTextColor="#C2C2C2"
            value={landmark}
            onChangeText={(text) => setLandmark(text)}
          />
        </FormControl>
        <FormControl>
          <FormControl.Label>
            <Text color="#008184">Locality</Text>
          </FormControl.Label>
          <Input
            type="text"
            placeholder="Enter your Locality"
            placeholderTextColor="#C2C2C2"
            value={locality}
            onChangeText={(text) => setLocality(text)}
          />
        </FormControl>
        <FormControl>
          <FormControl.Label>
            <Text color="#008184">Pin Code</Text>
          </FormControl.Label>
          <Input
            type="text"
            placeholder="123456"
            placeholderTextColor="#C2C2C2"
            value={pincode}
            onChangeText={(text) => setPincode(text)}
          />
        </FormControl>
        <FormControl>
          <FormControl.Label>
            <Text color="#008184">Post Office</Text>
          </FormControl.Label>
          <Input
            type="text"
            placeholder="Enter Post Office Name"
            placeholderTextColor="#C2C2C2"
            value={postOffice}
            onChangeText={(text) => setPostOffice(text)}
          />
        </FormControl>
      </VStack>
      <GradientButton
        title="Confirm"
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
          isLoading: loading,
          onPress: onConfirm,
        }}
      />
    </VStack>
  );
};

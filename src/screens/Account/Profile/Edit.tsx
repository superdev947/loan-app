import React, { useState } from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import {
  Box,
  Button,
  Center,
  FormControl,
  Image,
  Input,
  Modal,
  ScrollView,
  Text,
  VStack,
  View,
} from 'native-base';
import { TouchableOpacity } from 'react-native';
import {
  CameraType,
  MediaTypeOptions,
  launchCameraAsync,
  launchImageLibraryAsync,
} from 'expo-image-picker';

import { FontAwesome5, EvilIcons } from '@expo/vector-icons';

import { FormDataType } from 'types';
import { Images } from 'config/constants';
import { RootStackParamList } from 'navigation/types';
import { LAYOUT } from 'lib/theme';
import { updateProfile } from 'lib/api';
import { dispatch, useSelector } from 'lib/redux/store';
import { setUser } from 'lib/redux/reducers/authReducer';
import Header from 'components/Header';
import { GradientButton } from 'components/GradientButton';

type Props = NativeStackScreenProps<RootStackParamList, 'ProfileEdit'>;

export const ProfileEditScreen: React.FC<Props> = ({ navigation }) => {
  const { user } = useSelector((state) => state.auth);
  const [email, setEmail] = useState(user.email || '');
  const [photo, setPhoto] = useState(user.photo || '');
  const [address, setAddress] = useState(user.house || '');
  const [ifscCode, setIfscCode] = useState(user.ifscCode || '');
  const [accountNumber, setAccountNumber] = useState(user.accountNumber || '');
  const [accountHolderName, setAccountHolderName] = useState(
    user.accountHolderName || ''
  );
  const [mobileNumber, setMobileNumber] = useState(
    user.mobilenumber?.slice(2) || ''
  );

  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);

  const onSelectImagePicker = async (value: string): Promise<void> => {
    setModalVisible(false);
    if (value === 'camera') {
      const result = await launchCameraAsync({
        cameraType: CameraType.back,
        mediaTypes: MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 1,
      });
      const uri = (result.assets && result.assets[0].uri) || '';
      setPhoto(uri);
    } else {
      const result = await launchImageLibraryAsync({
        mediaTypes: MediaTypeOptions.Images,
        allowsEditing: true,
        allowsMultipleSelection: false,
        aspect: [1, 1],
        quality: 1,
      });
      if (!result.canceled && result.assets.length) {
        setPhoto(result.assets[0].uri);
      }
    }
  };

  const onSave = async (): Promise<void> => {
    setLoading(true);
    const formData: FormDataType = new FormData();
    if (user.photo !== photo) {
      const photoUriParts = photo.split('.');
      const photoFileType = photoUriParts[photoUriParts.length - 1];
      formData.append('photo', {
        uri: photo,
        name: photoFileType,
        type: `image/${photoFileType}`,
      });
    }
    formData.append('accountNumber', accountNumber);
    formData.append('accountHolderName', accountHolderName);
    formData.append('ifscCode', ifscCode);
    formData.append('mobilenumber', `91${mobileNumber}`);
    formData.append('email', email);
    formData.append('house', address);
    updateProfile(formData)
      .then(({ data }) => {
        dispatch(setUser(data.data));
        navigation.goBack();
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  };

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
        <Header
          title=""
          rightIcon={
            <Center>
              <GradientButton
                title="Save Details"
                gradientProps={{
                  colors: ['#005E6A', '#00B899'],
                  style: {
                    borderRadius: 50,
                    width: '100%',
                  },
                }}
                buttonProps={{
                  isLoading: loading,
                  onPress: onSave,
                  style: {
                    paddingTop: 5,
                    paddingBottom: 5,
                    paddingLeft: 20,
                    paddingRight: 20,
                  },
                }}
              />
            </Center>
          }
          style={{ px: 8 }}
          back
        />
        <VStack my={4} px={8} space={2}>
          <Center>
            <Box
              style={{
                position: 'relative',
                width: 150,
                height: 150,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {photo ? (
                <Image
                  source={{ uri: photo }}
                  alt="photo"
                  style={{
                    width: 150,
                    height: 150,
                    borderRadius: 20,
                  }}
                />
              ) : (
                <EvilIcons name="user" size={150} color="black" />
              )}
              <TouchableOpacity
                style={{
                  position: 'absolute',
                  bottom: -5,
                  right: -5,
                }}
                onPress={() => setModalVisible(true)}
              >
                <Box
                  style={{
                    width: 35,
                    height: 35,
                    borderWidth: 1,
                    borderRadius: 10,
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderColor: '#35D4AA',
                    backgroundColor: '#fff',
                  }}
                >
                  <FontAwesome5 name="pen-alt" size={18} color="#008184" />
                </Box>
              </TouchableOpacity>
            </Box>
          </Center>
          <FormControl>
            <VStack
              backgroundColor="white"
              rounded="md"
              borderWidth={1}
              borderColor="#00B899"
              p={6}
              width="full"
              mt={2}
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
                  value={accountHolderName}
                  onChangeText={(text) => setAccountHolderName(text)}
                />
              </FormControl>
              <FormControl>
                <FormControl.Label>
                  <Text color="#008184">Account Number</Text>
                </FormControl.Label>
                <Input
                  type="text"
                  placeholder="XXXX - XXXX - XXXX - XXXX"
                  placeholderTextColor="#C2C2C2"
                  value={accountNumber}
                  onChangeText={(text) => setAccountNumber(text)}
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
              <FormControl>
                <FormControl.Label>
                  <Text color="#008184">10-digit Mobile Number</Text>
                </FormControl.Label>
                <Input
                  value={mobileNumber}
                  onChangeText={(text) => setMobileNumber(text)}
                  InputLeftElement={
                    <Box backgroundColor="#EBEBEB" ml={2} p={1} rounded="md">
                      <Text mx={1} fontSize={13} color="#008184">
                        +91
                      </Text>
                    </Box>
                  }
                />
              </FormControl>
              <FormControl>
                <FormControl.Label>
                  <Text color="#008184">Email</Text>
                </FormControl.Label>
                <Input
                  type="text"
                  placeholder="Enter your email"
                  placeholderTextColor="#C2C2C2"
                  value={email}
                  onChangeText={(text) => setEmail(text)}
                />
              </FormControl>
              <FormControl>
                <FormControl.Label>
                  <Text color="#008184">Address</Text>
                </FormControl.Label>
                <Input
                  type="text"
                  placeholder="Enter your address"
                  placeholderTextColor="#C2C2C2"
                  value={address}
                  onChangeText={(text) => setAddress(text)}
                />
              </FormControl>
            </VStack>
          </FormControl>
        </VStack>
      </ScrollView>

      <Modal
        isOpen={modalVisible}
        onClose={() => setModalVisible(false)}
        size="md"
      >
        <Modal.Content maxH="212" mt="auto" mb="0">
          <Modal.Body>
            <VStack space={2}>
              <Button
                width="full"
                variant="ghost"
                onPress={() => onSelectImagePicker('camera')}
              >
                <Text color="#008184">Camera</Text>
              </Button>
              <Button
                width="full"
                variant="ghost"
                onPress={() => onSelectImagePicker('library')}
              >
                <Text color="#008184">Choose from a photo</Text>
              </Button>
            </VStack>
          </Modal.Body>
          <Modal.Footer p={0}>
            <Button
              variant="ghost"
              colorScheme="blueGray"
              width="full"
              onPress={() => setModalVisible(false)}
            >
              Cancel
            </Button>
          </Modal.Footer>
        </Modal.Content>
      </Modal>
    </View>
  );
};

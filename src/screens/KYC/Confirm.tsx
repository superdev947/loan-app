import moment from 'moment';
import React, { useEffect, useState } from 'react';

import { TouchableOpacity } from 'react-native';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Camera } from 'expo-camera';
import { CameraType } from 'expo-image-picker';
import { detectFacesAsync } from 'expo-face-detector';
import { Entypo, Feather, FontAwesome5, EvilIcons } from '@expo/vector-icons';

import {
  Box,
  Button,
  Center,
  FormControl,
  HStack,
  IconButton,
  Image,
  Input,
  ScrollView,
  Select,
  Text,
  VStack,
  useToast,
} from 'native-base';

import { FormDataType } from 'types';
import { RootStackParamList } from 'navigation/types';

import { LAYOUT } from 'lib/theme';
import { setUser } from 'lib/redux/reducers/authReducer';
import { useDispatch, useSelector } from 'lib/redux/store';
import { updateProfile, verifyFaceMatch } from 'lib/api';

import { GradientButton } from 'components/GradientButton';

type AppProps = {
  setActiveStep: (step: number) => void;
};
type Props = NativeStackScreenProps<RootStackParamList, 'Verification'>;

export const Confirm: React.FC<Props & AppProps> = ({ setActiveStep }) => {
  const toast = useToast();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const [camera, setCamera] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [uploadLoading, setUploadLoading] = useState(false);
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
  const [photo, setPhoto] = useState('');
  const [livePhoto, setLivePhoto] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [dob, setDob] = useState(new Date());
  const [gender, setGender] = useState('M');
  const [type, setType] = useState('info');
  const [live, setLive] = useState(false);

  useEffect(() => {
    setPhoto(user.selfiePhoto || '');
    setFirstName(user.firstname || '');
    setLastName(user.lastname || '');
    setDob(new Date(user.dob) || new Date());
    setGender(user.gender || 'M');
  }, [user]);

  const onPressCapture = async () => {
    if (!camera) {
      return alert('Cannot detect camera');
    }
    const result = await camera.takePictureAsync();

    const { faces } = await detectFacesAsync(result.uri);
    if (!faces.length) {
      return alert('Cannot detect face');
    }

    setLivePhoto(result.uri);
  };

  const onPressNext = () => {
    // if (!live) {
    //   toast.show({
    //     variant: 'subtle',
    //     description:
    //       'Please provide a live photo so that we can verify that the person applying for the loan is indeed the same individual.',
    //   });
    //   setType('takePhoto');
    //   return;
    // }
    setLoading(true);
    updateProfile({
      firstName,
      lastName,
      dob: dob.toString(),
      gender,
    })
      .then(({ data }) => {
        dispatch(setUser(data.data));
        setActiveStep(4);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  };

  const showDatePicker = () => {
    setDatePickerVisibility(true);
  };

  const hideDatePicker = () => {
    setDatePickerVisibility(false);
  };

  const handleConfirm = (date: Date) => {
    setDob(date);
    hideDatePicker();
  };

  const onPressUpload = async () => {
    setUploadLoading(true);
    const photoUriParts = livePhoto.split('.');
    const photoFileType = photoUriParts[photoUriParts.length - 1];
    const file = {
      uri: livePhoto,
      name: `back.${photoFileType}`,
      type: `image/${photoFileType}`,
    };

    const formData: FormDataType = new FormData();

    formData.append('livePhoto', file);
    formData.append('userId', user._id);

    verifyFaceMatch(formData)
      .then(() => {
        toast.show({
          variant: 'subtle',
          description: 'Success',
        });
        setType('info');
        setLive(true);
        setUploadLoading(false);
      })
      .catch((error) => {
        setUploadLoading(false);
        setLivePhoto('');
      });
  };

  return (
    <VStack justifyContent="space-between" flex={1}>
      {type === 'info' && (
        <ScrollView p={4}>
          <VStack
            mb={4}
            p={4}
            space={4}
            rounded="lg"
            borderColor="#008184"
            borderWidth={1}
            backgroundColor="white"
          >
            <Center>
              <Text color="#008184" fontSize={16}>
                Profile Picture
              </Text>
              <Center
                mt={3}
                p={2}
                borderWidth={1}
                rounded="xl"
                borderColor="#5E5E5E"
                borderStyle="dashed"
              >
                <Box style={{ position: 'relative', width: 150, height: 150 }}>
                  {photo ? (
                    <Image
                      source={{ uri: photo }}
                      alt="photo"
                      style={{
                        width: 150,
                        height: 150,
                        borderRadius: 15,
                      }}
                    />
                  ) : (
                    <EvilIcons name="user" size={150} color="black" />
                  )}
                  <TouchableOpacity
                    style={{
                      position: 'absolute',
                      top: 10,
                      right: 10,
                    }}
                    onPress={() => setType('takePhoto')}
                  >
                    <FontAwesome5 name="camera" size={24} color="black" />
                  </TouchableOpacity>
                </Box>
              </Center>
            </Center>
            <FormControl>
              <FormControl.Label>
                <Text color="#008184">First Name</Text>
              </FormControl.Label>
              <Input
                type="text"
                placeholder="John"
                placeholderTextColor="#C2C2C2"
                value={firstName}
                onChangeText={(text) => setFirstName(text)}
                isReadOnly
              />
            </FormControl>
            <FormControl>
              <FormControl.Label>
                <Text color="#008184">Last Name</Text>
              </FormControl.Label>
              <Input
                type="text"
                placeholder="Doe"
                placeholderTextColor="#C2C2C2"
                value={lastName}
                onChangeText={(text) => setLastName(text)}
                isReadOnly
              />
            </FormControl>
            <FormControl>
              <FormControl.Label>
                <Text color="#008184">Date of Birth</Text>
              </FormControl.Label>
              <Input
                type="text"
                placeholder="MM - DD - YYYY"
                placeholderTextColor="#C2C2C2"
                rightElement={
                  <IconButton
                    onPress={showDatePicker}
                    size="sm"
                    mr={2}
                    background="#EBEBEB"
                    variant="solid"
                    _icon={{
                      as: Feather,
                      name: 'calendar',
                      color: '#008184',
                    }}
                  />
                }
                value={moment(dob).format('MM-DD-YYYY')}
              />
              <DateTimePickerModal
                date={new Date(dob)}
                isVisible={isDatePickerVisible}
                mode="date"
                onConfirm={handleConfirm}
                onCancel={hideDatePicker}
              />
            </FormControl>
            <FormControl>
              <FormControl.Label>
                <Text color="#008184">Gender</Text>
              </FormControl.Label>
              <Select
                onValueChange={(text) => setGender(text)}
                selectedValue={gender}
                minWidth="200"
                placeholder="Male"
                placeholderTextColor="#C2C2C2"
                mt={1}
                dropdownIcon={
                  <Entypo
                    name="chevron-down"
                    color="#008184"
                    style={{
                      backgroundColor: '#EBEBEB',
                      padding: 10,
                      borderRadius: 5,
                      marginRight: 7,
                    }}
                  />
                }
              >
                <Select.Item label="Male" value="M" />
                <Select.Item label="Female" value="F" />
                <Select.Item label="Other" value="O" />
              </Select>
            </FormControl>
          </VStack>
          <GradientButton
            title="Confirm"
            gradientProps={{
              colors: ['#005E6A', '#00B899'],
              style: {
                paddingVertical: 10,
                paddingHorizontal: 24,
                borderRadius: 50,
                width: '100%',
              },
            }}
            buttonProps={{
              isLoading: loading,
              onPress: onPressNext,
            }}
          />
        </ScrollView>
      )}
      {type === 'takePhoto' && !livePhoto && (
        <ScrollView p={4}>
          <Center
            style={{
              borderColor: '#005E6A',
              borderWidth: 1.5,
              borderRadius: 15,
              overflow: 'hidden',
            }}
          >
            <Camera
              style={{
                width: '100%',
                height: LAYOUT.height * 0.6,
              }}
              type={CameraType.front}
              ref={(ref) => setCamera(ref)}
            />
          </Center>
          <GradientButton
            title="Capture Photo"
            gradientProps={{
              colors: ['#005E6A', '#00B899'],
              style: {
                marginTop: 20,
                paddingVertical: 10,
                paddingHorizontal: 24,
                borderRadius: 50,
                width: '100%',
              },
            }}
            buttonProps={{
              onPress: onPressCapture,
            }}
          />
        </ScrollView>
      )}
      {type === 'takePhoto' && livePhoto && (
        <ScrollView p={4}>
          <VStack flex={1} space={2}>
            <Center
              style={{
                borderRadius: 20,
                borderColor: '#005E6A',
                borderWidth: 1.5,
                padding: 20,
              }}
            >
              <Center
                style={{
                  borderStyle: 'dashed',
                  borderRadius: 20,
                  borderColor: '#5E5E5E',
                  borderWidth: 1.5,
                }}
              >
                <Image
                  source={{ uri: livePhoto }}
                  alt="Selfie"
                  style={{
                    borderRadius: 20,
                    width: LAYOUT.width * 0.9 - 20,
                    height: LAYOUT.width * 0.9 - 20,
                  }}
                />
              </Center>
            </Center>
            <HStack space={4} justifyContent="center" mt={5}>
              <Button
                style={{
                  borderRadius: 50,
                  width: '100%',
                  flex: 1,
                  backgroundColor: 'white',
                  borderColor: '#004558',
                  borderWidth: 1.5,
                  borderStyle: 'dashed',
                }}
                onPress={() => setLivePhoto('')}
              >
                <Text style={{ color: '#004558' }}>Retake</Text>
              </Button>
              <GradientButton
                title="Upload"
                gradientProps={{
                  colors: ['#005E6A', '#00B899'],
                  style: {
                    flex: 1,
                    paddingVertical: 10,
                    paddingHorizontal: 24,
                    borderRadius: 50,
                    width: '100%',
                  },
                }}
                buttonProps={{
                  onPress: onPressUpload,
                  isLoading: uploadLoading,
                }}
              />
            </HStack>
          </VStack>
        </ScrollView>
      )}
    </VStack>
  );
};

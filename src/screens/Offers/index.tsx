import React from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  Image,
  ScrollView,
  VStack,
  View,
  Text,
  HStack,
  Box,
} from 'native-base';
import { Ionicons } from '@expo/vector-icons';

import { LAYOUT } from 'lib/theme';
import { Images } from 'config/constants';
import { RootStackParamList } from 'navigation/types';

import Header from 'components/Header';

type Props = NativeStackScreenProps<RootStackParamList, 'Offers'>;

export const OffersScreen: React.FC<Props> = () => {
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
      <ScrollView>
        <Header title="Offers" style={{ px: 8 }} />
        <VStack my={4} px={8} space={2} marginBottom={125}>
          {new Array(5).fill('').map((item, key) => (
            <VStack
              key={key}
              p={4}
              rounded="lg"
              borderWidth={1}
              borderColor="#008184"
              backgroundColor="white"
              space={2}
            >
              <HStack justifyContent="space-between" alignItems="center">
                <Text fontSize={20} color="#008184" fontWeight={700}>
                  {'Avail upto 50%\noff on loan\nprocessing fee!'}
                </Text>
                <Box
                  style={{
                    paddingVertical: 5,
                    paddingHorizontal: 10,
                    borderRadius: 10,
                    backgroundColor: '#C9FBE0',
                    borderColor: '#005E6A',
                    borderWidth: 2,
                    borderStyle: 'dashed',
                  }}
                >
                  <VStack space={1} alignItems="center">
                    <Text fontSize={18} color="#005E6A" textAlign="center">
                      Use Code
                    </Text>
                    <Text
                      fontSize={18}
                      fontWeight={700}
                      color="#005E6A"
                      textAlign="center"
                    >
                      EASY50
                    </Text>
                    <Ionicons
                      name="chevron-forward-circle"
                      size={28}
                      color="#004558"
                    />
                  </VStack>
                </Box>
              </HStack>
              <Text color="#005E6A" fontSize={12} textAlign="center">
                Valid Till 30th November 2023, T&C Apply.
              </Text>
            </VStack>
          ))}
        </VStack>
      </ScrollView>
    </View>
  );
};

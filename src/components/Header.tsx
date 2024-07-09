import React, { Fragment } from 'react';

import { HStack, Image, Text } from 'native-base';
import { InterfaceHStackProps } from 'native-base/lib/typescript/components/primitives/Stack/HStack';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { Images } from 'config/constants';

interface Props {
  title: string;
  rightIcon?: React.ReactNode;
  leftIcon?: React.ReactNode;
  style?: InterfaceHStackProps;
  back?: boolean;
}

export default function Header({
  title,
  leftIcon,
  rightIcon,
  style,
  back,
}: Props) {
  const navigation = useNavigation();

  return (
    <HStack
      pt={12}
      justifyContent="space-between"
      alignItems="center"
      {...style}
    >
      <HStack alignItems="flex-start" space={1}>
        {back && (
          <Ionicons
            name="chevron-back-circle"
            size={35}
            color="#004558"
            onPress={() => navigation.goBack()}
          />
        )}
        {leftIcon ? (
          <Fragment>{leftIcon}</Fragment>
        ) : (
          <Image source={Images.Logo} alt="Logo" width="32px" height="35px" />
        )}
      </HStack>
      {rightIcon ? (
        <Fragment>{rightIcon}</Fragment>
      ) : (
        <Text fontSize={28} color="#005E6A" fontWeight={700}>
          {title}
        </Text>
      )}
    </HStack>
  );
}

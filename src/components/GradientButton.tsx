import React from 'react';
import { LinearGradient, LinearGradientProps } from 'expo-linear-gradient';
import { Button, Text } from 'native-base';
import { InterfaceButtonProps } from 'native-base/lib/typescript/components/primitives/Button/types';

interface Props {
  title: string;
  buttonProps?: InterfaceButtonProps;
  gradientProps: LinearGradientProps;
}

export const GradientButton = ({
  title,
  gradientProps,
  buttonProps,
}: Props) => {
  return (
    <LinearGradient
      start={[0, 0]}
      end={[1, 1]}
      locations={[0.1, 0.9]}
      {...gradientProps}
    >
      <Button
        variant="ghost"
        p={0}
        _spinner={{ color: 'white' }}
        {...buttonProps}
      >
        <Text color="white" textAlign="center" fontSize={13}>
          {title}
        </Text>
      </Button>
    </LinearGradient>
  );
};

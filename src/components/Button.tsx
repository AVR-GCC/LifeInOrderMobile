import React from 'react';
import { StyleSheet, Text, Pressable } from 'react-native';
import { COLORS } from '../constants/theme';

interface ButtonProps {
  label: string,
  onPress: () => void
}

const Button: React.FC<ButtonProps> = React.memo(function Button({
  label, onPress
}) {
    return (
      <Pressable
        style={styles.button}
        onPress={onPress}
      >
        <Text style={styles.label}>{label}</Text>
      </Pressable>
    );
});

const styles = StyleSheet.create({
  button: {
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'column',
    backgroundColor: COLORS.colorOne,
    width: '85%',
    borderWidth: 1,
    borderColor: COLORS.colorTwo,
    borderRadius: 10,
    padding: 5,
    alignSelf: 'center',
    overflow: 'visible',
  },
  label: {
    fontSize: 16,
    color: COLORS.text,
    margin: 5,
  }
});

export default Button;

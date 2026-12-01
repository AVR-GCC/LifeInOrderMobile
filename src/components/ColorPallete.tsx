import React, { useEffect, useRef, useState, type ComponentRef } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import type { UpdateOption, Option } from '../types';
import { COLORS } from '../constants/theme';

// Predefined color options
export const colorOptions = [
  "#0e65e9", // Blue
  "#08a1f2", // Cyan
  "#10b981", // Green
  "#4ade80", // Light Green
  "#a3e635", // Lime
  "#eeee00", // Yellow
  "#b59e0b", // Brown
  "#442c12", // Brown
  "#f97316", // Orange
  "#ef4444", // Red
  "#d946ef", // Fuchsia
  "#8b5cf6", // Purple
];

interface ColorPickerProps {
  habitIndex: number;
  value: Option;
  valueIndex: number;
  updateOption: UpdateOption;
}

const ColorPallet: React.FC<ColorPalletProps> = React.memo(function ColorPallet({
  habitIndex,
  value,
  valueIndex,
  updateOption,
}) {
  return (
      <View style={styles.colorPalleteContainer}>
        <View style={styles.colorPallete}>
          {colorOptions.map((color) => (
            <TouchableOpacity
              key={color}
              onPress={() => updateOption(habitIndex, valueIndex, { color })}
            >
              <View
                style={[
                  styles.optionColorCircle,
                  {
                    backgroundColor: color,
                    borderColor: color === value.color ? COLORS.text : 'transparent',
                    borderWidth: color === value.color ? 2 : 0,
                  },
                ]}
              />
            </TouchableOpacity>
          ))}
        </View>
      </View>
    );
});

const styles = StyleSheet.create({
  optionColorCircle: {
    borderRadius: '50%',
    height: 26,
    width: 26,
    margin: 5,
  },
  colorPalleteContainer: {
    position: 'absolute',
    top: 60,
    right: 0,
    zIndex: 10,
  },
  colorPallete: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    backgroundColor: COLORS.colorTwo,
    borderRadius: 8,
    justifyContent: 'center',
    padding: 6,
    width: 170,
  },
});

export default ColorPallet;

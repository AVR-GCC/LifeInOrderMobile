import { AntDesign, Ionicons } from '@expo/vector-icons';
import React, { useEffect, useRef, useState, type ComponentRef } from 'react';
import { TextInput, StyleSheet, Text, TouchableOpacity, View, Modal, Pressable, useWindowDimensions } from 'react-native';
import type { DeleteOption, HabitWithValues, SwitchOptions, UpdateOption, Option } from '../types';
import VerticalChevrons from './VerticalChevrons';
import { COLORS } from '../constants/theme';
import ColorPallet from './ColorPallete';
import { COLOR_PALLETE_HEIGHT, COLOR_PALLETE_WIDTH } from '../constants/mainScreen';

interface OptionCardProps {
  habit: HabitWithValues;
  habitIndex: number;
  value: Option | null;
  valueIndex: number;
  switchOptions: SwitchOptions;
  deleteOption: DeleteOption;
  updateOption: UpdateOption;
  openPallete: () => void;
  palleteOpen: boolean;
  createOption: () => void;
  onInputFocused: (targetY: number) => void;
  setFocusLastCardRef: (func: () => void) => void;
}

const OptionCard: React.FC<OptionCardProps> = React.memo(function OptionCard({
  habit,
  habitIndex,
  value,
  valueIndex,
  switchOptions,
  deleteOption,
  updateOption,
  openPallete,
  palleteOpen,
  createOption,
  onInputFocused,
  setFocusLastCardRef
}) {
  const { height: screenHeight, width: screenWidth } = useWindowDimensions();
  const [inputFocused, setInputFocused] = useState(false);
  const [swatchLocation, setSwatchLocation] = useState({ top: 0, right: 0 });
  const inputRef = useRef<ComponentRef<typeof TextInput>>(null);
  const swatchRef = useRef<ComponentRef<typeof TouchableOpacity>>(null);

  useEffect(() => {
    if (swatchRef) {
      swatchRef.current?.measure((_x, _y, width, height, pageX, pageY) => {
        const isBottom = pageY + COLOR_PALLETE_HEIGHT > screenHeight;
        const topOffset = 12 + (isBottom ? COLOR_PALLETE_HEIGHT - height : height);
        const top = pageY - topOffset;
        const right = screenWidth - pageX + width / 2;
        setSwatchLocation({ top, right });
      })
    }
  }, [swatchRef, screenHeight, screenWidth]);

  useEffect(() => {
    setFocusLastCardRef(() => inputRef.current?.focus());
  }, [setFocusLastCardRef]);

  if (value === null) {
    return (
      <TouchableOpacity
        style={[styles.optionCard, styles.newOption]}
        onPress={createOption}
      >
        <AntDesign name="plus" size={18} color={COLORS.text} />
        <Text style={styles.newOptionText}>Create Option</Text>
      </TouchableOpacity>
    );
  }

  const onFocus = () => {
    setInputFocused(true);
    if (inputRef.current) {
      inputRef.current.measure((_x, _y, _w, height, _px, pageY) => {
        onInputFocused(pageY + height);
      });
    }
  };

  return (
    <View style={[styles.optionCard, { paddingBottom: 0 }, palleteOpen && { zIndex: 10, overflow: 'visible' }]}>
      <View style={styles.optionCardMain}>
        <View style={styles.leftSide}>
          <TextInput
            style={[styles.input, inputFocused && styles.inputFocused]}
            ref={inputRef}
            onFocus={onFocus}
            onBlur={() => setInputFocused(false)}
            value={value.label}
            onChangeText={label => {
              updateOption(habitIndex, valueIndex, { label });
            }}
          />
        </View>
        <View style={styles.rightSide}>
          <View style={styles.chevronSection}>
            <VerticalChevrons
              onPress={(isDown) => switchOptions(isDown, habitIndex, valueIndex)}
              upDisabled={valueIndex === 0}
              downDisabled={valueIndex === habit.values.length - 1}
            />
          </View>
          <TouchableOpacity
            style={styles.buttonHolder}
            onPress={openPallete}
          >
            <View
              ref={swatchRef}
              style={[
                styles.optionColorCircle,
                {
                  backgroundColor: value.color,
                  borderColor: palleteOpen ? COLORS.text : 'transparent',
                  borderWidth: palleteOpen ? 2 : 0,
                },
              ]}
            />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.buttonHolder}
            onPress={() => deleteOption(habitIndex, valueIndex)}
          >
            <Ionicons name="trash" size={20} color="#ef4444" style={styles.delete} />
          </TouchableOpacity>
        </View>
      </View>
      <Modal
        visible={palleteOpen}
        animationType="fade"
        transparent
      >
        <Pressable style={styles.backdrop} onPress={openPallete} />
        <View
          style={{
            position: 'absolute',
            width: COLOR_PALLETE_WIDTH,
            height: COLOR_PALLETE_HEIGHT,
            top: swatchLocation.top,
            right: swatchLocation.right
          }}
        >
          <ColorPallet
            value={value.color}
            submit={color => {
              updateOption(habitIndex, valueIndex, { color });
              openPallete();
            }}
          />
        </View>
      </Modal>
    </View>
  );
});

const styles = StyleSheet.create({
  backdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.1)',
  },
  optionCard: {
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'column',
    backgroundColor: COLORS.colorOne,
    width: '85%',
    borderWidth: 1,
    borderColor: COLORS.colorTwo,
    borderRadius: 10,
    padding: 10,
    paddingTop: 0,
    marginVertical: 5,
    alignSelf: 'center',
    overflow: 'visible',
  },
  optionCardMain: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    height: 80,
  },
  leftSide: {
    flex: 1,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  rightSide: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    gap: 6,
  },
  chevronSection: {
  },
  buttonHolder: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  optionColorCircle: {
    borderRadius: '50%',
    height: 26,
    width: 26,
    margin: 5,
  },
  delete: {
  },
  input: {
    flex: 4,
    height: 40,
    fontWeight: '400',
    backgroundColor: 'transparent',
    color: COLORS.text,
    borderWidth: 1,
    borderColor: 'transparent',
    padding: 10,
    marginRight: 10,
    borderRadius: 10,
  },
  inputFocused: {
    backgroundColor: COLORS.colorOne,
    color: COLORS.text,
    borderColor: 'black',
    borderWidth: 1,
  },
  newOption: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    padding: 15,
    paddingTop: 15,
    marginTop: 10,
    backgroundColor: 'transparent',
    borderColor: COLORS.colorTwo,
    borderWidth: 1.5,
    borderStyle: 'dashed',
  },
  newOptionText: {
    fontSize: 16,
    color: COLORS.text,
    margin: 5,
    marginBottom: 7
  }
});

export default OptionCard;

import { COLORS } from '../constants/theme';
import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import ColorPicker, {
  Panel1,
  Preview,
  HueSlider,
  type ColorFormatsObject,
} from 'reanimated-color-picker';
import { scheduleOnRN } from 'react-native-worklets';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { COLOR_PALLETE_HEIGHT, COLOR_PALLETE_WIDTH } from '../constants/mainScreen';
import Button from './Button';


interface ColorPalletProps {
  submit: (color: string) => void,
  value: string;
}

const ColorPallet: React.FC<ColorPalletProps> = React.memo(function ColorPallet({
  submit,
  value,
}) {
    const [color, setColor] = useState(value);
    const onSelectColor = ({ hex }: ColorFormatsObject) => {
      'worklet';
      scheduleOnRN(setColor, hex);
    };
    return (
      <GestureHandlerRootView style={styles.modalBackdrop}>
        <View style={styles.pickerContainer}>
          <ColorPicker
            value={color}
            sliderThickness={25}
            thumbSize={28}
            thumbShape="circle"
            onComplete={onSelectColor}
          >
            <Preview style={styles.previewBar} hideInitialColor />
            <Panel1 style={styles.panel} />
            <HueSlider style={styles.slider} />
          </ColorPicker>
          <Button
            label="Done"
            onPress={() => {
              submit(color);
            }}
          />
        </View>
      </GestureHandlerRootView>
    );
  });

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  preview: { width: COLOR_PALLETE_WIDTH - 140, borderRadius: 16 },
  label: { fontSize: 18, fontWeight: '600' },
  modalBackdrop: { flex: 1, justifyContent: 'center' },
  pickerContainer: { backgroundColor: COLORS.colorZero, margin: 5, padding: 15, borderRadius: 15, overflow: 'hidden', width: COLOR_PALLETE_WIDTH, height: COLOR_PALLETE_HEIGHT },
  previewBar: { height: 40, borderRadius: 10, width: COLOR_PALLETE_WIDTH - 40, marginBottom: 10, outlineWidth: 1, outlineColor: COLORS.colorTwo },
  panel: { borderRadius: 15, marginBottom: 10, outlineWidth: 1, outlineColor: COLORS.colorTwo },
  slider: { borderRadius: 15, marginBottom: 10, outlineWidth: 1, outlineColor: COLORS.colorTwo },
});

export default ColorPallet;

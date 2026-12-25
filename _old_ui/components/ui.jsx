// Buttons, tiles and steppers used on every screen
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { C } from '../theme';
import { s } from '../styles';

export function Btn({ icon, label, color, onPress, disabled, style }) {
  return (
    <TouchableOpacity
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={[s.btn, { backgroundColor: disabled ? C.grey : color }, style]}
    >
      <Text style={s.btnIcon}>{icon}</Text>
      {label ? <Text style={s.btnLabel}>{label}</Text> : null}
    </TouchableOpacity>
  );
}

export function Tile({ icon, label, color, onPress, badge, height = 150 }) {
  return (
    <TouchableOpacity accessibilityRole="button" onPress={onPress} style={[s.tile, { backgroundColor: color, height }]}>
      <Text style={{ fontSize: height > 140 ? 56 : 44 }}>{icon}</Text>
      <Text style={s.tileLabel}>{label}</Text>
      {badge ? <View style={s.badge}><Text style={s.badgeText}>{badge}</Text></View> : null}
    </TouchableOpacity>
  );
}

export function Stepper({ value, onChange, color, min = 0, max = 9999, big }) {
  const set = (v) => onChange(Math.max(min, Math.min(max, v)));
  const size = big ? 72 : 60;
  const round = { width: size, height: size, borderRadius: size / 2, backgroundColor: color };
  return (
    <View style={s.stepper}>
      <TouchableOpacity accessibilityRole="button" style={[s.round, round]} onPress={() => set(value - 1)}>
        <Text style={s.sign}>−</Text>
      </TouchableOpacity>
      <Text style={s.qty}>{value}</Text>
      <TouchableOpacity accessibilityRole="button" style={[s.round, round]} onPress={() => set(value + 1)}>
        <Text style={s.sign}>+</Text>
      </TouchableOpacity>
      <TouchableOpacity accessibilityRole="button" style={[s.round, round, { marginLeft: 10 }]} onPress={() => set(value + 10)}>
        <Text style={s.plusTen}>+10</Text>
      </TouchableOpacity>
    </View>
  );
}

export function BackRow({ onPress }) {
  return (
    <TouchableOpacity accessibilityRole="button" style={{ alignItems: 'center', padding: 4 }} onPress={onPress}>
      <Text style={{ fontSize: 44 }}>🔙</Text>
    </TouchableOpacity>
  );
}

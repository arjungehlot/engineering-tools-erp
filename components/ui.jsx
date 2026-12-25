// Photos, buttons, tiles and steppers used on every screen
import React, { useState } from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import { C } from '../theme';
import { s } from '../styles';

// Shows the icon on a colour if there is no photo or it cannot load (offline)
export function Photo({ source, icon, color = C.navy, style, iconSize = 24 }) {
  const [failed, setFailed] = useState(false);
  return (
    <View style={[s.photo, { backgroundColor: color }, style]}>
      {source && !failed ? (
        <Image source={source} resizeMode="cover" style={s.fillBox} onError={() => setFailed(true)} />
      ) : (
        <Text style={{ fontSize: iconSize }}>{icon}</Text>
      )}
    </View>
  );
}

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

// Photo tile with a caption strip. cols = tiles in one row.
export function Tile({ photo, icon, label, sub, color, onPress, badge, cols = 3, height = 112 }) {
  return (
    <View style={{ width: 100 / cols + '%', padding: 4 }}>
      <TouchableOpacity accessibilityRole="button" onPress={onPress} style={[s.tile, { height }]}>
        <Photo source={photo} icon={icon} color={color} iconSize={36} style={s.fillBox} />
        <View style={[s.caption, { borderTopColor: color }]}>
          <Text style={s.tileLabel} numberOfLines={1}>{icon} {label}</Text>
          {sub ? <Text style={s.tileSub} numberOfLines={1}>{sub}</Text> : null}
        </View>
        {badge ? <View style={s.badge}><Text style={s.badgeText}>{badge}</Text></View> : null}
      </TouchableOpacity>
    </View>
  );
}

// Card header row: thumbnail on the left, text in the middle, anything on the right
export function Row({ photo, icon, color, title, lines = [], right, size = 58 }) {
  return (
    <View style={s.mediaRow}>
      <Photo source={photo} icon={icon} color={color} style={{ width: size, height: size, borderRadius: 12 }} />
      <View style={s.mediaText}>
        <Text style={s.name}>{title}</Text>
        {lines.filter(Boolean).map((line, i) => <Text key={i} style={s.sub}>{line}</Text>)}
      </View>
      {right}
    </View>
  );
}

export function Stepper({ value, onChange, color, min = 0, max = 9999, big }) {
  const set = (v) => onChange(Math.max(min, Math.min(max, v)));
  const size = big ? 46 : 38;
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
      <TouchableOpacity accessibilityRole="button" style={[s.round, round, { marginLeft: 8 }]} onPress={() => set(value + 10)}>
        <Text style={s.plusTen}>+10</Text>
      </TouchableOpacity>
    </View>
  );
}

export function BackRow({ onPress }) {
  return (
    <TouchableOpacity accessibilityRole="button" style={s.backRow} onPress={onPress}>
      <Text style={s.backText}>🔙</Text>
    </TouchableOpacity>
  );
}

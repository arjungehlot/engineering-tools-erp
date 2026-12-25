// Logo, title and decorations for the language and role screens
import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { shadow } from '../theme';

export const NAVY = '#0b2350';
export const RED = '#c8101e';

export const ART = {
  logo: require('../assets/brand/logo.png'),
  gear: require('../assets/brand/gear.png'),
  skylineLight: require('../assets/brand/skyline-light.png'),
  skylineDark: require('../assets/brand/skyline-dark.png'),
  swooshNavy: require('../assets/brand/swoosh-navy.png'),
  swooshLight: require('../assets/brand/swoosh-light.png'),
  factory: require('../assets/brand/factory.jpg'),
};

export const ICONS = {
  admin: require('../assets/brand/icon-admin.png'),
  gate: require('../assets/brand/icon-gate.png'),
  store: require('../assets/brand/icon-store.png'),
  head: require('../assets/brand/icon-head.png'),
  engineer: require('../assets/brand/icon-engineer.png'),
  globe: require('../assets/brand/icon-globe.png'),
  globeBlue: require('../assets/brand/icon-globe-blue.png'),
};

// Full-width art. ratio = width / height of the picture.
export function Art({ source, ratio, style }) {
  return (
    <View pointerEvents="none" style={[{ width: '100%', aspectRatio: ratio }, style]}>
      <Image source={source} resizeMode="stretch" style={b.fill} />
    </View>
  );
}

export function Brand() {
  return (
    <View style={b.brand}>
      <Image source={ART.logo} style={b.logo} />
      <View style={{ flexShrink: 1 }}>
        <Text style={b.title} numberOfLines={1} adjustsFontSizeToFit>
          Engineering Tools <Text style={{ color: RED }}>ERP</Text>
        </Text>
        <View style={b.rule} />
        <Text style={b.tagline}>Work Smarter. Grow Faster.</Text>
      </View>
    </View>
  );
}

const b = StyleSheet.create({
  fill: { width: '100%', height: '100%' },
  brand: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 12 },
  logo: { width: 58, height: 58, marginRight: 10 },
  title: { fontSize: 21, fontWeight: '800', color: NAVY },
  rule: { height: 1.5, backgroundColor: RED, opacity: 0.6, marginVertical: 3 },
  tagline: { fontSize: 12.5, fontStyle: 'italic', fontWeight: '600', color: NAVY, textAlign: 'center', textShadow: '0px 0px 4px #ffffff' },
});

export const cardShadow = { boxShadow: shadow };

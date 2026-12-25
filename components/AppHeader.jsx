// Navy header with logo and round buttons (role screen and module home)
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { NAVY } from './brand';

const ICON = {
  back: require('../assets/brand/icon-back.png'),
  bell: require('../assets/brand/icon-bell.png'),
  bars: require('../assets/brand/icon-bars.png'),
  globe: require('../assets/brand/icon-globe.png'),
  logout: require('../assets/brand/icon-logout.png'),
};

export default function AppHeader({ onBack, onBell, onSignal, onGlobe, onExit, alert, offline }) {
  return (
    <View style={h.bar}>
      <Button icon="back" label="Back" onPress={onBack} square />
      <View style={h.line} />
      <Image source={require('../assets/brand/logo-factory.png')} style={h.logo} />
      <Text style={h.title} numberOfLines={2}>{'Engineering\nTools ERP'}</Text>
      <Button icon="bell" label="Alerts" onPress={onBell} dot={alert} />
      <Button icon="bars" label="Network" onPress={onSignal} off={offline} />
      <Button icon="globe" label="Language" onPress={onGlobe} />
      <Button icon="logout" label="Exit" onPress={onExit} />
    </View>
  );
}

function Button({ icon, label, onPress, square, dot, off }) {
  return (
    <TouchableOpacity
      accessibilityRole="button" accessibilityLabel={label} onPress={onPress}
      style={[h.btn, square && h.square]}
    >
      <Image source={ICON[icon]} style={h.icon} />
      {dot ? <View style={h.dot} /> : null}
      {off ? <View style={[h.dot, h.offDot]} /> : null}
    </TouchableOpacity>
  );
}

const h = StyleSheet.create({
  bar: { flexDirection: 'row', alignItems: 'center', backgroundColor: NAVY, paddingHorizontal: 8, paddingVertical: 10 },
  line: { width: 1, height: 30, backgroundColor: 'rgba(255,255,255,0.28)', marginHorizontal: 8 },
  logo: { width: 36, height: 36, marginRight: 6 },
  title: { flex: 1, color: '#fff', fontSize: 13, lineHeight: 16, fontWeight: '800' },
  btn: { width: 32, height: 32, borderRadius: 16, marginLeft: 5, backgroundColor: 'rgba(255,255,255,0.12)', alignItems: 'center', justifyContent: 'center' },
  square: { borderRadius: 9, marginLeft: 0 },
  icon: { width: 17, height: 17 },
  offDot: { backgroundColor: '#f59e0b' },
  dot: { position: 'absolute', top: 4, right: 5, width: 8, height: 8, borderRadius: 4, backgroundColor: '#ef2b2b' },
});

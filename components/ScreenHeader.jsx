// Header of each module screen: back, title, role and module icon
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { NAVY, RED } from './brand';

const ICON = {
  gate: require('../assets/brand/mod-gate.png'),
  inward: require('../assets/brand/mod-inward.png'),
  issue: require('../assets/brand/mod-issue.png'),
  visitor: require('../assets/brand/mod-visitor.png'),
  tickets: require('../assets/brand/mod-tickets.png'),
  machines: require('../assets/brand/mod-machines.png'),
  planning: require('../assets/brand/mod-planning.png'),
  dispatch: require('../assets/brand/mod-dispatch.png'),
  projects: require('../assets/brand/mod-projects.png'),
  crm: require('../assets/brand/mod-crm.png'),
};

export default function ScreenHeader({ screen, title, subtitle, onBack }) {
  return (
    <View style={h.bar}>
      <TouchableOpacity accessibilityRole="button" accessibilityLabel="Back" onPress={onBack} style={h.back}>
        <Image source={require('../assets/brand/icon-back.png')} style={h.backIcon} />
      </TouchableOpacity>
      <View style={h.text}>
        <Text style={h.title} numberOfLines={1}>{title}</Text>
        <Text style={h.sub} numberOfLines={1}>{subtitle}</Text>
      </View>
      <View style={h.badge}>
        <Image source={ICON[screen]} style={h.badgeIcon} />
      </View>
    </View>
  );
}

const h = StyleSheet.create({
  bar: { flexDirection: 'row', alignItems: 'center', backgroundColor: NAVY, paddingHorizontal: 10, paddingVertical: 10, borderBottomWidth: 3, borderBottomColor: RED },
  back: { width: 36, height: 36, borderRadius: 10, backgroundColor: 'rgba(255,255,255,0.12)', alignItems: 'center', justifyContent: 'center' },
  backIcon: { width: 18, height: 18 },
  text: { flex: 1, marginHorizontal: 12 },
  title: { color: '#fff', fontSize: 17, fontWeight: '800', letterSpacing: 0.2 },
  sub: { color: '#a9bbdc', fontSize: 11.5, marginTop: 1 },
  badge: { width: 36, height: 36, borderRadius: 18, borderWidth: 1, borderColor: 'rgba(255,255,255,0.28)', alignItems: 'center', justifyContent: 'center' },
  badgeIcon: { width: 19, height: 19 },
});

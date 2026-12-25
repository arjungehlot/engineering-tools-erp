// Status card shown while the network is off
import React, { useEffect, useRef } from 'react';
import { Animated, Image, StyleSheet, Text, View } from 'react-native';
import { useLang } from '../i18n';
import { NAVY } from './brand';

export default function OfflineBanner() {
  const { t } = useLang();
  const show = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(show, { toValue: 1, duration: 250, useNativeDriver: true }).start();
  }, [show]);

  const slide = show.interpolate({ inputRange: [0, 1], outputRange: [-10, 0] });
  return (
    <View style={o.wrap}>
      <Animated.View accessibilityRole="alert" style={[o.card, { opacity: show, transform: [{ translateY: slide }] }]}>
        <View style={o.circle}>
          <Image source={require('../assets/brand/icon-offline.png')} style={o.icon} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={o.title}>{t.offline}</Text>
          <Text style={o.sub}>{t.offlineSub}</Text>
        </View>
        <View style={o.chip}>
          <Text style={o.chipText}>✓ {t.saved}</Text>
        </View>
      </Animated.View>
    </View>
  );
}

const o = StyleSheet.create({
  wrap: { paddingHorizontal: 10, paddingVertical: 8, backgroundColor: '#edf3fc' },
  card: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 14, paddingVertical: 8, paddingHorizontal: 10, borderLeftWidth: 4, borderLeftColor: '#f59e0b', boxShadow: '0px 3px 10px rgba(11,35,80,0.14)' },
  circle: { width: 34, height: 34, borderRadius: 17, backgroundColor: '#f59e0b', alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  icon: { width: 20, height: 20 },
  title: { fontSize: 13.5, fontWeight: '800', color: NAVY },
  sub: { fontSize: 11.5, color: '#64748b', marginTop: 1 },
  chip: { backgroundColor: '#e7f8ee', borderRadius: 10, paddingHorizontal: 9, paddingVertical: 4, marginLeft: 8 },
  chipText: { fontSize: 11.5, fontWeight: '800', color: '#0f7a39' },
});

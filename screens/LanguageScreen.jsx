// LANGUAGE SCREEN (first open)
import React from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useLang } from '../i18n';
import { Art, ART, Brand, ICONS, NAVY } from '../components/brand';

export default function LanguageScreen() {
  const { setLang } = useLang();
  return (
    <View style={l.page}>
      <Image source={ART.gear} style={[l.gear, { width: 170, height: 170, top: -46, left: -50 }]} />
      <Image source={ART.gear} style={[l.gear, { width: 92, height: 92, top: 118, left: -18 }]} />
      <Image source={ART.gear} style={[l.gear, { width: 70, height: 70, top: 22, right: 28 }]} />
      <View style={l.bottom} pointerEvents="none">
        <Art source={ART.skylineDark} ratio={960 / 260} style={{ marginBottom: -22 }} />
        <Art source={ART.swooshNavy} ratio={960 / 150} />
      </View>

      <ScrollView contentContainerStyle={l.center}>
        <View style={l.card}>
          <Brand />
          <View style={l.photo}>
            <Image source={ART.factory} resizeMode="cover" style={l.fill} />
          </View>
          <View style={l.select}>
            <Image source={ICONS.globeBlue} style={l.selectIcon} />
            <Text style={l.selectText}>Select Language</Text>
          </View>
          <Choice label="हिंदी" color="#0757c9" onPress={() => setLang('hi')} />
          <Choice label="English" color="#078a36" onPress={() => setLang('en')} />
          <Art source={ART.swooshLight} ratio={960 / 150} style={l.cardWave} />
        </View>
      </ScrollView>
    </View>
  );
}

function Choice({ label, color, onPress }) {
  return (
    <TouchableOpacity accessibilityRole="button" onPress={onPress} style={[l.btn, { backgroundColor: color }]}>
      <Image source={ICONS.globe} style={l.btnIcon} />
      <Text style={l.btnText}>{label}</Text>
      <Text style={l.arrow}>›</Text>
    </TouchableOpacity>
  );
}

const l = StyleSheet.create({
  page: { flex: 1, backgroundColor: NAVY, overflow: 'hidden' },
  gear: { position: 'absolute', opacity: 0.08 },
  bottom: { position: 'absolute', left: 0, right: 0, bottom: 0, maxHeight: 260, overflow: 'hidden' },
  center: { flexGrow: 1, alignItems: 'center', justifyContent: 'center', padding: 18 },
  card: { width: '100%', maxWidth: 440, backgroundColor: '#f7f9fc', borderRadius: 20, paddingTop: 18, overflow: 'hidden', boxShadow: '0px 10px 30px rgba(0,0,0,0.35)' },
  photo: { marginHorizontal: 16, marginTop: 14, aspectRatio: 607 / 241, borderRadius: 12, overflow: 'hidden' },
  fill: { width: '100%', height: '100%' },
  select: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginVertical: 14 },
  selectIcon: { width: 24, height: 24, marginRight: 8 },
  selectText: { fontSize: 17, fontWeight: '800', color: NAVY },
  btn: { height: 52, marginHorizontal: 22, marginBottom: 12, borderRadius: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', boxShadow: '0px 4px 10px rgba(11,35,80,0.28)' },
  btnIcon: { width: 26, height: 26, marginRight: 14 },
  btnText: { fontSize: 19, fontWeight: '800', color: '#fff', minWidth: 76 },
  arrow: { position: 'absolute', right: 18, fontSize: 30, lineHeight: 32, color: '#fff' },
  cardWave: { marginTop: 4 },
});

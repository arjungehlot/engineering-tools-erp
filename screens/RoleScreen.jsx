// ROLE LOGIN: pick who you are
import React from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { ROLES } from '../data';
import { useLang } from '../i18n';
import { ROLE_PHOTO } from '../photos';
import { Art, NAVY } from '../components/brand';
import AppHeader from '../components/AppHeader';
import OfflineBanner from '../components/OfflineBanner';

const LOOK = {
  admin: { line: '#e3262f', icon: require('../assets/brand/icon-usergear.png') },
  gate: { line: '#1283ee', icon: require('../assets/brand/icon-fence.png') },
  store: { line: '#f4720b', icon: require('../assets/brand/icon-store.png') },
  head: { line: '#62cc34', icon: require('../assets/brand/icon-head.png') },
  engineer: { line: '#7446b8', icon: require('../assets/brand/icon-cog.png') },
};

export default function RoleScreen({ onPick, onReset, header, offline }) {
  const { t } = useLang();
  const [admin, ...others] = ROLES;
  return (
    <View style={r.page}>
      <AppHeader {...header} offline={offline} />
      {offline && <OfflineBanner />}
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View style={r.hero}>
          <Image source={require('../assets/brand/hero.jpg')} resizeMode="cover" style={r.fill} />
        </View>

        <View style={r.grid}>
          <View style={r.wideCell}>
            <TouchableOpacity accessibilityRole="button" onPress={() => onPick(admin.key)} style={[r.admin, { borderBottomColor: LOOK.admin.line }]}>
              <Image source={require('../assets/brand/gear.png')} style={r.faintGear} />
              <Image source={LOOK.admin.icon} style={r.adminIcon} />
              <View style={r.adminRule} />
              <View style={{ flex: 1 }}>
                <Text style={r.adminName}>{t.roles.admin}</Text>
                <Text style={r.adminSub}>{t.adminSub}</Text>
              </View>
              <View style={r.go}>
                <Image source={require('../assets/brand/icon-chevron-blue.png')} style={r.goIcon} />
              </View>
            </TouchableOpacity>
          </View>

          {others.map((role) => (
            <View key={role.key} style={r.cell}>
              <TouchableOpacity accessibilityRole="button" onPress={() => onPick(role.key)} style={r.tile}>
                <View style={r.photo}>
                  <Image source={ROLE_PHOTO[role.key]} resizeMode="cover" style={r.fill} />
                </View>
                <View style={[r.band, { borderBottomColor: LOOK[role.key].line }]}>
                  <Image source={LOOK[role.key].icon} style={r.icon} />
                  <View style={r.rule} />
                  <Text style={r.label} numberOfLines={1}>{t.roles[role.key]}</Text>
                  <View style={r.ring}>
                    <Image source={require('../assets/brand/icon-chevron.png')} style={r.ringIcon} />
                  </View>
                </View>
              </TouchableOpacity>
            </View>
          ))}
        </View>

        <View style={r.footer}>
          <Art source={require('../assets/brand/footer-plant.png')} ratio={940 / 270} />
          {/* demo: put all data back to the start */}
          <TouchableOpacity accessibilityRole="button" accessibilityLabel="Reset demo data" onPress={onReset} style={r.reset}>
            <Text style={{ fontSize: 14 }}>♻️</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const r = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#edf3fc' },
  fill: { width: '100%', height: '100%' },
  hero: { width: '100%', aspectRatio: 919 / 253 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 10, paddingTop: 4 },
  wideCell: { width: '100%', padding: 7 },
  cell: { width: '50%', padding: 7 },
  admin: { minHeight: 80, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 18, borderRadius: 16, borderBottomWidth: 4, backgroundColor: NAVY, overflow: 'hidden', boxShadow: '0px 4px 12px rgba(11,35,80,0.25)' },
  faintGear: { position: 'absolute', right: 56, top: -18, width: 82, height: 82, opacity: 0.08 },
  adminIcon: { width: 48, height: 48 },
  adminRule: { width: 1, height: 44, backgroundColor: 'rgba(255,255,255,0.35)', marginHorizontal: 16 },
  adminName: { fontSize: 22, fontWeight: '800', color: '#fff' },
  adminSub: { fontSize: 12, color: '#c6d4ee', marginTop: 2 },
  go: { width: 30, height: 30, borderRadius: 15, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  goIcon: { width: 16, height: 16 },
  tile: { borderRadius: 14, overflow: 'hidden', backgroundColor: NAVY, boxShadow: '0px 4px 12px rgba(11,35,80,0.22)' },
  photo: { width: '100%', aspectRatio: 409 / 212 },
  band: { height: 44, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, backgroundColor: '#0f2247', borderBottomWidth: 3 },
  icon: { width: 23, height: 23 },
  rule: { width: 1, height: 20, backgroundColor: 'rgba(255,255,255,0.4)', marginHorizontal: 8 },
  label: { flex: 1, fontSize: 13.5, fontWeight: '800', color: '#fff' },
  ring: { width: 21, height: 21, borderRadius: 11, borderWidth: 1.5, borderColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  ringIcon: { width: 10, height: 10 },
  footer: { marginTop: 'auto' },
  reset: { position: 'absolute', right: 8, bottom: 6, padding: 4, opacity: 0.8 },
});

// Home of each role: photo banner, then module cards (a grid for Admin)
import React from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { MENU } from '../data';
import { useLang } from '../i18n';
import { PHOTOS, ROLE_PHOTO } from '../photos';
import { Photo } from '../components/ui';
import { Art, NAVY } from '../components/brand';

const ROLE_ICON = {
  admin: require('../assets/brand/icon-usergear.png'),
  gate: require('../assets/brand/icon-fence.png'),
  store: require('../assets/brand/icon-store.png'),
  head: require('../assets/brand/icon-head.png'),
  engineer: require('../assets/brand/icon-cog.png'),
};

const CARD = {
  gate: { photo: require('../assets/brand/gate2.jpg'), icon: require('../assets/brand/modb-gate.png') },
  inward: { photo: require('../assets/brand/store2.jpg'), icon: require('../assets/brand/modb-inward.png') },
  issue: { photo: PHOTOS.issue, icon: require('../assets/brand/modb-issue.png') },
  visitor: { photo: require('../assets/brand/reception.jpg'), icon: require('../assets/brand/modb-visitor.png') },
  tickets: { photo: require('../assets/brand/engineer2.jpg'), icon: require('../assets/brand/modb-tickets.png') },
  machines: { photo: PHOTOS.machines, icon: require('../assets/brand/modb-machines.png') },
  dispatch: { photo: PHOTOS.dispatch, icon: require('../assets/brand/modb-dispatch.png') },
};

// Admin has many modules: a three-column grid with a colour and icon for each
const GRID = {
  issue: { color: '#2563eb', icon: require('../assets/brand/mod-issue.png') },
  inward: { color: '#ea7a0c', icon: require('../assets/brand/mod-inward.png') },
  visitor: { color: '#12933f', icon: require('../assets/brand/mod-visitor.png') },
  tickets: { color: '#dc2626', icon: require('../assets/brand/mod-tickets.png') },
  machines: { color: '#0e8fa8', icon: require('../assets/brand/mod-machines.png') },
  planning: { color: '#7446b8', icon: require('../assets/brand/mod-planning.png') },
  dispatch: { color: '#15803d', icon: require('../assets/brand/mod-dispatch.png') },
  projects: { color: '#1d4ed8', icon: require('../assets/brand/mod-projects.png') },
  crm: { color: '#be185d', icon: require('../assets/brand/mod-crm.png') },
};

function Grid({ keys, badges, onOpen }) {
  const { t } = useLang();
  return (
    <View style={m.grid}>
      {keys.map((key) => (
        <View key={key} style={m.cell}>
          <TouchableOpacity accessibilityRole="button" onPress={() => onOpen(key)} style={[m.tile, { borderBottomColor: GRID[key].color }]}>
            <Photo source={PHOTOS[key]} icon="" color={GRID[key].color} style={m.tilePhoto} />
            <View style={[m.round, { backgroundColor: GRID[key].color }]}>
              <Image source={GRID[key].icon} style={m.roundIcon} />
            </View>
            <Text style={m.tileName} numberOfLines={1}>{t.screens[key]}</Text>
            {badges[key] ? <View style={m.badge}><Text style={m.badgeText}>{badges[key]}</Text></View> : null}
          </TouchableOpacity>
        </View>
      ))}
    </View>
  );
}

export default function HomeScreen({ role, badges, onOpen }) {
  const { t } = useLang();
  return (
    <ScrollView style={m.page} contentContainerStyle={{ flexGrow: 1 }}>
      <View style={m.banner}>
        <Image source={ROLE_PHOTO[role]} resizeMode="cover" style={m.fill} />
        <Image source={require('../assets/brand/home-band.png')} resizeMode="stretch" style={m.overlay} />
        <View style={m.name}>
          <Image source={ROLE_ICON[role]} style={m.nameIcon} />
          <View style={m.nameRule} />
          <Text style={m.nameText}>{t.roles[role]}</Text>
        </View>
      </View>

      {role === 'admin' ? <Grid keys={MENU.admin} badges={badges} onOpen={onOpen} /> : (
        <View style={m.list}>
          {MENU[role].map((key) => (
            <TouchableOpacity key={key} accessibilityRole="button" onPress={() => onOpen(key)} style={m.card}>
              <View style={m.left}>
                <Photo source={CARD[key].photo} icon="" style={m.fill} />
                <Image source={require('../assets/brand/card-curve.png')} resizeMode="stretch" style={m.curve} />
                <View style={m.line} />
              </View>
              <View style={m.right}>
                <Image source={CARD[key].icon} style={m.icon} />
                <View style={m.words}>
                  <Text style={m.title} numberOfLines={1}>{t.screens[key]}</Text>
                  <Text style={m.sub} numberOfLines={2}>{t.about[key]}</Text>
                </View>
                <View style={m.go}>
                  <Image source={require('../assets/brand/icon-chevron.png')} style={m.goIcon} />
                </View>
              </View>
              {badges[key] ? <View style={m.badge}><Text style={m.badgeText}>{badges[key]}</Text></View> : null}
            </TouchableOpacity>
          ))}
        </View>
      )}

      <View style={m.footer}>
        {role !== 'admin' && <Image source={require('../assets/brand/gear-blue.png')} style={m.gearBig} />}
        <Image source={require('../assets/brand/gear-blue.png')} style={m.gearSmall} />
        <Art source={require('../assets/brand/footer-plant.png')} ratio={940 / 270} />
      </View>
    </ScrollView>
  );
}

const m = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#f3f7fe' },
  fill: { width: '100%', height: '100%' },
  banner: { width: '100%', aspectRatio: 880 / 360 },
  overlay: { position: 'absolute', left: 0, bottom: -1, width: '100%', height: '85%' },
  name: { position: 'absolute', left: 18, bottom: 14, flexDirection: 'row', alignItems: 'center' },
  nameIcon: { width: 32, height: 32 },
  nameRule: { width: 1, height: 28, backgroundColor: 'rgba(255,255,255,0.45)', marginHorizontal: 12 },
  nameText: { fontSize: 20, fontWeight: '800', color: '#fff' },
  list: { paddingHorizontal: 12, paddingTop: 12 },
  card: { flexDirection: 'row', height: 78, marginBottom: 10, borderRadius: 14, overflow: 'hidden', backgroundColor: '#f5f8fe', boxShadow: '0px 3px 10px rgba(11,35,80,0.15)' },
  left: { width: '34%' },
  curve: { position: 'absolute', right: -1, top: 0, width: 20, height: '100%' },
  right: { flex: 1, flexDirection: 'row', alignItems: 'center', paddingLeft: 8, paddingRight: 12 },
  icon: { width: 30, height: 30 },
  words: { flex: 1, marginLeft: 10 },
  title: { fontSize: 15, fontWeight: '800', color: NAVY },
  sub: { fontSize: 11.5, color: '#64748b', marginTop: 1 },
  go: { width: 26, height: 26, borderRadius: 13, backgroundColor: NAVY, alignItems: 'center', justifyContent: 'center' },
  goIcon: { width: 12, height: 12 },
  line: { position: 'absolute', left: 0, right: 16, bottom: 0, height: 4, backgroundColor: '#0b63d6' },
  badge: { position: 'absolute', top: 5, right: 5, minWidth: 20, height: 20, borderRadius: 10, borderWidth: 1.5, borderColor: '#fff', backgroundColor: '#dc2626', alignItems: 'center', justifyContent: 'center' },
  badgeText: { fontSize: 10.5, fontWeight: '800', color: '#fff' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 8, paddingTop: 10 },
  cell: { width: '33.333%', padding: 5 },
  tile: { alignItems: 'center', paddingBottom: 8, borderRadius: 14, borderBottomWidth: 3, overflow: 'hidden', backgroundColor: '#fff', boxShadow: '0px 3px 10px rgba(11,35,80,0.15)' },
  tilePhoto: { width: '100%', height: 66 },
  round: { width: 34, height: 34, borderRadius: 17, marginTop: -17, borderWidth: 2, borderColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  roundIcon: { width: 17, height: 17 },
  tileName: { fontSize: 12.5, fontWeight: '800', color: NAVY, marginTop: 4 },
  footer: { marginTop: 'auto', paddingTop: 14 },
  gearBig: { position: 'absolute', right: -22, top: -40, width: 90, height: 90 },
  gearSmall: { position: 'absolute', right: 48, top: 26, width: 48, height: 48 },
});

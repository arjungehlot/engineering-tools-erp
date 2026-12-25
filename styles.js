// Styles shared by all screens
import { StyleSheet } from 'react-native';
import { C, shadow } from './theme';

export const s = StyleSheet.create({
  // layout. "app" keeps a phone-like column on wide browser windows.
  outer: { flex: 1, backgroundColor: C.navy, alignItems: 'center' },
  app: { flex: 1, width: '100%', maxWidth: 480, backgroundColor: C.bg },
  page: { flex: 1, backgroundColor: C.bg },
  center: { flex: 1, backgroundColor: C.bg, alignItems: 'center', justifyContent: 'center', padding: 16 },
  row: { flexDirection: 'row' },
  around: { flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', padding: 6 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', padding: 6 },
  topBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 10, backgroundColor: C.navy },
  topTitle: { color: C.white, fontSize: 17, fontWeight: 'bold' },
  topSub: { color: '#9fb3d1', fontSize: 11 },
  iconBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(255,255,255,0.13)', alignItems: 'center', justifyContent: 'center', marginLeft: 6 },
  topIcon: { fontSize: 17 },
  banner: { backgroundColor: '#fbbf24', padding: 4, alignItems: 'center' },
  hero: { height: 132, justifyContent: 'flex-end' },
  heroShade: { backgroundColor: 'rgba(10,20,38,0.66)', paddingHorizontal: 14, paddingVertical: 8 },
  heroTitle: { color: C.white, fontSize: 19, fontWeight: 'bold' },

  // photos
  photo: { alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  fillBox: { position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' },
  mediaRow: { flexDirection: 'row', alignItems: 'center', alignSelf: 'stretch' },
  mediaText: { flex: 1, marginHorizontal: 10 },

  // buttons
  tile: { borderRadius: 14, overflow: 'hidden', backgroundColor: C.white, boxShadow: shadow },
  caption: { position: 'absolute', left: 0, right: 0, bottom: 0, paddingVertical: 5, paddingHorizontal: 6, backgroundColor: 'rgba(10,20,38,0.76)', borderTopWidth: 3 },
  tileLabel: { fontSize: 13, fontWeight: 'bold', color: C.white, textAlign: 'center' },
  tileSub: { fontSize: 11, color: '#cbd5e1', textAlign: 'center' },
  badge: { position: 'absolute', top: 6, right: 6, minWidth: 22, height: 22, paddingHorizontal: 4, borderRadius: 11, backgroundColor: C.red, alignItems: 'center', justifyContent: 'center' },
  badgeText: { fontSize: 12, fontWeight: 'bold', color: C.white },
  btn: { height: 48, flexDirection: 'row', borderRadius: 12, alignItems: 'center', justifyContent: 'center', margin: 6, paddingHorizontal: 12, boxShadow: shadow },
  btnIcon: { fontSize: 20, color: C.white, fontWeight: 'bold' },
  btnLabel: { fontSize: 15, fontWeight: 'bold', color: C.white, marginLeft: 8 },
  half: { flex: 1 },
  wide: { alignSelf: 'stretch', height: 42, marginHorizontal: 0, marginBottom: 0 },
  jobBtn: { height: 40, marginHorizontal: 0, marginBottom: 0 },
  dayBtn: { width: 120, height: 120, borderRadius: 60 },
  call: { width: 72, height: 72, borderRadius: 36 },
  backRow: { alignItems: 'center', paddingVertical: 8, backgroundColor: C.white, borderTopWidth: 1, borderColor: C.line },
  backText: { fontSize: 22 },

  // text
  huge: { fontSize: 60 },
  hint: { fontSize: 15, color: C.sub, marginTop: 6, textAlign: 'center' },
  bigName: { fontSize: 20, fontWeight: 'bold', color: C.text, marginTop: 6, textAlign: 'center' },
  name: { fontSize: 15, fontWeight: 'bold', color: C.text },
  info: { fontSize: 14, color: C.text, marginVertical: 2 },
  sub: { fontSize: 12.5, color: C.sub, marginTop: 2 },
  phase: { fontSize: 16, fontWeight: 'bold', color: C.text, textAlign: 'center', paddingVertical: 8 },
  scan: { fontSize: 26, textAlign: 'center', marginTop: 8 },
  empty: { fontSize: 40, textAlign: 'center', marginTop: 40, color: C.sub },
  time: { fontSize: 12.5, marginRight: 12, color: C.text },

  // cards
  card: { marginHorizontal: 10, marginTop: 8, padding: 10, borderRadius: 14, borderWidth: 1, borderColor: C.line, backgroundColor: C.white, boxShadow: shadow },
  photoBox: { flex: 1, margin: 10, borderRadius: 16, borderWidth: 2, borderStyle: 'dashed', borderColor: C.grey, backgroundColor: C.white, alignItems: 'center', justifyContent: 'center' },
  box: { paddingVertical: 6, paddingHorizontal: 10, borderRadius: 10, marginTop: 6, alignItems: 'center', alignSelf: 'stretch' },
  boxText: { fontSize: 15, fontWeight: 'bold', color: C.text },
  newBin: { backgroundColor: C.blue, paddingHorizontal: 16, paddingVertical: 8, borderRadius: 10, marginTop: 6 },
  good: { fontSize: 18, fontWeight: 'bold', color: C.green, marginTop: 4, textAlign: 'center' },
  stock: { fontSize: 26, fontWeight: 'bold', color: C.blue },
  hRow: { flexDirection: 'row', alignItems: 'center', marginHorizontal: 10, marginTop: 6, paddingVertical: 8, paddingHorizontal: 12, borderRadius: 12 },
  hText: { fontSize: 14, fontWeight: 'bold', color: C.text },
  service: { marginHorizontal: 10, marginTop: 6, padding: 10, borderRadius: 12, borderLeftWidth: 4, borderColor: C.blue, backgroundColor: C.white, boxShadow: shadow },
  alert: { marginHorizontal: 10, marginTop: 8, padding: 10, borderRadius: 12, backgroundColor: C.softRed, borderWidth: 1, borderColor: C.red, alignItems: 'center' },
  alertText: { fontSize: 16, fontWeight: 'bold', color: C.red },
  bar: { height: 7, borderRadius: 4, backgroundColor: '#e9edf3', marginTop: 8, overflow: 'hidden' },
  fill: { height: 7, borderRadius: 4 },
  wip: { marginTop: 8, padding: 8, borderRadius: 10, backgroundColor: C.softYellow, flexDirection: 'row', justifyContent: 'space-between' },
  step: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 9, paddingHorizontal: 12, borderRadius: 12, borderLeftWidth: 4, marginHorizontal: 10, marginTop: 6, backgroundColor: C.white, boxShadow: shadow },
  stepIcon: { fontSize: 20 },
  subTask: { marginLeft: 30, marginRight: 10, marginTop: 6, padding: 9, borderRadius: 10, borderLeftWidth: 3, backgroundColor: C.white },
  porter: { padding: 10, borderRadius: 12, backgroundColor: C.softBlue, marginHorizontal: 10, marginTop: 8 },
  orders: { padding: 10, backgroundColor: C.softGreen, borderTopLeftRadius: 16, borderTopRightRadius: 16 },

  // stepper
  stepper: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginVertical: 4 },
  round: { alignItems: 'center', justifyContent: 'center' },
  sign: { color: C.white, fontSize: 22, lineHeight: 26 },
  plusTen: { color: C.white, fontSize: 13, fontWeight: 'bold' },
  qty: { fontSize: 24, fontWeight: 'bold', color: C.text, minWidth: 60, textAlign: 'center' },

  // visitor
  input: { borderWidth: 1, borderColor: C.line, borderRadius: 10, paddingHorizontal: 12, height: 42, fontSize: 14, marginBottom: 8, color: C.text, backgroundColor: C.white },
  optGrid: { flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -3, marginBottom: 6 },
  option: { flex: 1, height: 58, margin: 3, borderRadius: 12, borderWidth: 1.5, alignItems: 'center', justifyContent: 'center' },
  ringPage: { flexGrow: 1, width: '100%', maxWidth: 480, alignSelf: 'center', alignItems: 'center', justifyContent: 'center', padding: 16 },
  place: { width: '100%', paddingVertical: 10, borderRadius: 10, borderWidth: 1.5, borderColor: C.blue, marginTop: 6, alignItems: 'center' },
});

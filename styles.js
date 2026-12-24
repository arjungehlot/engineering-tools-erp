// Styles shared by all screens
import { StyleSheet } from 'react-native';
import { C } from './theme';

export const s = StyleSheet.create({
  // layout
  page: { flex: 1, backgroundColor: C.white },
  center: { flex: 1, backgroundColor: C.white, alignItems: 'center', justifyContent: 'center', padding: 20 },
  row: { flexDirection: 'row' },
  around: { flexDirection: 'row', justifyContent: 'space-around', padding: 10 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', padding: 16 },
  topBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 14 },
  topIcon: { fontSize: 34 },
  banner: { backgroundColor: C.yellow, padding: 8, alignItems: 'center' },

  // buttons
  tile: { width: '48%', borderRadius: 24, alignItems: 'center', justifyContent: 'center', marginBottom: 14 },
  tileLabel: { fontSize: 21, fontWeight: 'bold', color: C.white, marginTop: 4, textAlign: 'center' },
  badge: { position: 'absolute', top: 8, right: 8, minWidth: 34, height: 34, borderRadius: 17, backgroundColor: C.white, alignItems: 'center', justifyContent: 'center' },
  badgeText: { fontSize: 18, fontWeight: 'bold', color: C.red },
  btn: { height: 96, borderRadius: 24, alignItems: 'center', justifyContent: 'center', margin: 8 },
  btnIcon: { fontSize: 38, color: C.white, fontWeight: 'bold' },
  btnLabel: { fontSize: 22, fontWeight: 'bold', color: C.white },
  half: { flex: 1, height: 120 },
  wide: { width: '92%', height: 84 },
  jobBtn: { height: 70, marginHorizontal: 0, marginBottom: 0 },
  dayBtn: { width: 200, height: 200, borderRadius: 100 },
  call: { width: 110, height: 110, borderRadius: 55 },

  // text
  huge: { fontSize: 100 },
  hint: { fontSize: 22, color: C.sub, marginTop: 8, textAlign: 'center' },
  bigName: { fontSize: 28, fontWeight: 'bold', color: C.text, marginTop: 8, textAlign: 'center' },
  name: { fontSize: 22, fontWeight: 'bold', color: C.text, textAlign: 'center' },
  info: { fontSize: 22, color: C.text, marginVertical: 4 },
  sub: { fontSize: 18, color: C.sub, marginTop: 2 },
  phase: { fontSize: 26, fontWeight: 'bold', color: C.text, textAlign: 'center' },
  scan: { fontSize: 56, textAlign: 'center' },
  empty: { fontSize: 70, textAlign: 'center', marginTop: 60, color: C.sub },
  time: { fontSize: 19, marginHorizontal: 7, color: C.text },

  // cards
  card: { marginHorizontal: 10, marginVertical: 7, padding: 14, borderRadius: 20, borderWidth: 2, borderColor: C.line, alignItems: 'center', backgroundColor: C.white },
  photoBox: { flex: 1, margin: 8, borderRadius: 24, borderWidth: 2, borderColor: C.line, alignItems: 'center', justifyContent: 'center' },
  box: { padding: 12, borderRadius: 16, marginTop: 10, alignItems: 'center' },
  boxText: { fontSize: 26, fontWeight: 'bold', color: C.text },
  newBin: { backgroundColor: C.blue, paddingHorizontal: 24, paddingVertical: 12, borderRadius: 16, marginTop: 8 },
  good: { fontSize: 32, fontWeight: 'bold', color: C.green, marginTop: 8 },
  stock: { fontSize: 42, fontWeight: 'bold', color: C.blue },
  hRow: { flexDirection: 'row', alignItems: 'center', marginHorizontal: 10, marginVertical: 5, padding: 12, borderRadius: 16 },
  hText: { fontSize: 20, fontWeight: 'bold', color: C.text },
  service: { marginHorizontal: 10, marginVertical: 5, padding: 12, borderRadius: 14, borderWidth: 1, borderColor: C.line },
  alert: { marginHorizontal: 10, marginVertical: 6, padding: 14, borderRadius: 18, backgroundColor: '#fdecea', borderWidth: 2, borderColor: C.red, alignItems: 'center' },
  alertText: { fontSize: 24, fontWeight: 'bold', color: C.red },
  bar: { height: 14, borderRadius: 7, backgroundColor: '#eceff1', marginTop: 10, overflow: 'hidden' },
  fill: { height: 14, borderRadius: 7 },
  wip: { marginTop: 10, padding: 10, borderRadius: 12, backgroundColor: '#fff8e1', flexDirection: 'row', justifyContent: 'space-between' },
  step: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 14, borderRadius: 20, borderWidth: 3, marginHorizontal: 10, marginBottom: 8 },
  subTask: { marginLeft: 40, marginRight: 10, padding: 12, borderRadius: 14, borderWidth: 2, marginBottom: 8 },
  porter: { padding: 12, borderRadius: 16, backgroundColor: '#f1f8ff', marginHorizontal: 10, marginBottom: 8 },
  orders: { padding: 14, backgroundColor: '#e8f5e9', borderTopLeftRadius: 24, borderTopRightRadius: 24 },

  // stepper
  stepper: { flexDirection: 'row', alignItems: 'center', marginVertical: 4 },
  round: { alignItems: 'center', justifyContent: 'center' },
  sign: { color: C.white, fontSize: 36, lineHeight: 42 },
  plusTen: { color: C.white, fontSize: 20, fontWeight: 'bold' },
  qty: { fontSize: 38, fontWeight: 'bold', color: C.text, minWidth: 84, textAlign: 'center' },

  // visitor
  input: { borderWidth: 1, borderColor: C.line, borderRadius: 16, padding: 14, fontSize: 20, marginBottom: 10, color: C.text, backgroundColor: C.white },
  optGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginVertical: 4 },
  option: { width: '48%', height: 92, borderRadius: 20, borderWidth: 3, alignItems: 'center', justifyContent: 'center', marginBottom: 10 },
  ringPage: { flexGrow: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  place: { width: '100%', padding: 14, borderRadius: 16, borderWidth: 2, borderColor: C.blue, marginTop: 8, alignItems: 'center' },
});

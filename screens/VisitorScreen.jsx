// VISITOR: the gate registers, the department head's phone rings
import React, { useEffect, useRef, useState } from 'react';
import { Animated, Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { C } from '../theme';
import { VISITOR_TYPES, DEPTS, typeOf, deptOf } from '../data';
import { s } from '../styles';
import { useLang } from '../i18n';
import { useData } from '../store';
import { NAVY, RED } from '../components/brand';

const ICON = {
  name: require('../assets/brand/f-name.png'),
  mobile: require('../assets/brand/f-mobile.png'),
  company: require('../assets/brand/f-company.png'),
  job: require('../assets/brand/f-job.png'),
  sales: require('../assets/brand/f-sales.png'),
  customer: require('../assets/brand/f-customer.png'),
  govt: require('../assets/brand/f-govt.png'),
  marketing: require('../assets/brand/f-marketing.png'),
  hr: require('../assets/brand/f-hr.png'),
  accounts: require('../assets/brand/f-accounts.png'),
  production: require('../assets/brand/f-production.png'),
  bell: require('../assets/brand/icon-bell.png'),
};
// white versions for selected choices
const WHITE = {
  job: require('../assets/brand/fw-job.png'),
  sales: require('../assets/brand/fw-sales.png'),
  customer: require('../assets/brand/fw-customer.png'),
  govt: require('../assets/brand/fw-govt.png'),
  marketing: require('../assets/brand/fw-marketing.png'),
  hr: require('../assets/brand/fw-hr.png'),
  accounts: require('../assets/brand/fw-accounts.png'),
  production: require('../assets/brand/fw-production.png'),
  check: require('../assets/brand/fw-check.png'),
};


export default function VisitorScreen({ role, switchRole }) {
  const { visits, addVisit } = useData();
  const [openId, setOpenId] = useState(null);
  const { t } = useLang();

  if (role !== 'gate') return <VisitList />;

  const visit = visits.find((v) => v.id === openId);
  if (visit) return <VisitStatus visit={visit} onNext={() => setOpenId(null)} switchRole={switchRole} />;
  return (
    <ScrollView style={v.page} contentContainerStyle={v.content} keyboardShouldPersistTaps="handled">
      <VisitForm onSubmit={(x) => setOpenId(addVisit(x))} />
      {/* earlier visitors: tap to see the approval */}
      {visits.length > 0 && <Text style={v.listTitle}>{t.form.recent}</Text>}
      {visits.map((x) => <VisitCard key={x.id} visit={x} onPress={() => setOpenId(x.id)} />)}
    </ScrollView>
  );
}

function VisitForm({ onSubmit }) {
  const { t } = useLang();
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [company, setCompany] = useState('');
  const [type, setType] = useState(null);
  const [dept, setDept] = useState(null);
  const ready = name.trim() && mobile.replace(/\D/g, '').length >= 10 && type && dept;

  return (
    <View>
      <Section step="1" title={t.form.details}>
        <Field icon="name" placeholder={t.name} value={name} onChangeText={setName} />
        <Field icon="mobile" placeholder={t.mobile} keyboardType="phone-pad" maxLength={14} value={mobile} onChangeText={setMobile} />
        <Field icon="company" placeholder={t.company} value={company} onChangeText={setCompany} />
      </Section>

      <Section step="2" title={t.form.purpose}>
        <View style={v.row}>
          {VISITOR_TYPES.map((x) => (
            <Option key={x.key} icon={x.key} label={t[x.key]} on={type === x.key} onPress={() => setType(x.key)} />
          ))}
        </View>
      </Section>

      <Section step="3" title={t.form.meet}>
        <View style={[v.row, { flexWrap: 'wrap' }]}>
          {DEPTS.map((d) => (
            <Person key={d.key} dept={d} on={dept === d.key} onPress={() => setDept(d.key)} />
          ))}
        </View>
      </Section>

      <TouchableOpacity
        accessibilityRole="button" disabled={!ready} style={[v.submit, !ready && v.submitOff]}
        onPress={() => onSubmit({ name: name.trim(), mobile, company: company.trim(), type, dept })}
      >
        <Image source={ICON.bell} style={v.submitIcon} />
        <Text style={v.submitText}>{t.form.notify}</Text>
      </TouchableOpacity>
    </View>
  );
}

function Section({ step, title, children }) {
  return (
    <View style={v.section}>
      <View style={v.heading}>
        <View style={v.step}><Text style={v.stepText}>{step}</Text></View>
        <Text style={v.headingText}>{title}</Text>
      </View>
      {children}
    </View>
  );
}

function Field({ icon, ...input }) {
  const [focus, setFocus] = useState(false);
  return (
    <View style={[v.field, focus && v.fieldFocus]}>
      <Image source={ICON[icon]} style={v.fieldIcon} />
      <TextInput
        {...input} style={v.input} placeholderTextColor="#8593ab" accessibilityLabel={input.placeholder}
        onFocus={() => setFocus(true)} onBlur={() => setFocus(false)}
      />
    </View>
  );
}

function Option({ icon, label, on, onPress }) {
  return (
    <TouchableOpacity accessibilityRole="button" accessibilityState={{ selected: on }} onPress={onPress} style={v.option}>
      <View style={[v.circle, on && v.circleOn]}>
        <Image source={on ? WHITE[icon] : ICON[icon]} style={v.circleIcon} />
      </View>
      <Text style={[v.optionText, on && v.optionTextOn]} numberOfLines={1}>{label}</Text>
    </TouchableOpacity>
  );
}

// A department with the name of its head
function Person({ dept, on, onPress }) {
  return (
    <View style={v.personCell}>
      <TouchableOpacity accessibilityRole="button" accessibilityState={{ selected: on }} onPress={onPress} style={[v.person, on && v.personOn]}>
        <View style={[v.square, on && v.squareOn]}>
          <Image source={on ? WHITE[dept.key] : ICON[dept.key]} style={v.squareIcon} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={v.personName} numberOfLines={1}>{dept.label}</Text>
          <Text style={v.personSub} numberOfLines={1}>{dept.head}</Text>
        </View>
        {on ? <View style={v.tick}><Image source={WHITE.check} style={v.tickIcon} /></View> : null}
      </TouchableOpacity>
    </View>
  );
}

// What the gate person sees: ringing, then approved with the waiting place
function VisitStatus({ visit, onNext, switchRole }) {
  const { t } = useLang();
  const ok = visit.status === 'approved';
  const color = ok ? '#12933f' : '#f59e0b';
  const head = deptOf(visit);

  // soft pulse behind the bell while the head's phone is ringing
  const pulse = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (ok) return undefined;
    const loop = Animated.loop(Animated.timing(pulse, { toValue: 1, duration: 1400, useNativeDriver: true }));
    loop.start();
    return () => loop.stop();
  }, [ok, pulse]);
  const halo = {
    opacity: pulse.interpolate({ inputRange: [0, 1], outputRange: [0.45, 0] }),
    transform: [{ scale: pulse.interpolate({ inputRange: [0, 1], outputRange: [1, 1.6] }) }],
  };

  return (
    <ScrollView style={v.page} contentContainerStyle={v.statusContent}>
      <View style={v.statusCard}>
        <View style={v.signal}>
          {!ok && <Animated.View style={[v.halo, { backgroundColor: color }, halo]} />}
          <View style={[v.signalCircle, { backgroundColor: color }]}>
            <Image source={ok ? WHITE.check : ICON.bell} style={v.signalIcon} />
          </View>
        </View>
        <Text style={v.statusTitle}>{ok ? t.status.done : t.status.waiting}</Text>
        <Text style={v.statusSub}>{head.head + (ok ? ' • ' + head.label : ' ' + t.status.sent)}</Text>

        <View style={v.steps}>
          {t.status.steps.map((label, i) => {
            const reached = i < 2 || ok;
            return (
              <View key={label} style={v.stepItem}>
                {i > 0 && <View style={[v.stepLine, reached && v.stepLineOn]} />}
                <View style={[v.dot, reached && v.dotOn]}>
                  {reached ? <Image source={WHITE.check} style={v.tickIcon} /> : null}
                </View>
                <Text style={[v.stepLabel, reached && v.stepLabelOn]}>{label}</Text>
              </View>
            );
          })}
        </View>

        {ok && (
          <View style={v.placeBox}>
            <Text style={v.personSub}>{t.status.wait}</Text>
            <Text style={v.placeText}>{visit.place}</Text>
          </View>
        )}
      </View>

      <VisitCard visit={visit} />

      {/* demo shortcut: open the department head's phone */}
      {!ok && (
        <TouchableOpacity accessibilityRole="button" onPress={() => switchRole('head')} style={v.submit}>
          <Image source={ICON.bell} style={v.submitIcon} />
          <Text style={v.submitText}>{t.status.open}</Text>
        </TouchableOpacity>
      )}
      <TouchableOpacity accessibilityRole="button" onPress={onNext} style={v.outline}>
        <Text style={v.outlineText}>+ {t.status.next}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

function VisitCard({ visit, onPress }) {
  const { t } = useLang();
  const ok = visit.status === 'approved';
  const color = ok ? '#12933f' : '#e08a00';
  return (
    <TouchableOpacity disabled={!onPress} onPress={onPress} style={v.visit}>
      <View style={[v.avatar, { backgroundColor: color }]}>
        <Text style={v.avatarText}>{visit.name.charAt(0).toUpperCase()}</Text>
      </View>
      <View style={{ flex: 1 }}>
        <Text style={v.personName}>{visit.name}</Text>
        <Text style={v.personSub}>{(visit.company ? visit.company + ' • ' : '') + t[visit.type] + ' • ' + visit.time}</Text>
        <Text style={v.personSub}>{deptOf(visit).head + (ok ? ' • ' + visit.place : '')}</Text>
      </View>
      <View style={[v.pill, { borderColor: color }]}>
        <Text style={[v.pillText, { color }]}>{ok ? t.form.approved : t.form.ringing}</Text>
      </View>
    </TouchableOpacity>
  );
}

function VisitList() {
  const { visits } = useData();
  const { t } = useLang();
  return (
    <ScrollView style={v.page} contentContainerStyle={v.content}>
      {visits.length === 0 && (
        <View style={v.empty}>
          <View style={v.emptyCircle}><Image source={ICON.name} style={v.emptyIcon} /></View>
          <Text style={v.emptyText}>{t.form.none}</Text>
        </View>
      )}
      {visits.map((x) => <VisitCard key={x.id} visit={x} />)}
    </ScrollView>
  );
}

const card = { backgroundColor: '#fff', borderRadius: 16, boxShadow: '0px 3px 12px rgba(11,35,80,0.09)' };

const v = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#f3f7fe' },
  content: { padding: 12, paddingBottom: 24 },
  section: { ...card, padding: 12, marginBottom: 10 },
  heading: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  step: { width: 20, height: 20, borderRadius: 10, backgroundColor: RED, alignItems: 'center', justifyContent: 'center', marginRight: 8 },
  stepText: { color: '#fff', fontSize: 11, fontWeight: '800' },
  headingText: { fontSize: 13.5, fontWeight: '800', color: NAVY },
  field: { flexDirection: 'row', alignItems: 'center', height: 42, marginBottom: 8, paddingHorizontal: 12, borderRadius: 11, borderWidth: 1, borderColor: '#dbe3f0', backgroundColor: '#f8faff' },
  fieldFocus: { borderColor: '#0b63d6', backgroundColor: '#fff' },
  fieldIcon: { width: 17, height: 17, marginRight: 10, opacity: 0.85 },
  input: { flex: 1, height: '100%', fontSize: 14, color: NAVY, outlineStyle: 'none' },
  row: { flexDirection: 'row', marginHorizontal: -3 },
  option: { flex: 1, alignItems: 'center', marginHorizontal: 3 },
  circle: { width: 46, height: 46, borderRadius: 23, backgroundColor: '#eaf0fb', alignItems: 'center', justifyContent: 'center' },
  circleOn: { backgroundColor: NAVY, boxShadow: '0px 4px 10px rgba(11,35,80,0.35)' },
  circleIcon: { width: 22, height: 22 },
  optionText: { fontSize: 11.5, color: '#64748b', marginTop: 5 },
  optionTextOn: { color: NAVY, fontWeight: '800' },
  personCell: { width: '50%', padding: 3 },
  person: { flexDirection: 'row', alignItems: 'center', padding: 8, borderRadius: 12, borderWidth: 1.5, borderColor: '#e3e9f4' },
  personOn: { borderColor: NAVY, backgroundColor: '#eef3fd' },
  square: { width: 34, height: 34, borderRadius: 10, backgroundColor: '#eaf0fb', alignItems: 'center', justifyContent: 'center', marginRight: 8 },
  squareOn: { backgroundColor: NAVY },
  squareIcon: { width: 17, height: 17 },
  personName: { fontSize: 13, fontWeight: '800', color: NAVY },
  personSub: { fontSize: 11, color: '#64748b', marginTop: 1 },
  tick: { position: 'absolute', top: -5, right: -5, width: 17, height: 17, borderRadius: 9, backgroundColor: '#12933f', alignItems: 'center', justifyContent: 'center' },
  tickIcon: { width: 10, height: 10 },
  submit: { height: 48, borderRadius: 13, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: NAVY, boxShadow: '0px 6px 14px rgba(11,35,80,0.3)' },
  submitOff: { backgroundColor: '#a9b6cf', boxShadow: 'none' },
  submitIcon: { width: 17, height: 17, marginRight: 9 },
  submitText: { color: '#fff', fontSize: 15, fontWeight: '800' },
  listTitle: { fontSize: 13.5, fontWeight: '800', color: NAVY, marginTop: 18, marginBottom: 8 },
  visit: { ...card, flexDirection: 'row', alignItems: 'center', padding: 10, marginBottom: 8 },
  avatar: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  avatarText: { color: '#fff', fontSize: 17, fontWeight: '800' },
  pill: { borderWidth: 1, borderRadius: 10, paddingHorizontal: 8, paddingVertical: 3, marginLeft: 6 },
  pillText: { fontSize: 11, fontWeight: '800' },
  empty: { alignItems: 'center', marginTop: 60 },
  emptyCircle: { width: 76, height: 76, borderRadius: 38, backgroundColor: '#e4ecfa', alignItems: 'center', justifyContent: 'center' },
  emptyIcon: { width: 34, height: 34, opacity: 0.6 },
  emptyText: { marginTop: 12, fontSize: 14, color: '#64748b' },
  statusContent: { flexGrow: 1, justifyContent: 'center', padding: 14 },
  statusCard: { ...card, alignItems: 'center', paddingVertical: 22, paddingHorizontal: 14, marginBottom: 10 },
  signal: { width: 108, height: 108, alignItems: 'center', justifyContent: 'center' },
  halo: { position: 'absolute', width: 68, height: 68, borderRadius: 34 },
  signalCircle: { width: 68, height: 68, borderRadius: 34, alignItems: 'center', justifyContent: 'center' },
  signalIcon: { width: 32, height: 32 },
  statusTitle: { fontSize: 19, fontWeight: '800', color: NAVY, textAlign: 'center' },
  statusSub: { fontSize: 13, color: '#64748b', marginTop: 4, textAlign: 'center' },
  steps: { flexDirection: 'row', alignSelf: 'stretch', marginTop: 20 },
  stepItem: { flex: 1, alignItems: 'center' },
  stepLine: { position: 'absolute', top: 10, left: '-50%', right: '50%', marginHorizontal: 11, height: 2, backgroundColor: '#dbe3f0' },
  stepLineOn: { backgroundColor: '#12933f' },
  dot: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: '#dbe3f0', backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  dotOn: { backgroundColor: '#12933f', borderColor: '#12933f' },
  stepLabel: { fontSize: 11, color: '#94a3b8', marginTop: 5 },
  stepLabelOn: { color: NAVY, fontWeight: '700' },
  placeBox: { alignSelf: 'stretch', alignItems: 'center', marginTop: 16, padding: 10, borderRadius: 12, backgroundColor: '#e9f8ef' },
  placeText: { fontSize: 16, fontWeight: '800', color: '#0f7a39', marginTop: 2 },
  outline: { height: 46, marginTop: 10, borderRadius: 13, borderWidth: 1.5, borderColor: NAVY, alignItems: 'center', justifyContent: 'center' },
  outlineText: { color: NAVY, fontSize: 14.5, fontWeight: '800' },
});

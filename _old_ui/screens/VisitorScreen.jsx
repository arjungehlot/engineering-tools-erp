// VISITOR: the gate registers, the department head's phone rings
import React, { useState } from 'react';
import { ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { C } from '../theme';
import { VISITOR_TYPES, DEPTS, typeOf, deptOf } from '../data';
import { s } from '../styles';
import { useLang } from '../i18n';
import { useData } from '../store';
import { Btn } from '../components/ui';

export default function VisitorScreen({ role, switchRole }) {
  const { visits, addVisit } = useData();
  const [openId, setOpenId] = useState(null);

  if (role !== 'gate') return <VisitList />;

  const visit = visits.find((v) => v.id === openId);
  if (visit) return <VisitStatus visit={visit} onNext={() => setOpenId(null)} switchRole={switchRole} />;
  return (
    <ScrollView style={s.page} keyboardShouldPersistTaps="handled">
      <VisitForm onSubmit={(v) => setOpenId(addVisit(v))} />
      {/* earlier visitors: tap to see the approval */}
      {visits.map((v) => <VisitCard key={v.id} visit={v} onPress={() => setOpenId(v.id)} />)}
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
  const input = { style: s.input, placeholderTextColor: C.sub };

  return (
    <View style={{ padding: 14 }}>
      <TextInput {...input} placeholder={'👤 ' + t.name} value={name} onChangeText={setName} />
      <TextInput {...input} placeholder={'📱 ' + t.mobile} keyboardType="phone-pad" maxLength={14} value={mobile} onChangeText={setMobile} />
      <TextInput {...input} placeholder={'🏢 ' + t.company} value={company} onChangeText={setCompany} />
      <View style={s.optGrid}>
        {VISITOR_TYPES.map((x) => (
          <Option key={x.key} icon={x.icon} label={t[x.key]} color={C.blue} on={type === x.key} onPress={() => setType(x.key)} />
        ))}
      </View>
      <View style={s.optGrid}>
        {DEPTS.map((d) => (
          <Option key={d.key} icon={d.icon} label={d.label} color={C.yellow} on={dept === d.key} onPress={() => setDept(d.key)} />
        ))}
      </View>
      <Btn
        icon="✔️" label={t.done} color={C.green} disabled={!ready} style={{ marginHorizontal: 0 }}
        onPress={() => onSubmit({ name: name.trim(), mobile, company: company.trim(), type, dept })}
      />
    </View>
  );
}

function Option({ icon, label, color, on, onPress }) {
  return (
    <TouchableOpacity
      accessibilityRole="button" onPress={onPress}
      style={[s.option, { borderColor: color, backgroundColor: on ? color : C.white }]}
    >
      <Text style={{ fontSize: 34 }}>{icon}</Text>
      <Text style={{ fontSize: 19, fontWeight: 'bold', color: on ? C.white : C.text }}>{label}</Text>
    </TouchableOpacity>
  );
}

// What the gate person sees: ringing, then approved with the waiting place
function VisitStatus({ visit, onNext, switchRole }) {
  const ok = visit.status === 'approved';
  return (
    <View style={s.center}>
      <Text style={s.huge}>{ok ? '✅' : '🔔'}</Text>
      <Text style={s.bigName}>{typeOf(visit).icon} {visit.name}</Text>
      <Text style={s.hint}>{deptOf(visit).icon} {deptOf(visit).head}</Text>
      {ok && <Text style={s.bigName}>📍 {visit.place}</Text>}
      {/* demo shortcut: open the department head's phone */}
      {!ok && <Btn icon="📞 👉" color={C.red} onPress={() => switchRole('head')} style={{ width: '90%' }} />}
      <Btn icon="➡️" color={C.blue} onPress={onNext} style={{ width: '90%' }} />
    </View>
  );
}

function VisitCard({ visit, onPress }) {
  const ok = visit.status === 'approved';
  return (
    <TouchableOpacity disabled={!onPress} onPress={onPress} style={[s.card, { borderColor: ok ? C.green : C.yellow }]}>
      <Text style={s.name}>{ok ? '✅' : '🔔'} {visit.name}</Text>
      <Text style={s.sub}>{typeOf(visit).icon} {visit.company || '—'}   🕐 {visit.time}</Text>
      <Text style={s.sub}>{deptOf(visit).icon} {deptOf(visit).head}</Text>
      {ok && <Text style={s.info}>📍 {visit.place}</Text>}
    </TouchableOpacity>
  );
}

function VisitList() {
  const { visits } = useData();
  return (
    <ScrollView style={s.page}>
      {visits.length === 0 && <Text style={s.empty}>🧑‍💼 0</Text>}
      {visits.map((v) => <VisitCard key={v.id} visit={v} />)}
    </ScrollView>
  );
}


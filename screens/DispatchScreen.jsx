// DISPATCH: packing, invoice, porter, delivered
import React, { useState } from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { C } from '../theme';
import { s } from '../styles';
import { useLang } from '../i18n';
import { useData } from '../store';
import { Btn, Row, BackRow } from '../components/ui';
import { PRODUCT_PHOTO } from '../photos';

const DISPATCH_STEPS = [
  { key: 'pack', icon: '📋', who: '📦' },
  { key: 'invoice', icon: '🧾', who: '🧮' },
  { key: 'porter', icon: '🚛', who: '🧮' },
  { key: 'delivered', icon: '✅', who: '🧑' },
];
const LAST = DISPATCH_STEPS.length - 1;

export default function DispatchScreen() {
  const { t, sayDone } = useLang();
  const { dispatches, patchDispatch } = useData();
  const [openId, setOpenId] = useState(null);
  const d = dispatches.find((x) => x.id === openId);

  if (!d) {
    return (
      <ScrollView style={s.page}>
        {dispatches.map((x) => (
          <TouchableOpacity
            key={x.id} accessibilityRole="button" onPress={() => setOpenId(x.id)}
            style={[s.card, { borderColor: x.damage ? C.red : x.step === LAST ? C.green : C.yellow }]}
          >
            <Row
              photo={PRODUCT_PHOTO[x.product]} icon="📦" title={x.customer}
              lines={[x.product + ' × ' + x.qty, (x.damage ? '💥' : DISPATCH_STEPS[x.step].icon) + ' ' + t[DISPATCH_STEPS[x.step].key]]}
            />
          </TouchableOpacity>
        ))}
      </ScrollView>
    );
  }

  const advance = () => {
    patchDispatch(d.id, { step: d.step + 1 });
    if (d.step + 1 === LAST) sayDone();
  };

  return (
    <View style={s.page}>
      <ScrollView>
        <View style={s.card}>
          <Row photo={PRODUCT_PHOTO[d.product]} icon="📦" title={d.customer} lines={[d.product + ' × ' + d.qty]} size={72} />
        </View>
        {DISPATCH_STEPS.map((st, i) => {
          const reached = i <= d.step;
          const color = !reached ? C.line : d.damage && i === LAST ? C.red : C.green;
          return (
            <View key={st.key} style={[s.step, { borderColor: color, opacity: reached ? 1 : 0.4 }]}>
              <Text style={s.stepIcon}>{i < d.step ? '✅' : d.damage && i === LAST ? '💥' : st.icon}</Text>
              <Text style={s.name}>{t[st.key]}</Text>
              <Text style={s.stepIcon}>{st.who}</Text>
            </View>
          );
        })}
        {d.step >= 2 && (
          <View style={s.porter}>
            <Text style={s.sub}>🧑 Raju Singh   📱 98xxxxxx21   🚛 HR 55 AB 1234</Text>
          </View>
        )}
        {/* damage report goes to Accounts */}
        {d.damage && <View style={s.alert}><Text style={s.stepIcon}>💥 → 🧮 🔔</Text></View>}
      </ScrollView>
      {d.step < LAST ? (
        <Btn icon="➡️" color={C.green} onPress={advance} />
      ) : (
        <Btn icon="💥" color={d.damage ? C.red : C.grey} onPress={() => patchDispatch(d.id, { damage: !d.damage })} />
      )}
      <BackRow onPress={() => setOpenId(null)} />
    </View>
  );
}

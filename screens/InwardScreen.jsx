// INWARD: count first, then check damage and bin
import React, { useState } from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { C } from '../theme';
import { PO_LINES } from '../data';
import { s } from '../styles';
import { useLang } from '../i18n';
import { useData } from '../store';
import { Btn, Stepper } from '../components/ui';

export default function InwardScreen() {
  const { t, sayDone } = useLang();
  const { items, po, nextBin, receive } = useData();
  const [phase, setPhase] = useState('count'); // count | check | done
  const [counts, setCounts] = useState({});
  const [damaged, setDamaged] = useState({});
  const [newBin, setNewBin] = useState({});

  if (phase === 'done') {
    return (
      <View style={s.center}>
        <Text style={s.huge}>✅</Text>
        <Text style={s.hint}>📲 → 🏭</Text>
        <Btn
          icon="➡️" color={C.blue} style={{ width: '90%' }}
          onPress={() => { setCounts({}); setDamaged({}); setNewBin({}); setPhase('count'); }}
        />
      </View>
    );
  }

  const lines = PO_LINES.map((line) => {
    const it = items.find((x) => x.id === line.id);
    const count = counts[line.id] || 0;
    const bad = Math.min(damaged[line.id] || 0, count);
    // Short is worked out from the invoice. It is not in the physical count, so it is not deducted again.
    const good = count - bad;
    const overflow = good > it.cap - it.stock;
    return {
      ...line, it, count, bad, good, overflow,
      diff: count - line.invoiceQty,
      bin: overflow ? newBin[line.id] : null,
    };
  });

  const ready = phase === 'count' ? lines.some((l) => l.count > 0) : lines.every((l) => !l.overflow || l.bin);

  const next = () => {
    sayDone();
    if (phase === 'count') { setPhase('check'); return; }
    receive(lines.map((l) => ({ id: l.id, good: l.good, newBin: l.bin })));
    setPhase('done');
  };

  return (
    <View style={s.page}>
      <Text style={s.phase}>{phase === 'count' ? '🔢' : '🔍'} PO-{po.no} {po.arrived ? '🚪✅' : '🚪⏳'}</Text>
      <ScrollView>
        {lines.map((l) => (
          <View key={l.id} style={s.card}>
            <Text style={{ fontSize: 50 }}>{l.it.photo}</Text>
            <Text style={s.name}>{l.it.name}</Text>
            <Text style={s.info}>🧾 {l.invoiceQty}{phase === 'check' ? '   🔢 ' + l.count : ''}</Text>
            {phase === 'count' ? (
              <Stepper value={l.count} color={C.blue} onChange={(v) => setCounts({ ...counts, [l.id]: v })} />
            ) : (
              <>
                {l.diff !== 0 && (
                  <Text style={[s.info, { color: C.red, fontWeight: 'bold' }]}>
                    {l.diff < 0 ? '📉 ' + -l.diff : '📈 +' + l.diff}
                  </Text>
                )}
                <Text style={{ fontSize: 30 }}>💥</Text>
                <Stepper value={l.bad} max={l.count} color={C.red} onChange={(v) => setDamaged({ ...damaged, [l.id]: v })} />
                <Text style={s.good}>✅ {l.good}</Text>
                {l.overflow && !l.bin ? (
                  <View style={[s.box, { backgroundColor: '#fdecea' }]}>
                    <Text style={[s.boxText, { color: C.red }]}>🚫 {l.it.binNo}</Text>
                    <TouchableOpacity
                      accessibilityRole="button" style={s.newBin}
                      onPress={() => setNewBin({ ...newBin, [l.id]: nextBin(l.it.binNo) })}
                    >
                      <Text style={{ color: C.white, fontSize: 26 }}>➕ 📦 🖨️</Text>
                    </TouchableOpacity>
                  </View>
                ) : (
                  <View style={[s.box, { backgroundColor: '#e8f5e9' }]}>
                    <Text style={s.boxText}>📦 {l.bin || l.it.binNo}</Text>
                  </View>
                )}
              </>
            )}
          </View>
        ))}
      </ScrollView>
      <View style={s.row}>
        {phase === 'check' && <Btn icon="🔢" color={C.blue} onPress={() => setPhase('count')} style={{ width: 100 }} />}
        <Btn icon="✔️" label={t.done} color={C.green} disabled={!ready} onPress={next} style={{ flex: 1 }} />
      </View>
    </View>
  );
}

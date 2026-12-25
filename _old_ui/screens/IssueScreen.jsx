// ISSUE: scan a bin, see stock and history, issue material
import React, { useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { C } from '../theme';
import { s } from '../styles';
import { useLang } from '../i18n';
import { useData } from '../store';
import { Btn, Tile, Stepper, BackRow } from '../components/ui';

export default function IssueScreen({ role }) {
  const { t, sayDone } = useLang();
  const { items, history, issueStock } = useData();
  const [binNo, setBinNo] = useState(null);
  const [qty, setQty] = useState(1);
  const isAdmin = role === 'admin';
  const bin = items.find((i) => i.binNo === binNo);

  // Scan a bin (in the demo, tap a bin)
  if (!bin) {
    return (
      <ScrollView style={s.page}>
        <Text style={s.scan}>🔳</Text>
        <View style={s.grid}>
          {items.map((it) => (
            <Tile
              key={it.binNo} icon={it.photo} label={it.binNo} color={C.blue} height={130}
              badge={it.stock < it.min ? '⚠️' : null}
              onPress={() => { setBinNo(it.binNo); setQty(1); }}
            />
          ))}
        </View>
      </ScrollView>
    );
  }

  const low = bin.stock < bin.min;
  const rows = [...(history[binNo] || [])].reverse(); // newest first

  return (
    <View style={s.page}>
      <View style={s.card}>
        <Text style={s.name}>{bin.photo} {bin.name}</Text>
        <Text style={s.info}>📦 {bin.binNo}</Text>
        <Text style={[s.stock, low && { color: C.red }]}>{low ? '⚠️ ' : ''}{bin.stock}</Text>
      </View>

      {/* Both roles see date, quantity and supplier. Only the admin sees who issued. */}
      <ScrollView style={{ flex: 1 }}>
        {rows.map((h, i) => (
          <View key={rows.length - i} style={[s.hRow, { backgroundColor: h.type === 'in' ? '#e8f5e9' : '#fff3e0' }]}>
            <Text style={{ fontSize: 32, marginRight: 12 }}>{h.type === 'in' ? '⬇️' : '⬆️'}</Text>
            <View>
              <Text style={s.hText}>{h.date}   {h.qty}</Text>
              {h.type === 'in' && <Text style={s.sub}>🏭 {h.supplier}</Text>}
              {h.type === 'out' && isAdmin && <Text style={s.sub}>👤 {h.issuedBy}</Text>}
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Only the store person can issue */}
      {!isAdmin && (
        <View style={{ alignItems: 'center' }}>
          <Stepper value={bin.stock ? qty : 0} min={bin.stock ? 1 : 0} max={bin.stock} color={C.blue} onChange={setQty} big />
          <Btn
            icon="✔️" label={t.done} color={C.green} disabled={bin.stock === 0} style={{ width: '94%' }}
            onPress={() => { if (issueStock(binNo, qty)) { sayDone(); setQty(1); } }}
          />
        </View>
      )}
      <BackRow onPress={() => setBinNo(null)} />
    </View>
  );
}

// ISSUE: scan a bin, see stock and history, issue material
import React, { useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { C } from '../theme';
import { s } from '../styles';
import { useLang } from '../i18n';
import { useData } from '../store';
import { Btn, Tile, Row, Stepper, BackRow } from '../components/ui';
import { ITEM_PHOTO } from '../photos';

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
              key={it.binNo} icon={it.photo} label={it.binNo} sub={it.name + ' • ' + it.stock} color={C.blue}
              photo={ITEM_PHOTO[it.name]} cols={2} height={128}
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
        <Row
          photo={ITEM_PHOTO[bin.name]} icon={bin.photo} color={C.blue} size={72}
          title={bin.name} lines={['📦 ' + bin.binNo]}
          right={<Text style={[s.stock, low && { color: C.red }]}>{low ? '⚠️ ' : ''}{bin.stock}</Text>}
        />
      </View>

      {/* Both roles see date, quantity and supplier. Only the admin sees who issued. */}
      <ScrollView style={{ flex: 1 }}>
        {rows.map((h, i) => (
          <View key={rows.length - i} style={[s.hRow, { backgroundColor: h.type === 'in' ? C.softGreen : C.softYellow }]}>
            <Text style={{ fontSize: 18, marginRight: 10 }}>{h.type === 'in' ? '⬇️' : '⬆️'}</Text>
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
            icon="✔️" label={t.done} color={C.green} disabled={bin.stock === 0} style={{ alignSelf: 'stretch', marginHorizontal: 10 }}
            onPress={() => { if (issueStock(binNo, qty)) { sayDone(); setQty(1); } }}
          />
        </View>
      )}
      <BackRow onPress={() => setBinNo(null)} />
    </View>
  );
}

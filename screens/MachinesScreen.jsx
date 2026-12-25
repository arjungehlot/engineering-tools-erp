// MACHINES: scan QR, service history, repeat problem alert
import React, { useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { C } from '../theme';
import { MACHINES } from '../data';
import { s } from '../styles';
import { Tile, Row, BackRow } from '../components/ui';
import { MACHINE_PHOTO } from '../photos';

// Same problem fixed with the same part more than twice = poor part quality
const repeatPart = (history) => {
  const count = {};
  const hit = history.find((h) => {
    const k = h.problem + '|' + h.part;
    count[k] = (count[k] || 0) + 1;
    return count[k] > 2;
  });
  return hit ? hit.part : null;
};

export default function MachinesScreen() {
  const [machine, setMachine] = useState(null);

  if (!machine) {
    return (
      <ScrollView style={s.page}>
        <Text style={s.scan}>🔳</Text>
        <View style={s.grid}>
          {MACHINES.map((m) => (
            <Tile
              key={m.id} icon={m.icon} label={m.name} sub={'🔧 ' + m.due} color={C.blue}
              photo={MACHINE_PHOTO[m.name]} cols={2} height={128} onPress={() => setMachine(m)}
            />
          ))}
        </View>
      </ScrollView>
    );
  }

  const bad = repeatPart(machine.history);
  return (
    <View style={s.page}>
      <ScrollView>
        <View style={s.card}>
          <Row
            photo={MACHINE_PHOTO[machine.name]} icon={machine.icon} color={C.blue} size={84} title={machine.name}
            lines={['🏭 ' + machine.supplier, '🛒 ' + machine.bought + '   🔧 ' + machine.due]}
          />
        </View>
        {bad && (
          <View style={s.alert}>
            <Text style={s.alertText}>🚨 {bad}</Text>
            <Text style={{ fontSize: 16 }}>🔁 ❌ ⭐⬇️</Text>
          </View>
        )}
        {machine.history.length === 0 && <Text style={s.empty}>✨</Text>}
        {machine.history.map((h, i) => (
          <View key={i} style={s.service}>
            <Text style={s.sub}>{h.date}</Text>
            <Text style={s.hText}>{h.problem}</Text>
            <Text style={s.sub}>🔩 {h.part}</Text>
          </View>
        ))}
      </ScrollView>
      <BackRow onPress={() => setMachine(null)} />
    </View>
  );
}

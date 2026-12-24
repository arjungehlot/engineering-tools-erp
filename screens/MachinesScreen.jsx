// MACHINES: scan QR, service history, repeat problem alert
import React, { useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { C } from '../theme';
import { MACHINES } from '../data';
import { s } from '../styles';
import { Tile, BackRow } from '../components/ui';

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
            <Tile key={m.id} icon={m.icon} label={m.name} color={C.blue} height={130} onPress={() => setMachine(m)} />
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
          <Text style={{ fontSize: 50 }}>{machine.icon}</Text>
          <Text style={s.name}>{machine.name}</Text>
          <Text style={s.sub}>🏭 {machine.supplier}</Text>
          <Text style={s.sub}>🛒 {machine.bought}   🔧 {machine.due}</Text>
        </View>
        {bad && (
          <View style={s.alert}>
            <Text style={s.alertText}>🚨 {bad}</Text>
            <Text style={{ fontSize: 28 }}>🔁 ❌ ⭐⬇️</Text>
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

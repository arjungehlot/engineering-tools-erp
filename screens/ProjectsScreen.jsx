// PROJECTS: tasks, sub-tasks, outsourced job work
import React, { useState } from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { C } from '../theme';
import { PROJECT } from '../data';
import { s } from '../styles';
import { Row } from '../components/ui';
import { PHOTOS } from '../photos';

const TASK_LOOK = {
  done: { icon: '✅', color: C.green },
  doing: { icon: '🔄', color: C.yellow },
  todo: { icon: '⏳', color: C.grey },
};

export default function ProjectsScreen() {
  const [open, setOpen] = useState({ t2: true });
  const { name, tasks } = PROJECT;
  const doneCount = tasks.filter((x) => x.status === 'done').length;

  return (
    <ScrollView style={s.page}>
      <View style={s.card}>
        <Row photo={PHOTOS.projects} icon="📊" title={name} lines={[doneCount + ' / ' + tasks.length + ' ✅']} />
        <View style={[s.bar, { width: '100%' }]}>
          <View style={[s.fill, { width: Math.round((doneCount / tasks.length) * 100) + '%', backgroundColor: C.green }]} />
        </View>
      </View>
      {tasks.map((x) => (
        <View key={x.id}>
          <TouchableOpacity
            accessibilityRole="button"
            style={[s.step, { borderColor: TASK_LOOK[x.status].color, justifyContent: 'flex-start' }]}
            onPress={() => setOpen({ ...open, [x.id]: !open[x.id] })}
          >
            <Text style={{ fontSize: 20, marginRight: 10 }}>{TASK_LOOK[x.status].icon}</Text>
            <View style={{ flex: 1 }}>
              <Text style={s.hText}>{x.name}</Text>
              <Text style={s.sub}>👤 {x.owner}   📅 {x.due}</Text>
              {x.dependsOn && <Text style={s.sub}>🔗 {tasks.find((y) => y.id === x.dependsOn).name}</Text>}
            </View>
            {x.subs.length > 0 && <Text style={{ fontSize: 16 }}>{open[x.id] ? '🔼' : '🔽'}</Text>}
          </TouchableOpacity>
          {open[x.id] && x.subs.map((sub) => (
            <View key={sub.id} style={[s.subTask, { borderColor: TASK_LOOK[sub.status].color }]}>
              <Text style={s.hText}>{TASK_LOOK[sub.status].icon} {sub.name}</Text>
              <Text style={s.sub}>{sub.type === 'inhouse' ? '🏭' : '🚚 ' + sub.provider}</Text>
              {sub.type === 'outsourced' && (
                <Text style={s.sub}>📦 {sub.material === 'sent' ? '✅' : '❌'}   📅 {sub.expected}</Text>
              )}
            </View>
          ))}
        </View>
      ))}
    </ScrollView>
  );
}

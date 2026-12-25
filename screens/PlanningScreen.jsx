// PLANNING: priority, hold with WIP bin, resume, finish
import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import { C } from '../theme';
import { s } from '../styles';
import { useLang } from '../i18n';
import { useData } from '../store';
import { Btn, Row } from '../components/ui';
import { PRODUCT_PHOTO } from '../photos';

const JOB_LOOK = {
  running: { icon: '▶️', color: C.green },
  hold: { icon: '⏸️', color: C.yellow },
  queued: { icon: '⏳', color: C.grey },
  done: { icon: '✅', color: C.blue },
};
const jobRank = (j) => (j.status === 'done' ? 2 : j.priority === 'high' ? 0 : 1);

export default function PlanningScreen() {
  const { sayDone } = useLang();
  const { jobs, machineBusy, startJob, addUrgent, finishJob } = useData();
  const sorted = [...jobs].sort((a, b) => jobRank(a) - jobRank(b));
  const urgentRunning = jobs.some((j) => j.priority === 'high' && j.status === 'running');

  return (
    <View style={s.page}>
      <ScrollView>
        {sorted.map((j) => {
          const look = JOB_LOOK[j.status];
          const busy = machineBusy(j.machine);
          return (
            <View key={j.id} style={[s.card, { borderLeftWidth: 4, borderLeftColor: look.color }]}>
              <Row
                photo={PRODUCT_PHOTO[j.product]} icon="⚙️" title={j.product + ' × ' + j.qty}
                lines={['🏢 ' + j.customer, '⚙️ ' + j.machine + '   ⏱️ ' + j.hours + 'h']}
                right={<Text style={s.stepIcon}>{look.icon}{j.priority === 'high' ? ' 🔥' : ''}</Text>}
              />
              <Text style={[s.sub, { color: C.text, marginTop: 6 }]}>{j.route.join(' → ')}</Text>
              <View style={s.bar}>
                <View style={[s.fill, { width: j.done + '%', backgroundColor: look.color }]} />
              </View>
              {j.status === 'hold' && (
                <View style={s.wip}>
                  <Text style={s.hText}>📦 {j.wip}</Text>
                  <Text style={s.sub}>{j.done}%</Text>
                </View>
              )}
              {j.status === 'running' && (
                <Btn icon="✔️" color={C.green} style={s.jobBtn} onPress={() => { finishJob(j); sayDone(); }} />
              )}
              {/* start or resume, only when the machine is free */}
              {(j.status === 'hold' || j.status === 'queued') && (
                <Btn icon={busy ? '🔒' : '▶️'} color={C.blue} disabled={busy} style={s.jobBtn} onPress={() => startJob(j)} />
              )}
            </View>
          );
        })}
      </ScrollView>
      {!urgentRunning && <Btn icon="🔥 ➕" color={C.red} onPress={addUrgent} />}
    </View>
  );
}

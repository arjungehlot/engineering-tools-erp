// TICKETS: engineer day start, then Start, Reached, Submit
import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import { C } from '../theme';
import { ENGINEER, clock } from '../data';
import { s } from '../styles';
import { useLang } from '../i18n';
import { useData } from '../store';
import { Btn, Row, Photo } from '../components/ui';
import { PHOTOS, MACHINE_PHOTO } from '../photos';

const TICKET_BTN = {
  new: { icon: '▶️', color: C.blue },
  going: { icon: '📍', color: C.yellow },
  reached: { icon: '✔️', color: C.green },
};

export default function TicketsScreen({ role }) {
  const { sayDone } = useLang();
  const { dayStart, startDay, tickets, advanceTicket } = useData();
  const isAdmin = role === 'admin';
  const list = isAdmin ? tickets : tickets.filter((x) => x.engineer === ENGINEER);

  if (!isAdmin && !dayStart) {
    return (
      <View style={s.center}>
        <Photo source={PHOTOS.tickets} icon="🛠️" iconSize={40} style={{ alignSelf: 'stretch', height: 180, borderRadius: 16, marginBottom: 10 }} />
        <Text style={s.hint}>🌅 {clock()}</Text>
        <Btn icon="▶️" color={C.green} onPress={startDay} style={s.dayBtn} />
      </View>
    );
  }

  return (
    <ScrollView style={s.page}>
      {dayStart && <Text style={[s.hint, { textAlign: 'center' }]}>👤 {ENGINEER}   🌅 {dayStart}</Text>}
      {list.map((x) => (
        <View key={x.id} style={s.card}>
          <Row
            photo={MACHINE_PHOTO[x.machine]} icon="⚙️" color={C.blue} title={x.customer}
            lines={[x.machine + ' ' + x.issue, isAdmin && '👤 ' + x.engineer]}
          />
          <View style={[s.row, { marginTop: 8 }]}>
            {x.times.going && <Text style={s.time}>▶️ {x.times.going}</Text>}
            {x.times.reached && <Text style={s.time}>📍 {x.times.reached}</Text>}
            {x.times.done && <Text style={s.time}>✅ {x.times.done}</Text>}
          </View>
          {!isAdmin && x.status !== 'done' && (
            <Btn
              {...TICKET_BTN[x.status]} style={s.wide}
              onPress={() => { if (advanceTicket(x) === 'done') sayDone(); }}
            />
          )}
        </View>
      ))}
    </ScrollView>
  );
}

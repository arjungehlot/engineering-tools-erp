import React, { useEffect, useRef, useState } from 'react';
import { Animated, Modal, ScrollView, Text, TouchableOpacity, Vibration, View } from 'react-native';
import { C } from '../theme';
import { PLACES, typeOf, deptOf } from '../data';
import { s } from '../styles';
import { Btn } from './ui';

// Full-screen call style alert. Keeps ringing until accepted. ⏳ stops it for 10 seconds.
export default function RingingOverlay({ visit, onAccept, onLater }) {
  const pulse = useRef(new Animated.Value(1)).current;
  const [seconds, setSeconds] = useState(0);
  const [place, setPlace] = useState(PLACES[0]);
  const id = visit ? visit.id : null;

  useEffect(() => {
    if (!id) return undefined;
    setSeconds(0);
    setPlace(PLACES[0]);
    const loop = Animated.loop(Animated.sequence([
      Animated.timing(pulse, { toValue: 1.15, duration: 600, useNativeDriver: true }),
      Animated.timing(pulse, { toValue: 1, duration: 600, useNativeDriver: true }),
    ]));
    loop.start();
    Vibration.vibrate([0, 800, 600], true);
    const timer = setInterval(() => setSeconds((x) => x + 1), 1000);
    return () => { loop.stop(); Vibration.cancel(); clearInterval(timer); };
  }, [id]);

  if (!visit) return null;
  return (
    <Modal visible animationType="slide" onRequestClose={onLater}>
      <ScrollView style={s.page} contentContainerStyle={s.ringPage}>
        <Animated.Text style={{ fontSize: 100, transform: [{ scale: pulse }] }}>🔔</Animated.Text>
        <Text style={s.hint}>{deptOf(visit).label} • {deptOf(visit).head}</Text>
        <Text style={s.bigName}>{typeOf(visit).icon} {visit.name}</Text>
        <Text style={s.hint}>{visit.company ? visit.company + '   ' : ''}⏱️ {seconds}s</Text>
        <Text style={{ fontSize: 36, marginTop: 14 }}>📍</Text>
        {PLACES.map((p) => (
          <TouchableOpacity
            key={p} accessibilityRole="button" onPress={() => setPlace(p)}
            style={[s.place, { backgroundColor: place === p ? C.blue : C.white }]}
          >
            <Text style={{ color: place === p ? C.white : C.blue, fontSize: 18 }}>{p}</Text>
          </TouchableOpacity>
        ))}
        <View style={[s.around, { width: '100%' }]}>
          <Btn icon="⏳" color={C.red} onPress={onLater} style={s.call} />
          <Btn icon="📞" color={C.green} onPress={() => onAccept(place)} style={s.call} />
        </View>
      </ScrollView>
    </Modal>
  );
}

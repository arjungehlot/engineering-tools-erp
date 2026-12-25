// GATE: scan PO, then photo of invoice, vehicle, driver
import React, { useState } from 'react';
import { Text, View } from 'react-native';
import { C } from '../theme';
import { s } from '../styles';
import { useLang } from '../i18n';
import { useData } from '../store';
import { Btn, Photo } from '../components/ui';
import { PHOTOS } from '../photos';

const GATE_STEPS = [
  { key: 'invoice', icon: '🧾' },
  { key: 'vehicle', icon: '🚚' },
  { key: 'driver', icon: '🧑' },
];

export default function GateScreen() {
  const { t, sayDone } = useLang();
  const { po, gateDone } = useData();
  const [scanned, setScanned] = useState(false);
  const [step, setStep] = useState(0);
  const [taken, setTaken] = useState(false);
  const [handwritten, setHandwritten] = useState(false);

  // Entry finished: waiting for the store to receive the material
  if (po.arrived) {
    return (
      <View style={s.center}>
        <Text style={s.huge}>✅</Text>
        <Text style={s.hint}>PO-{po.no}</Text>
        <Text style={s.hint}>🔔 → 📦</Text>
      </View>
    );
  }

  if (!scanned) {
    return (
      <View style={s.center}>
        <Photo source={PHOTOS.delivery} icon="🚚" iconSize={40} style={{ alignSelf: 'stretch', height: 180, borderRadius: 16, marginBottom: 10 }} />
        <Btn icon="🔳" color={C.blue} onPress={() => setScanned(true)} style={{ alignSelf: 'stretch', height: 60 }} />
        <Text style={s.hint}>PO-{po.no}</Text>
      </View>
    );
  }

  const cur = GATE_STEPS[step];
  const next = () => {
    sayDone();
    setTaken(false);
    if (step + 1 < GATE_STEPS.length) setStep(step + 1);
    else gateDone();
  };

  return (
    <View style={s.page}>
      <View style={s.around}>
        {GATE_STEPS.map((x, i) => (
          <Text key={x.key} style={{ fontSize: 24, opacity: i > step ? 0.3 : 1 }}>{i < step ? '✅' : x.icon}</Text>
        ))}
      </View>
      <View style={s.photoBox}>
        <Text style={{ fontSize: taken ? 56 : 40 }}>{taken ? '🖼️' : cur.icon}</Text>
      </View>
      {taken ? (
        <View style={s.row}>
          <Btn icon="🔄" color={C.red} onPress={() => setTaken(false)} style={s.half} />
          <Btn icon="✔️" label={t.done} color={C.green} onPress={next} style={s.half} />
        </View>
      ) : (
        <View style={s.row}>
          {cur.key === 'invoice' && (
            <Btn icon="✍️" color={handwritten ? C.yellow : C.grey} onPress={() => setHandwritten(!handwritten)} style={s.half} />
          )}
          <Btn icon="📷" label={t[cur.key]} color={C.blue} onPress={() => setTaken(true)} style={s.half} />
        </View>
      )}
    </View>
  );
}

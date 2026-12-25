// CRM: inquiry, quotation, follow-up, won
import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import { STAGES } from '../data';
import { s } from '../styles';
import { useLang } from '../i18n';
import { useData } from '../store';
import { Btn } from '../components/ui';

const SOURCE = { email: '✉️', whatsapp: '💬', phone: '📱', web: '🌐' };

export default function CrmScreen() {
  const { sayDone } = useLang();
  const { leads, orders, advanceLead } = useData();
  return (
    <View style={s.page}>
      <ScrollView>
        {leads.length === 0 && <Text style={s.empty}>🎉</Text>}
        {leads.map((l) => {
          const next = STAGES[l.stage + 1];
          return (
            <View key={l.id} style={s.card}>
              <Text style={s.name}>{SOURCE[l.source]} {l.company}</Text>
              <Text style={s.sub}>{l.product} × {l.qty}</Text>
              <View style={[s.around, { width: '100%' }]}>
                {STAGES.map((st, i) => (
                  <Text key={st.key} style={{ fontSize: 34, opacity: i <= l.stage ? 1 : 0.25 }}>{st.icon}</Text>
                ))}
              </View>
              <Btn icon={next.icon} color={next.color} style={s.wide} onPress={() => { if (advanceLead(l)) sayDone(); }} />
            </View>
          );
        })}
      </ScrollView>
      {orders.length > 0 && (
        <View style={s.orders}>
          <Text style={s.hText}>🏆 → 📅 ({orders.length})</Text>
          {orders.map((o) => <Text key={o.id} style={s.sub}>{o.company}   {o.product} × {o.qty}</Text>)}
        </View>
      )}
    </View>
  );
}

// App shell: language, role login, home, open screen
import React, { useEffect, useState } from 'react';
import { BackHandler, ScrollView, StatusBar, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { C } from './theme';
import { ROLES, MENU, SCREENS, ENGINEER } from './data';
import { s } from './styles';
import { useLang, LangProvider } from './i18n';
import { useData, DataProvider } from './store';
import { Btn, Tile } from './components/ui';
import GateScreen from './screens/GateScreen';
import InwardScreen from './screens/InwardScreen';
import IssueScreen from './screens/IssueScreen';
import VisitorScreen from './screens/VisitorScreen';
import TicketsScreen from './screens/TicketsScreen';
import MachinesScreen from './screens/MachinesScreen';
import PlanningScreen from './screens/PlanningScreen';
import DispatchScreen from './screens/DispatchScreen';
import ProjectsScreen from './screens/ProjectsScreen';
import CrmScreen from './screens/CrmScreen';
import LanguageScreen from './screens/LanguageScreen';
import RingingOverlay from './components/RingingOverlay';

const VIEWS = {
  gate: GateScreen, inward: InwardScreen, issue: IssueScreen, visitor: VisitorScreen,
  tickets: TicketsScreen, machines: MachinesScreen, planning: PlanningScreen,
  dispatch: DispatchScreen, projects: ProjectsScreen, crm: CrmScreen,
};

function Shell() {
  const { lang, setLang, t, sayDone } = useLang();
  const { po, visits, tickets, addVisit, patchVisit, resetAll } = useData();
  const [role, setRole] = useState(null);
  const [screen, setScreen] = useState(null); // null = home
  const [offline, setOffline] = useState(false);
  const [demoRing, setDemoRing] = useState(null); // visit started with the 🔔 demo button
  const [snoozed, setSnoozed] = useState(false);

  const switchRole = (next) => { setScreen(null); setRole(next); };

  // Android back button: screen -> home -> role login -> exit
  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (screen) { setScreen(null); return true; }
      if (role) { setRole(null); return true; }
      return false;
    });
    return () => sub.remove();
  }, [screen, role]);

  useEffect(() => {
    if (!snoozed) return undefined;
    const timer = setTimeout(() => setSnoozed(false), 10000);
    return () => clearTimeout(timer);
  }, [snoozed]);

  if (lang === undefined) return null;
  if (lang === null) return <LanguageScreen />;

  // Login: pick a role (the real app signs in, and the admin defines the role)
  if (!role) {
    return (
      <ScrollView style={s.page}>
        <View style={s.grid}>
          {ROLES.map((r) => (
            <Tile key={r.key} icon={r.icon} label={t.roles[r.key]} color={r.color} onPress={() => setRole(r.key)} />
          ))}
        </View>
        {/* demo: put all data back to the start */}
        <Btn icon="♻️" color={C.grey} onPress={resetAll} style={{ height: 70, marginHorizontal: 16 }} />
      </ScrollView>
    );
  }

  const pending = visits.filter((v) => v.status === 'ringing');
  const ringing = snoozed ? null : pending.find((v) => role === 'head' || v.id === demoRing) || null;

  const badges = {
    inward: po.arrived ? 1 : 0,
    visitor: pending.length,
    tickets: tickets.filter((x) => x.status === 'new' && (role === 'admin' || x.engineer === ENGINEER)).length,
  };

  const Open = screen ? VIEWS[screen] : null;
  return (
    <View style={s.page}>
      {offline && <View style={s.banner}><Text style={{ fontSize: 22 }}>📡 ❌   💾 ✅</Text></View>}

      {Open ? (
        <>
          <TouchableOpacity accessibilityRole="button" style={{ padding: 10 }} onPress={() => setScreen(null)}>
            <Text style={{ fontSize: 38 }}>🏠</Text>
          </TouchableOpacity>
          <View style={{ flex: 1 }}><Open role={role} switchRole={switchRole} /></View>
        </>
      ) : (
        <>
          <View style={s.topBar}>
            <Text style={s.topIcon}>{ROLES.find((r) => r.key === role).icon}</Text>
            <View style={s.row}>
              <TopIcon
                icon="🔔"
                onPress={() => {
                  setSnoozed(false);
                  setDemoRing(addVisit({ name: 'Manoj Kumar', mobile: '9800000000', company: 'Demo Traders', type: 'sales', dept: 'marketing' }));
                }}
              />
              <TopIcon icon={offline ? '📡' : '📶'} onPress={() => setOffline(!offline)} />
              <TopIcon icon="🌐" onPress={() => setLang(lang === 'hi' ? 'en' : 'hi')} />
              <TopIcon icon="🔄" onPress={() => switchRole(null)} />
            </View>
          </View>
          <ScrollView>
            <View style={s.grid}>
              {MENU[role].map((key) => (
                <Tile
                  key={key} icon={SCREENS[key].icon} label={t.screens[key]} color={SCREENS[key].color}
                  badge={badges[key]} onPress={() => setScreen(key)}
                />
              ))}
            </View>
          </ScrollView>
        </>
      )}

      <RingingOverlay
        visit={ringing}
        onLater={() => setSnoozed(true)}
        onAccept={(place) => { patchVisit(ringing.id, { status: 'approved', place }); sayDone(); }}
      />
    </View>
  );
}

function TopIcon({ icon, onPress }) {
  return (
    <TouchableOpacity accessibilityRole="button" onPress={onPress} style={{ marginLeft: 16 }}>
      <Text style={s.topIcon}>{icon}</Text>
    </TouchableOpacity>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" />
      <SafeAreaView style={s.page}>
        <LangProvider>
          <DataProvider>
            <Shell />
          </DataProvider>
        </LangProvider>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

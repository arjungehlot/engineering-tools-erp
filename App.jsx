// App shell: language, role login, home, open screen
import React, { useEffect, useState } from 'react';
import { BackHandler, StatusBar, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { C } from './theme';
import { ENGINEER } from './data';
import { s } from './styles';
import { useLang, LangProvider } from './i18n';
import { useData, DataProvider } from './store';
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
import RoleScreen from './screens/RoleScreen';
import AppHeader from './components/AppHeader';
import OfflineBanner from './components/OfflineBanner';
import ScreenHeader from './components/ScreenHeader';
import HomeScreen from './screens/HomeScreen';
import RingingOverlay from './components/RingingOverlay';

const VIEWS = {
  gate: GateScreen, inward: InwardScreen, issue: IssueScreen, visitor: VisitorScreen,
  tickets: TicketsScreen, machines: MachinesScreen, planning: PlanningScreen,
  dispatch: DispatchScreen, projects: ProjectsScreen, crm: CrmScreen,
};

function Shell() {
  const { lang, setLang, chooseLang, t, sayDone } = useLang();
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
  const flipLang = () => setLang(lang === 'hi' ? 'en' : 'hi');
  if (!role) {
    const header = {
      onBack: chooseLang, onExit: chooseLang, onGlobe: flipLang,
      onBell: () => setRole('head'), onSignal: () => setOffline(!offline),
      alert: visits.some((v) => v.status === 'ringing'),
    };
    return <RoleScreen onPick={setRole} onReset={resetAll} header={header} offline={offline} />;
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

      {Open ? (
        <>
          <ScreenHeader screen={screen} title={t.screens[screen]} subtitle={t.roles[role]} onBack={() => setScreen(null)} />
          {offline && <OfflineBanner />}
          <View style={{ flex: 1 }}><Open role={role} switchRole={switchRole} /></View>
        </>
      ) : (
        <>
          <AppHeader
            onBack={() => switchRole(null)} onExit={() => switchRole(null)}
            onGlobe={flipLang} onSignal={() => setOffline(!offline)} offline={offline} alert={pending.length > 0}
            onBell={() => {
              // demo: ring as if a visitor has arrived
              setSnoozed(false);
              setDemoRing(addVisit({ name: 'Manoj Kumar', mobile: '9800000000', company: 'Demo Traders', type: 'sales', dept: 'marketing' }));
            }}
          />
          {offline && <OfflineBanner />}
          <HomeScreen role={role} badges={badges} onOpen={setScreen} />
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

// The language screen uses the whole window; the rest stays phone width
function Frame({ children }) {
  const { lang } = useLang();
  return <View style={[s.app, lang === null && { maxWidth: '100%' }]}>{children}</View>;
}

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" backgroundColor={C.navy} />
      <SafeAreaView style={s.outer}>
        <LangProvider>
          <Frame>
            <DataProvider>
              <Shell />
            </DataProvider>
          </Frame>
        </LangProvider>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

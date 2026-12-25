// Hindi / English
import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Speech from 'expo-speech';

export const LANG_KEY = 'app_language';

export const TEXT = {
  hi: {
    speech: 'hi-IN',
    done: 'हो गया', adminSub: 'सिस्टम एडमिनिस्ट्रेटर',
    about: { gate: 'गेट एंट्री', inward: 'माल प्राप्त करें', issue: 'माल जारी करें', visitor: 'विज़िटर संभालें', tickets: 'शिकायतें देखें', machines: 'मशीन इतिहास', dispatch: 'डिलीवरी भेजें' },
    status: { waiting: 'मंज़ूरी का इंतज़ार', sent: 'को सूचना भेजी गई', done: 'विज़िट मंज़ूर', wait: 'यहाँ बैठाएँ', steps: ['दर्ज', 'सूचना भेजी', 'मंज़ूर'], open: 'विभाग प्रमुख का फ़ोन खोलें (डेमो)', next: 'नया विज़िटर' },
    form: { details: 'विज़िटर की जानकारी', purpose: 'आने का कारण', meet: 'किससे मिलना है', notify: 'विभाग प्रमुख को बताएं', recent: 'आज के विज़िटर', none: 'अभी कोई विज़िटर नहीं', ringing: 'इंतज़ार', approved: 'मंज़ूर' },
    offline: 'ऑफ़लाइन मोड', offlineSub: 'आप काम जारी रख सकते हैं', saved: 'सेव', name: 'नाम', mobile: 'मोबाइल', company: 'कंपनी',
    invoice: 'बिल', vehicle: 'गाड़ी', driver: 'ड्राइवर',
    job: 'नौकरी', sales: 'सेल्स', customer: 'कस्टमर', govt: 'सरकारी',
    pack: 'पैकिंग', porter: 'ट्रांसपोर्ट', delivered: 'डिलीवर',
    roles: { admin: 'एडमिन', gate: 'गेट', store: 'स्टोर', head: 'विभाग प्रमुख', engineer: 'इंजीनियर' },
    screens: {
      gate: 'गेट', inward: 'माल अंदर', issue: 'माल जारी', visitor: 'विज़िटर', tickets: 'शिकायत',
      machines: 'मशीन', planning: 'प्लानिंग', dispatch: 'डिस्पैच', projects: 'प्रोजेक्ट', crm: 'ग्राहक',
    },
  },
  en: {
    speech: 'en-IN',
    done: 'Done', adminSub: 'System Administrator',
    about: { gate: 'Gate Entry', inward: 'Receive Material', issue: 'Issue Material', visitor: 'Manage Visitors', tickets: 'Service Tickets', machines: 'Machine History', dispatch: 'Send Deliveries' },
    status: { waiting: 'Waiting for approval', sent: 'has been notified', done: 'Visit approved', wait: 'Send visitor to', steps: ['Registered', 'Notified', 'Approved'], open: "Open Dept Head's phone (demo)", next: 'New visitor' },
    form: { details: 'Visitor details', purpose: 'Purpose of visit', meet: 'Whom to meet', notify: 'Notify Department Head', recent: "Today's visitors", none: 'No visitors yet', ringing: 'Waiting', approved: 'Approved' },
    offline: 'Offline mode', offlineSub: 'You can keep working', saved: 'Saved', name: 'Name', mobile: 'Mobile', company: 'Company',
    invoice: 'Invoice', vehicle: 'Vehicle', driver: 'Driver',
    job: 'Job', sales: 'Sales', customer: 'Customer', govt: 'Govt',
    pack: 'Packing', porter: 'Porter', delivered: 'Delivered',
    roles: { admin: 'Admin', gate: 'Gate', store: 'Store', head: 'Dept Head', engineer: 'Engineer' },
    screens: {
      gate: 'Gate', inward: 'Inward', issue: 'Issue', visitor: 'Visitor', tickets: 'Tickets',
      machines: 'Machines', planning: 'Planning', dispatch: 'Dispatch', projects: 'Projects', crm: 'CRM',
    },
  },
};

export const LangContext = createContext(null);
export const useLang = () => useContext(LangContext);

export function LangProvider({ children }) {
  const [lang, setLangState] = useState(undefined); // undefined = loading, null = not chosen yet

  useEffect(() => {
    AsyncStorage.getItem(LANG_KEY)
      .then((v) => setLangState(TEXT[v] ? v : null))
      .catch(() => setLangState(null));
  }, []);

  const setLang = (code) => {
    setLangState(code);
    AsyncStorage.setItem(LANG_KEY, code).catch(() => {});
  };

  const chooseLang = () => setLangState(null); // back to the language screen

  const t = TEXT[lang || 'hi'];

  // Speaks "Done" in the chosen language. Stays silent if the phone has no such voice.
  const sayDone = () => {
    try { Speech.speak(t.done, { language: t.speech }); } catch (e) { /* no voice */ }
  };

  return <LangContext.Provider value={{ lang, setLang, chooseLang, t, sayDone }}>{children}</LangContext.Provider>;
}

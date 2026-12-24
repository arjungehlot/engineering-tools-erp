// Hindi / English
import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Speech from 'expo-speech';

export const LANG_KEY = 'app_language';

export const TEXT = {
  hi: {
    speech: 'hi-IN',
    done: 'हो गया', name: 'नाम', mobile: 'मोबाइल', company: 'कंपनी',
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
    done: 'Done', name: 'Name', mobile: 'Mobile', company: 'Company',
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

  const t = TEXT[lang || 'hi'];

  // Speaks "Done" in the chosen language. Stays silent if the phone has no such voice.
  const sayDone = () => {
    try { Speech.speak(t.done, { language: t.speech }); } catch (e) { /* no voice */ }
  };

  return <LangContext.Provider value={{ lang, setLang, t, sayDone }}>{children}</LangContext.Provider>;
}

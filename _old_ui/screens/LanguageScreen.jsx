// LANGUAGE SCREEN (first open)
import React from 'react';
import { Text, View } from 'react-native';
import { C } from '../theme';
import { s } from '../styles';
import { useLang } from '../i18n';
import { Btn } from '../components/ui';

export default function LanguageScreen() {
  const { setLang } = useLang();
  return (
    <View style={s.center}>
      <Text style={{ fontSize: 90, marginBottom: 24 }}>🌐</Text>
      <Btn icon="हिंदी" color={C.blue} onPress={() => setLang('hi')} style={{ width: '94%', height: 130 }} />
      <Btn icon="English" color={C.green} onPress={() => setLang('en')} style={{ width: '94%', height: 130 }} />
    </View>
  );
}

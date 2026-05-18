import React from 'react';
import { Linking, Modal, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { Palette } from '../themes/palettes';
import { T } from '../i18n';

const STORE_URL_ANDROID = 'market://details?id=com.knoppninchen.period';
const STORE_URL_WEB = 'https://play.google.com/store/apps/details?id=com.knoppninchen.period';

type Props = {
  visible: boolean;
  palette: Palette;
  t: T;
  onDismiss: () => void;
};

export default function WelcomeModal({ visible, palette, t, onDismiss }: Props) {
  async function openStore() {
    const url = Platform.OS === 'android' ? STORE_URL_ANDROID : STORE_URL_WEB;
    const canOpen = await Linking.canOpenURL(url);
    if (canOpen) {
      await Linking.openURL(url);
    } else {
      await Linking.openURL(STORE_URL_WEB);
    }
    onDismiss();
  }

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onDismiss}>
      <View style={styles.backdrop}>
        <View style={[styles.card, { backgroundColor: palette.surface }]}>
          <Text style={[styles.title, { color: palette.text }]}>{t('welcome_title')}</Text>
          <Text style={[styles.body, { color: palette.text }]}>{t('welcome_body')}</Text>
          <Pressable
            onPress={openStore}
            style={({ pressed }) => [
              styles.rateBtn,
              { backgroundColor: palette.primary, opacity: pressed ? 0.85 : 1 },
            ]}
          >
            <Text style={[styles.rateBtnText, { color: palette.buttonText }]}>{t('welcome_rate_btn')}</Text>
          </Pressable>
          <Pressable
            onPress={onDismiss}
            style={({ pressed }) => [styles.skipBtn, { opacity: pressed ? 0.6 : 1 }]}
          >
            <Text style={[styles.skipText, { color: palette.textMuted }]}>{t('welcome_skip_btn')}</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.55)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  card: {
    width: '100%',
    borderRadius: 20,
    padding: 28,
    gap: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
  },
  body: {
    fontSize: 15,
    lineHeight: 22,
  },
  rateBtn: {
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
  },
  rateBtnText: {
    fontSize: 15,
    fontWeight: '700',
  },
  skipBtn: {
    paddingVertical: 6,
    alignItems: 'center',
  },
  skipText: {
    fontSize: 14,
  },
});

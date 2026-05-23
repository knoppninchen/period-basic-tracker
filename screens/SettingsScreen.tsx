import React, { useState } from 'react';
import {
  Alert,
  Linking,
  Modal,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import * as FileSystem from 'expo-file-system/legacy';
import * as MailComposer from 'expo-mail-composer';
import * as Sharing from 'expo-sharing';
import NumberStepper from '../components/NumberStepper';
import { todayStr } from '../storage/cycles';
import { validateImported } from '../storage/store';
import {
  rescheduleUpcomingReminder,
  scheduleEmailReminder,
} from '../notifications/scheduler';
import { ensureNotificationPermission } from '../notifications/permissions';
import { useApp } from '../themes/ThemeContext';
import { refreshAllWidgets } from '../widget/refreshWidget';
import { Locale, LOCALE_NAMES, SUPPORTED_LOCALES } from '../i18n';

export default function SettingsScreen() {
  const { state, setState, palette, setTheme, setLocale, locale: activeLocale, t } = useApp();
  const { settings } = state;
  const [recipient, setRecipient] = useState(settings.email.recipient ?? '');
  const [busy, setBusy] = useState<string | null>(null);
  const [showImpressum, setShowImpressum] = useState(false);

  async function patchSettings(patch: Partial<typeof settings>) {
    await setState({ ...state, settings: { ...settings, ...patch } });
  }

  function notify(title: string, msg: string) {
    if (Platform.OS === 'web') {
      // eslint-disable-next-line no-alert
      window.alert(`${title}\n\n${msg}`);
    } else {
      Alert.alert(title, msg);
    }
  }

  async function confirm(title: string, msg: string): Promise<boolean> {
    if (Platform.OS === 'web') {
      // eslint-disable-next-line no-alert
      return window.confirm(`${title}\n\n${msg}`);
    }
    return await new Promise<boolean>((resolve) => {
      Alert.alert(title, msg, [
        { text: t('modal_cancel'), style: 'cancel', onPress: () => resolve(false) },
        { text: t('modal_save'), style: 'destructive', onPress: () => resolve(true) },
      ]);
    });
  }

  function buildJson(): string {
    return JSON.stringify(state, null, 2);
  }

  async function exportNow() {
    setBusy('export');
    try {
      const json = buildJson();
      const filename = `period-export-${todayStr()}.json`;
      if (Platform.OS === 'web') {
        const blob = new Blob([json], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        a.click();
        URL.revokeObjectURL(url);
      } else {
        const dir = (FileSystem as any).cacheDirectory ?? (FileSystem as any).documentDirectory;
        const path = `${dir}${filename}`;
        await (FileSystem as any).writeAsStringAsync(path, json);
        if (await Sharing.isAvailableAsync()) {
          await Sharing.shareAsync(path, {
            mimeType: 'application/json',
            dialogTitle: t('export_now_btn'),
          });
        } else {
          notify(t('saved_title'), t('saved_body', { path }));
        }
      }
    } catch (e: any) {
      notify(t('export_failed_title'), String(e?.message ?? e));
    } finally {
      setBusy(null);
    }
  }

  async function importNow() {
    setBusy('import');
    try {
      const res = await DocumentPicker.getDocumentAsync({
        type: 'application/json',
        copyToCacheDirectory: true,
      });
      if (res.canceled) return;
      const asset = res.assets?.[0];
      if (!asset) return;
      let text: string;
      if (Platform.OS === 'web') {
        const file: File | undefined = (asset as any).file;
        text = file ? await file.text() : await (await fetch(asset.uri)).text();
      } else {
        text = await (FileSystem as any).readAsStringAsync(asset.uri);
      }
      const parsed = validateImported(JSON.parse(text));
      if (!parsed) {
        notify(t('import_invalid_title'), t('import_invalid_body'));
        return;
      }
      const ok = await confirm(
        t('import_confirm_title'),
        t('import_confirm_body', { n: parsed.cycles.length }),
      );
      if (!ok) return;
      await setState(parsed);
      notify(t('import_success_title'), t('import_success_body', { n: parsed.cycles.length }));
    } catch (e: any) {
      notify(t('import_failed_title'), String(e?.message ?? e));
    } finally {
      setBusy(null);
    }
  }

  async function sendEmailNow() {
    setBusy('email');
    try {
      const available = await MailComposer.isAvailableAsync();
      if (!available) {
        notify(t('email_no_mail_app_title'), t('email_no_mail_app_body'));
        return;
      }
      const json = buildJson();
      const filename = `period-export-${todayStr()}.json`;
      let attachments: string[] = [];
      if (Platform.OS !== 'web') {
        const dir = (FileSystem as any).cacheDirectory ?? (FileSystem as any).documentDirectory;
        const path = `${dir}${filename}`;
        await (FileSystem as any).writeAsStringAsync(path, json);
        attachments = [path];
      }
      await MailComposer.composeAsync({
        recipients: recipient ? [recipient] : [],
        subject: `Period data export — ${todayStr()}`,
        body:
          attachments.length > 0
            ? 'Attached: your latest period-tracker export.'
            : `Your latest period-tracker export:\n\n${json}`,
        attachments,
      });
    } catch (e: any) {
      notify(t('email_failed_title'), String(e?.message ?? e));
    } finally {
      setBusy(null);
    }
  }

  async function toggleEmailEnabled(value: boolean) {
    if (value) {
      const ok = await ensureNotificationPermission();
      if (!ok && Platform.OS !== 'web') {
        notify(t('permission_needed_title'), t('permission_needed_body'));
        return;
      }
    }
    await patchSettings({
      email: { ...settings.email, enabled: value, recipient: recipient || null },
    });
    const after = {
      ...state,
      settings: { ...settings, email: { ...settings.email, enabled: value, recipient: recipient || null } },
    };
    scheduleEmailReminder(after).catch(() => {});
  }

  async function toggleUpcoming(value: boolean) {
    if (value) {
      const ok = await ensureNotificationPermission();
      if (!ok && Platform.OS !== 'web') {
        notify(t('permission_needed_title'), t('permission_needed_body'));
        return;
      }
    }
    await patchSettings({
      upcomingReminder: { ...settings.upcomingReminder, enabled: value },
    });
    const after = {
      ...state,
      settings: { ...settings, upcomingReminder: { ...settings.upcomingReminder, enabled: value } },
    };
    rescheduleUpcomingReminder(after).catch(() => {});
  }

  async function setLeadDays(n: number) {
    await patchSettings({
      upcomingReminder: { ...settings.upcomingReminder, leadDays: n },
    });
    const after = {
      ...state,
      settings: { ...settings, upcomingReminder: { ...settings.upcomingReminder, leadDays: n } },
    };
    rescheduleUpcomingReminder(after).catch(() => {});
  }

  async function setFrequency(freq: 'weekly' | 'monthly') {
    await patchSettings({ email: { ...settings.email, frequency: freq } });
    const after = {
      ...state,
      settings: { ...settings, email: { ...settings.email, frequency: freq } },
    };
    scheduleEmailReminder(after).catch(() => {});
  }

  function addWidget() {
    if (Platform.OS !== 'android') {
      notify(t('widget_alert_android_only_title'), t('widget_alert_android_only_body'));
      return;
    }
    notify(t('widget_alert_title'), t('widget_alert_body'));
  }

  const renderRow = (props: { label: string; right: React.ReactNode }) => (
    <View style={styles.rowBetween}>
      <Text style={[styles.rowLabel, { color: palette.text }]}>{props.label}</Text>
      {props.right}
    </View>
  );

  const isAutoLocale = settings.locale === null;

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: palette.background }}
      contentContainerStyle={{ padding: 16 }}
    >
      <Text style={[styles.h1, { color: palette.text }]}>{t('settings_title')}</Text>

      <View style={[styles.section, { borderColor: palette.border, backgroundColor: palette.surface }]}>
        <Text style={[styles.h2, { color: palette.text }]}>{t('export_import_section')}</Text>
        <Pressable
          onPress={exportNow}
          disabled={busy === 'export'}
          style={({ pressed }) => [
            styles.primaryBtn,
            { backgroundColor: palette.primary, opacity: pressed || busy === 'export' ? 0.85 : 1 },
          ]}
        >
          <Text style={[styles.btnText, { color: palette.buttonText }]}>{t('export_now_btn')}</Text>
        </Pressable>
        <Pressable
          onPress={importNow}
          disabled={busy === 'import'}
          style={({ pressed }) => [
            styles.secondaryBtn,
            { backgroundColor: palette.surfaceAlt, opacity: pressed || busy === 'import' ? 0.85 : 1 },
          ]}
        >
          <Text style={[styles.btnText, { color: palette.text }]}>{t('import_btn')}</Text>
        </Pressable>
      </View>

      <View style={[styles.section, { borderColor: palette.border, backgroundColor: palette.surface }]}>
        <Text style={[styles.h2, { color: palette.text }]}>{t('email_section')}</Text>
        <Text style={[styles.help, { color: palette.textMuted }]}>{t('email_help')}</Text>
        {renderRow({
          label: t('email_enabled'),
          right: (
            <Switch
              value={settings.email.enabled}
              onValueChange={toggleEmailEnabled}
              trackColor={{ false: palette.border, true: palette.primary }}
            />
          ),
        })}
        <View style={styles.rowBetween}>
          <Text style={[styles.rowLabel, { color: palette.text }]}>{t('email_frequency')}</Text>
          <View style={styles.segment}>
            {(['weekly', 'monthly'] as const).map((f) => {
              const active = settings.email.frequency === f;
              return (
                <Pressable
                  key={f}
                  onPress={() => setFrequency(f)}
                  style={[
                    styles.segmentBtn,
                    { backgroundColor: active ? palette.primary : palette.surfaceAlt },
                  ]}
                >
                  <Text style={{ color: active ? palette.buttonText : palette.text, fontWeight: '600' }}>
                    {f === 'weekly' ? t('email_frequency_weekly') : t('email_frequency_monthly')}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>
        <Text style={[styles.rowLabel, { color: palette.text, marginTop: 8 }]}>{t('email_recipient')}</Text>
        <TextInput
          value={recipient}
          onChangeText={(t2) => setRecipient(t2)}
          onEndEditing={() =>
            patchSettings({ email: { ...settings.email, recipient: recipient || null } })
          }
          placeholder="you@example.com"
          placeholderTextColor={palette.textMuted}
          autoCapitalize="none"
          keyboardType="email-address"
          style={[
            styles.input,
            { borderColor: palette.border, color: palette.text, backgroundColor: palette.background },
          ]}
        />
        <Pressable
          onPress={sendEmailNow}
          disabled={busy === 'email'}
          style={({ pressed }) => [
            styles.secondaryBtn,
            { backgroundColor: palette.surfaceAlt, opacity: pressed || busy === 'email' ? 0.85 : 1 },
          ]}
        >
          <Text style={[styles.btnText, { color: palette.text }]}>{t('email_send_now_btn')}</Text>
        </Pressable>
      </View>

      <View style={[styles.section, { borderColor: palette.border, backgroundColor: palette.surface }]}>
        <Text style={[styles.h2, { color: palette.text }]}>{t('upcoming_section')}</Text>
        <Text style={[styles.help, { color: palette.textMuted }]}>{t('upcoming_help')}</Text>
        {renderRow({
          label: t('upcoming_toggle'),
          right: (
            <Switch
              value={settings.upcomingReminder.enabled}
              onValueChange={toggleUpcoming}
              trackColor={{ false: palette.border, true: palette.primary }}
            />
          ),
        })}
        <NumberStepper
          palette={palette}
          label={t('upcoming_leadtime')}
          value={settings.upcomingReminder.leadDays}
          min={1}
          max={7}
          onChange={setLeadDays}
        />
      </View>

      <View style={[styles.section, { borderColor: palette.border, backgroundColor: palette.surface }]}>
        <Text style={[styles.h2, { color: palette.text }]}>{t('widget_section')}</Text>
        <Text style={[styles.help, { color: palette.textMuted }]}>{t('widget_section_help')}</Text>
        <Pressable
          onPress={addWidget}
          style={({ pressed }) => [
            styles.primaryBtn,
            { backgroundColor: palette.primary, opacity: pressed ? 0.85 : 1 },
          ]}
        >
          <Text style={[styles.btnText, { color: palette.buttonText }]}>{t('widget_btn')}</Text>
        </Pressable>
      </View>

      <View style={[styles.section, { borderColor: palette.border, backgroundColor: palette.surface }]}>
        <Text style={[styles.h2, { color: palette.text }]}>{t('theme_section')}</Text>
        <View style={styles.segment}>
          {(
            [
              { name: 'light-pink' as const, label: t('theme_pink') },
              { name: 'dark-blue' as const, label: t('theme_blue') },
            ]
          ).map((th) => {
            const active = settings.theme === th.name;
            return (
              <Pressable
                key={th.name}
                onPress={() => {
                  setTheme(th.name);
                  refreshAllWidgets().catch(() => {});
                }}
                style={[
                  styles.segmentBtn,
                  { backgroundColor: active ? palette.primary : palette.surfaceAlt, flex: 1 },
                ]}
              >
                <Text style={{ color: active ? palette.buttonText : palette.text, fontWeight: '600' }}>
                  {th.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      <View style={[styles.section, { borderColor: palette.border, backgroundColor: palette.surface }]}>
        <Text style={[styles.h2, { color: palette.text }]}>{t('language_section')}</Text>
        <Text style={[styles.help, { color: palette.textMuted }]}>{t('language_help')}</Text>
        <View style={styles.langGrid}>
          <Pressable
            onPress={() => setLocale(null)}
            style={[
              styles.langChip,
              {
                backgroundColor: isAutoLocale ? palette.primary : palette.surfaceAlt,
                borderColor: palette.border,
              },
            ]}
          >
            <Text
              style={{
                color: isAutoLocale ? palette.buttonText : palette.text,
                fontWeight: '600',
              }}
            >
              {t('language_auto')}
            </Text>
          </Pressable>
          {SUPPORTED_LOCALES.map((loc: Locale) => {
            const active = !isAutoLocale && activeLocale === loc;
            return (
              <Pressable
                key={loc}
                onPress={() => setLocale(loc)}
                style={[
                  styles.langChip,
                  {
                    backgroundColor: active ? palette.primary : palette.surfaceAlt,
                    borderColor: palette.border,
                  },
                ]}
              >
                <Text
                  style={{
                    color: active ? palette.buttonText : palette.text,
                    fontWeight: '600',
                  }}
                >
                  {LOCALE_NAMES[loc]}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      <View style={[styles.section, { borderColor: palette.border, backgroundColor: palette.surface }]}>
        <Text style={[styles.h2, { color: palette.text }]}>{t('legal_section')}</Text>
        <Pressable
          onPress={() =>
            Linking.openURL(
              'https://github.com/knoppninchen/app-policies/blob/main/free-period-app-privacy.md',
            )
          }
          style={({ pressed }) => [styles.linkRow, { opacity: pressed ? 0.6 : 1 }]}
        >
          <Text style={[styles.linkText, { color: palette.primary }]}>{t('privacy_policy_link')}</Text>
          <Text style={[styles.linkChevron, { color: palette.primary }]}>›</Text>
        </Pressable>
        <View style={[styles.divider, { backgroundColor: palette.border }]} />
        <Pressable
          onPress={() => setShowImpressum(true)}
          style={({ pressed }) => [styles.linkRow, { opacity: pressed ? 0.6 : 1 }]}
        >
          <Text style={[styles.linkText, { color: palette.primary }]}>{t('impressum_title')}</Text>
          <Text style={[styles.linkChevron, { color: palette.primary }]}>›</Text>
        </Pressable>
      </View>

      <Modal
        visible={showImpressum}
        animationType="slide"
        transparent={false}
        onRequestClose={() => setShowImpressum(false)}
      >
        <SafeAreaView style={{ flex: 1, backgroundColor: palette.background }}>
          <View style={[styles.modalHeader, { borderBottomColor: palette.border }]}>
            <Text style={[styles.modalTitle, { color: palette.text }]}>{t('impressum_title')}</Text>
            <Pressable
              onPress={() => setShowImpressum(false)}
              style={({ pressed }) => [styles.modalClose, { opacity: pressed ? 0.6 : 1 }]}
              hitSlop={12}
            >
              <Text style={[styles.modalCloseText, { color: palette.primary }]}>✕</Text>
            </Pressable>
          </View>
          <ScrollView contentContainerStyle={styles.modalBody}>
            <Text style={[styles.impressumBody, { color: palette.text }]}>{t('impressum_body')}</Text>
          </ScrollView>
        </SafeAreaView>
      </Modal>

      <Text style={[styles.footnote, { color: palette.textMuted }]}>{t('privacy_footer')}</Text>
      <View style={{ height: 24 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  h1: { fontSize: 28, fontWeight: '800', marginBottom: 12 },
  h2: { fontSize: 18, fontWeight: '700', marginBottom: 8 },
  help: { fontSize: 13, marginBottom: 10 },
  section: { borderWidth: 1, borderRadius: 16, padding: 14, marginBottom: 16 },
  primaryBtn: { borderRadius: 14, paddingVertical: 14, alignItems: 'center', marginTop: 4 },
  secondaryBtn: { borderRadius: 14, paddingVertical: 14, alignItems: 'center', marginTop: 10 },
  btnText: { fontSize: 15, fontWeight: '700' },
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 6,
  },
  rowLabel: { fontSize: 14 },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    marginTop: 6,
  },
  segment: { flexDirection: 'row', gap: 6 },
  segmentBtn: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    alignItems: 'center',
  },
  langGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  langChip: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 999,
    borderWidth: 1,
  },
  footnote: {
    fontSize: 12,
    textAlign: 'center',
    marginTop: 8,
  },
  linkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
  },
  linkText: { fontSize: 15, fontWeight: '600' },
  linkChevron: { fontSize: 20, fontWeight: '300' },
  divider: { height: 1, marginVertical: 10 },
  impressumBody: { fontSize: 15, lineHeight: 24 },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
  },
  modalTitle: { fontSize: 20, fontWeight: '700' },
  modalClose: { padding: 4 },
  modalCloseText: { fontSize: 20, fontWeight: '600' },
  modalBody: { padding: 24 },
});

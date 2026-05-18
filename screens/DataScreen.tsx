import React, { useState } from 'react';
import {
  Alert,
  Platform,
  Pressable,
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

export default function DataScreen() {
  const { state, setState, palette, setTheme } = useApp();
  const { settings } = state;
  const [recipient, setRecipient] = useState(settings.email.recipient ?? '');
  const [busy, setBusy] = useState<string | null>(null);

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
        { text: 'Cancel', style: 'cancel', onPress: () => resolve(false) },
        { text: 'Replace', style: 'destructive', onPress: () => resolve(true) },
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
            dialogTitle: 'Export period data',
          });
        } else {
          notify('Saved', `Exported to ${path}`);
        }
      }
    } catch (e: any) {
      notify('Export failed', String(e?.message ?? e));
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
        notify('Invalid file', 'That JSON does not look like a period-app export.');
        return;
      }
      const ok = await confirm(
        'Replace all data?',
        `Found ${parsed.cycles.length} cycles. This will replace what is currently stored.`,
      );
      if (!ok) return;
      await setState(parsed);
      notify('Imported', `Loaded ${parsed.cycles.length} cycles.`);
    } catch (e: any) {
      notify('Import failed', String(e?.message ?? e));
    } finally {
      setBusy(null);
    }
  }

  async function sendEmailNow() {
    setBusy('email');
    try {
      const available = await MailComposer.isAvailableAsync();
      if (!available) {
        notify(
          'No mail app',
          'Set up a mail app on this device first to use scheduled export.',
        );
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
      notify('Email failed', String(e?.message ?? e));
    } finally {
      setBusy(null);
    }
  }

  async function toggleEmailEnabled(value: boolean) {
    if (value) {
      const ok = await ensureNotificationPermission();
      if (!ok && Platform.OS !== 'web') {
        notify('Permission needed', 'Enable notifications for this app first.');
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
        notify('Permission needed', 'Enable notifications for this app first.');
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
      notify('Android only', 'Home-screen widgets are only available on Android.');
      return;
    }
    notify(
      'Add a widget',
      'Long-press an empty spot on your home screen, tap "Widgets", scroll to "Period", and drag either size onto your home screen:\n\n• Period — medium tile with the day count\n• Period (1x1) — small countdown to your next period start',
    );
  }

  const renderRow = (props: { label: string; right: React.ReactNode }) => (
    <View style={styles.rowBetween}>
      <Text style={[styles.rowLabel, { color: palette.text }]}>{props.label}</Text>
      {props.right}
    </View>
  );

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: palette.background }}
      contentContainerStyle={{ padding: 16 }}
    >
      <Text style={[styles.h1, { color: palette.text }]}>Data</Text>

      <View style={[styles.section, { borderColor: palette.border, backgroundColor: palette.surface }]}>
        <Text style={[styles.h2, { color: palette.text }]}>Home-screen widget</Text>
        <Text style={[styles.help, { color: palette.textMuted }]}>
          Two sizes are available: a medium tile and a 1x1 countdown to your next period.
          Android only.
        </Text>
        <Pressable
          onPress={addWidget}
          style={({ pressed }) => [
            styles.primaryBtn,
            { backgroundColor: palette.primary, opacity: pressed ? 0.85 : 1 },
          ]}
        >
          <Text style={[styles.btnText, { color: palette.buttonText }]}>How to add a widget</Text>
        </Pressable>
      </View>

      <View style={[styles.section, { borderColor: palette.border, backgroundColor: palette.surface }]}>
        <Text style={[styles.h2, { color: palette.text }]}>Export / Import</Text>
        <Pressable
          onPress={exportNow}
          disabled={busy === 'export'}
          style={({ pressed }) => [
            styles.primaryBtn,
            { backgroundColor: palette.primary, opacity: pressed || busy === 'export' ? 0.85 : 1 },
          ]}
        >
          <Text style={[styles.btnText, { color: palette.buttonText }]}>Export now (JSON)</Text>
        </Pressable>
        <Pressable
          onPress={importNow}
          disabled={busy === 'import'}
          style={({ pressed }) => [
            styles.secondaryBtn,
            { backgroundColor: palette.surfaceAlt, opacity: pressed || busy === 'import' ? 0.85 : 1 },
          ]}
        >
          <Text style={[styles.btnText, { color: palette.text }]}>Import from JSON</Text>
        </Pressable>
      </View>

      <View style={[styles.section, { borderColor: palette.border, backgroundColor: palette.surface }]}>
        <Text style={[styles.h2, { color: palette.text }]}>Scheduled email export</Text>
        <Text style={[styles.help, { color: palette.textMuted }]}>
          On the chosen schedule, a notification reminds you. Tapping it opens a draft in your mail
          app with the export attached. You tap send — your data never leaves the device until then.
        </Text>
        {renderRow({
          label: 'Enabled',
          right: (
            <Switch
              value={settings.email.enabled}
              onValueChange={toggleEmailEnabled}
              trackColor={{ false: palette.border, true: palette.primary }}
            />
          ),
        })}
        <View style={styles.rowBetween}>
          <Text style={[styles.rowLabel, { color: palette.text }]}>Frequency</Text>
          <View style={styles.segment}>
            {(['weekly', 'monthly'] as const).map((f) => {
              const active = settings.email.frequency === f;
              return (
                <Pressable
                  key={f}
                  onPress={() => setFrequency(f)}
                  style={[
                    styles.segmentBtn,
                    {
                      backgroundColor: active ? palette.primary : palette.surfaceAlt,
                    },
                  ]}
                >
                  <Text
                    style={{
                      color: active ? palette.buttonText : palette.text,
                      fontWeight: '600',
                    }}
                  >
                    {f}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>
        <Text style={[styles.rowLabel, { color: palette.text, marginTop: 8 }]}>Recipient</Text>
        <TextInput
          value={recipient}
          onChangeText={(t) => setRecipient(t)}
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
          <Text style={[styles.btnText, { color: palette.text }]}>Email export now</Text>
        </Pressable>
      </View>

      <View style={[styles.section, { borderColor: palette.border, backgroundColor: palette.surface }]}>
        <Text style={[styles.h2, { color: palette.text }]}>Upcoming-period reminder</Text>
        <Text style={[styles.help, { color: palette.textMuted }]}>
          A one-shot local notification before your predicted next period. You can disable it any time.
        </Text>
        {renderRow({
          label: 'Notify me before my period',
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
          label="Lead time (days before)"
          value={settings.upcomingReminder.leadDays}
          min={1}
          max={7}
          onChange={setLeadDays}
        />
      </View>

      <View style={[styles.section, { borderColor: palette.border, backgroundColor: palette.surface }]}>
        <Text style={[styles.h2, { color: palette.text }]}>Theme</Text>
        <View style={styles.segment}>
          {(
            [
              { name: 'light-pink' as const, label: 'White & pink' },
              { name: 'dark-blue' as const, label: 'Black & blue' },
            ]
          ).map((t) => {
            const active = settings.theme === t.name;
            return (
              <Pressable
                key={t.name}
                onPress={() => {
                  setTheme(t.name);
                  refreshAllWidgets().catch(() => {});
                }}
                style={[
                  styles.segmentBtn,
                  { backgroundColor: active ? palette.primary : palette.surfaceAlt, flex: 1 },
                ]}
              >
                <Text
                  style={{
                    color: active ? palette.buttonText : palette.text,
                    fontWeight: '600',
                  }}
                >
                  {t.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      <Text style={[styles.footnote, { color: palette.textMuted }]}>
        All data is stored on this device only. No backend, no analytics, no tracking.
      </Text>
      <View style={{ height: 24 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  h1: { fontSize: 28, fontWeight: '800', marginBottom: 12 },
  h2: { fontSize: 18, fontWeight: '700', marginBottom: 8 },
  help: { fontSize: 13, marginBottom: 10 },
  section: { borderWidth: 1, borderRadius: 16, padding: 14, marginBottom: 16 },
  primaryBtn: {
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 4,
  },
  secondaryBtn: {
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 10,
  },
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
  segment: {
    flexDirection: 'row',
    gap: 6,
  },
  segmentBtn: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    alignItems: 'center',
  },
  footnote: {
    fontSize: 12,
    textAlign: 'center',
    marginTop: 8,
  },
});

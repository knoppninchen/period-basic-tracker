import type { Messages } from './en';

const de: Messages = {
  app_name: 'Periode',

  tab_home: 'Periode',
  tab_insights: 'Statistik',
  tab_settings: 'Einstellungen',

  next_period_card_empty: 'Erfasse 2 Zyklen, um eine Vorhersage zu sehen',
  next_period_today: 'heute',
  next_period_today_label: 'Nächste Periode erwartet',
  next_period_overdue: '{n}T',
  next_period_overdue_label: 'überfällig',
  next_period_days: '{n}',
  next_period_days_label_one: 'Tag bis zur nächsten Periode',
  next_period_days_label_other: 'Tage bis zur nächsten Periode',

  btn_start_bleeding: 'Beginn\nBlutung',
  btn_end_bleeding: 'Ende\nBlutung',
  btn_ovulation: 'Eisprung',

  modal_title_start: 'Beginn der Blutung',
  modal_title_end: 'Ende der Blutung',
  modal_title_ovulation: 'Eisprung',
  modal_subtitle: 'Voreingestellt auf heute. Tippe einen früheren Tag an.',
  modal_picked: 'Gewählt: {date}',
  modal_cancel: 'Abbrechen',
  modal_save: 'Speichern',

  insights_title: 'Statistik',
  defaults_section: 'Standardwerte',
  defaults_help: 'Wird verwendet, bis 2 Zyklen erfasst sind.',
  typical_cycle_length: 'Typische Zykluslänge (Tage)',
  typical_bleeding_length: 'Typische Blutungsdauer (Tage)',
  rolling_average_window: 'Mittelungsfenster (N Zyklen)',
  stats_section: 'Werte',
  cycles_logged: 'Erfasste Zyklen:',
  mean_cycle_length: 'Mittlere Zykluslänge:',
  mean_bleeding_length: 'Mittlere Blutungsdauer:',
  none_dash: '—',
  chart_cycle_length: 'Zykluslänge im Verlauf',
  chart_bleeding_length: 'Blutungsdauer im Verlauf',
  chart_empty: 'Mindestens 2 Datenpunkte nötig',
  chart_mean: 'Mittel {value}T',
  stat_value: '{value} T (±{sd})',

  settings_title: 'Einstellungen',

  widget_section: 'Startbildschirm-Widget',
  widget_section_help:
    'Zwei Größen verfügbar: mittlere Kachel und 1×1-Countdown bis zur nächsten Periode. Nur Android.',
  widget_btn: 'Widget hinzufügen — so geht’s',
  widget_alert_title: 'Widget hinzufügen',
  widget_alert_body:
    'Halte eine leere Stelle auf dem Startbildschirm gedrückt, tippe auf „Widgets“, scrolle zu „Periode“ und ziehe eine der beiden Größen auf den Startbildschirm:\n\n• Periode — mittlere Kachel mit Tagesanzahl\n• Periode (1×1) — kleiner Countdown bis zum nächsten Periodenbeginn',
  widget_alert_android_only_title: 'Nur Android',
  widget_alert_android_only_body:
    'Startbildschirm-Widgets sind nur auf Android verfügbar.',

  export_import_section: 'Export / Import',
  export_now_btn: 'Jetzt exportieren (JSON)',
  import_btn: 'Aus JSON importieren',
  import_invalid_title: 'Ungültige Datei',
  import_invalid_body: 'Diese JSON-Datei sieht nicht wie ein Export aus.',
  import_confirm_title: 'Alle Daten ersetzen?',
  import_confirm_body:
    '{n} Zyklen gefunden. Die aktuellen Daten werden überschrieben.',
  import_success_title: 'Importiert',
  import_success_body: '{n} Zyklen geladen.',
  export_failed_title: 'Export fehlgeschlagen',
  import_failed_title: 'Import fehlgeschlagen',
  saved_title: 'Gespeichert',
  saved_body: 'Exportiert nach {path}',

  email_section: 'Geplanter E-Mail-Export',
  email_help:
    'Im gewählten Rhythmus erinnert dich eine Benachrichtigung. Beim Antippen öffnet sich ein Entwurf in deiner Mail-App mit dem Export als Anhang. Du tippst auf Senden — bis dahin verlassen deine Daten das Gerät nicht.',
  email_enabled: 'Aktiv',
  email_frequency: 'Häufigkeit',
  email_frequency_weekly: 'wöchentlich',
  email_frequency_monthly: 'monatlich',
  email_recipient: 'Empfänger',
  email_send_now_btn: 'Jetzt per E-Mail senden',
  email_no_mail_app_title: 'Keine Mail-App',
  email_no_mail_app_body:
    'Richte zuerst eine Mail-App auf diesem Gerät ein, um den geplanten Export zu nutzen.',
  email_failed_title: 'E-Mail fehlgeschlagen',
  permission_needed_title: 'Berechtigung nötig',
  permission_needed_body: 'Erlaube zuerst Benachrichtigungen für diese App.',

  upcoming_section: 'Erinnerung vor der Periode',
  upcoming_help:
    'Eine einmalige lokale Benachrichtigung vor der vorhergesagten nächsten Periode. Jederzeit deaktivierbar.',
  upcoming_toggle: 'Vor meiner Periode benachrichtigen',
  upcoming_leadtime: 'Vorlauf (Tage vorher)',
  upcoming_notif_title: 'Deine Periode kommt bald',
  upcoming_notif_body_one: 'Voraussichtlicher Beginn in etwa {n} Tag.',
  upcoming_notif_body_other: 'Voraussichtlicher Beginn in etwa {n} Tagen.',
  email_notif_title: 'Zeit für den E-Mail-Export',
  email_notif_body: 'Tippe, um einen Entwurf mit dem aktuellen Export zu öffnen.',

  theme_section: 'Farbschema',
  theme_pink: 'Weiß & Pink',
  theme_blue: 'Schwarz & Blau',

  language_section: 'Sprache',
  language_help:
    'Standardmäßig wird die Gerätesprache verwendet. Wähle unten eine Sprache aus, um sie zu überschreiben.',
  language_auto: 'Automatisch (System)',

  privacy_footer:
    'Alle Daten bleiben lokal auf diesem Gerät. Kein Backend, keine Analyse, kein Tracking.',

  pregnancy_register_btn: 'Ich bin schwanger',
  pregnancy_end_btn: 'Schwangerschaft beenden',
  pregnancy_card_big: '{n}',
  pregnancy_card_label_one: 'Woche schwanger',
  pregnancy_card_label_other: 'Wochen schwanger',
  pregnancy_card_of: 'von 40 Wochen',
  pregnancy_card_extra_one: '+ {d} Tag',
  pregnancy_card_extra_other: '+ {d} Tage',
  pregnancy_card_done: 'Über 40 Wochen — sprich mit deiner Hebamme / deinem Arzt',
  pregnancy_modal_title: 'Schwangerschaft erfassen',
  pregnancy_modal_note:
    'Eine Schwangerschaft wird offiziell ab dem ersten Tag der letzten Periode (LMP) gezählt und dauert etwa 40 Wochen. Tippe ein anderes Datum an, um den LMP anzupassen.',
  pregnancy_modal_lmp_label: 'Letzte Periode:',
  pregnancy_modal_confirm: 'Erfassen',
  pregnancy_no_cycle_title: 'Noch keine Periode erfasst',
  pregnancy_no_cycle_body:
    'Erfasse zuerst mindestens einen Periodenbeginn (erster Blutungstag), damit wir ihn als LMP nutzen können.',
  pregnancy_end_confirm_title: 'Schwangerschaft beenden?',
  pregnancy_end_confirm_body:
    'Damit wechselst du zurück zur Zyklusansicht. Deine erfassten Zyklen bleiben erhalten.',
};

export default de;

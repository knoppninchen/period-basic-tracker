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

  prediction_ovulation_days: 'Tage bis zum Eisprung',
  prediction_fertile_window: 'Fertiles Fenster',

  btn_start_bleeding: 'Beginn\nBlutung',
  btn_end_bleeding: 'Ende\nBlutung',
  btn_ovulation: 'Eisprung',

  modal_title_start: 'Beginn der Blutung',
  modal_title_end: 'Ende der Blutung',
  modal_title_ovulation: 'Eisprung',
  log_from_day_title: 'Für diesen Tag eintragen',
  modal_quick_today: 'Heute',
  modal_quick_yesterday: 'Gestern',
  modal_quick_days_ago: 'Vor {n} Tagen',
  modal_pick_older: 'Älteren Tag wählen…',
  modal_hide_calendar: 'Kalender ausblenden',
  modal_picked: 'Gewählt: {date}',
  modal_cancel: 'Abbrechen',
  modal_save: 'Speichern',

  insights_title: 'Statistik',
  defaults_section: 'Standardwerte',
  defaults_help: 'Wird verwendet, bis 2 Zyklen erfasst sind.',
  prediction_section: 'Vorhersage',
  prediction_help: 'Basierend auf deinen erfassten Zyklen',
  prediction_help_insufficient: 'Erfasse 2 Zyklen, um Vorhersagen zu sehen',
  prediction_insufficient: 'Erfasse 2 Zyklen, um Vorhersagen freizuschalten',
  prediction_next_period: 'Nächste Periode:',
  prediction_next_ovulation: 'Nächster Eisprung:',
  prediction_fertile_window: 'Fertiles Fenster:',
  prediction_cycle_length: 'Vorhergesagte Zykluslänge:',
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

  legal_section: 'Rechtliches',
  privacy_policy_link: 'Datenschutzerklärung',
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

  pregnancy_history_section: 'Frühere Schwangerschaften',
  pregnancy_history_empty: 'Keine früheren Schwangerschaften erfasst.',
  pregnancy_history_started: 'LMP: {date}',
  pregnancy_history_ended: 'Beendet: {date}',
  pregnancy_history_delete_btn: 'Löschen',
  pregnancy_history_delete_confirm_title: 'Schwangerschaftseintrag löschen?',
  pregnancy_history_delete_confirm_body: 'Dieser Eintrag wird dauerhaft entfernt.',

  delete_event_title: 'Eintrag löschen',
  delete_bleeding_start: 'Periodenstart löschen',
  delete_bleeding_end: 'Periodenende löschen',
  delete_ovulation: 'Eisprung löschen',
  delete_confirm: 'Löschen',

  welcome_title: 'Willkommen bei Periode',
  welcome_body:
    'Periode ist kostenlos und enthält keine Werbung, weil grundlegende Zyklusverfolgung zur Grundgesundheitsversorgung gehören sollte.\n\nWenn die App nützlich ist, hilft eine Bewertung im App-Store sehr – sie dauert 30 Sekunden.',
  welcome_rate_btn: 'Im App-Store bewerten',
  welcome_skip_btn: 'Weiter',

  tab_info: 'Info',
  info_title: 'Information',
  info_disclaimer:
    'Dies sind allgemeine Informationen, keine medizinische Beratung. Sprich für deine individuelle Situation mit einer Ärztin oder einem Arzt.',

  info_tab_cycle: 'Zyklus',
  info_tab_colors: 'Farben',
  info_tab_prevention: 'Verhütung',
  info_tab_pregnancy: 'Schwangerschaft',

  info_cycle_title: 'Wie der Menstruationszyklus funktioniert',
  info_cycle_intro:
    'Der Menstruationszyklus ist der monatliche Vorgang, mit dem sich der Körper auf eine mögliche Schwangerschaft vorbereitet. Er wird vom 1. Tag einer Periode bis zum 1. Tag der nächsten gezählt.',
  info_cycle_length:
    'Durchschnittliche Länge: 21 bis 35 Tage. Schwankungen zwischen Zyklen sind normal.',
  info_cycle_phases_title: 'Die vier Phasen',
  info_cycle_phase_menstruation_title: 'Menstruation (ca. Tag 1–5)',
  info_cycle_phase_menstruation_body:
    'Die Gebärmutterschleimhaut wird abgestoßen — das ist deine Periode.',
  info_cycle_phase_follicular_title: 'Follikelphase (ca. Tag 1–13)',
  info_cycle_phase_follicular_body:
    'Östrogen steigt, Follikel reifen im Eierstock, die Schleimhaut baut sich neu auf.',
  info_cycle_phase_ovulation_title: 'Eisprung (etwa Tag 14)',
  info_cycle_phase_ovulation_body:
    'Eine reife Eizelle wird freigesetzt. Das fruchtbare Fenster umfasst etwa 5 Tage vor dem Eisprung und den Eisprungtag selbst.',
  info_cycle_phase_luteal_title: 'Gelbkörperphase (ca. Tag 15–28)',
  info_cycle_phase_luteal_body:
    'Progesteron steigt. Ohne Schwangerschaft fallen die Hormone ab und die nächste Periode beginnt.',
  info_cycle_note:
    'Stress, Schlaf, Krankheit, Gewichtsänderungen, Hormone und vieles mehr beeinflussen die Zykluslänge. Die Erfassung zeigt dir dein eigenes Muster.',

  info_colors_title: 'Periodenfarben und was sie bedeuten',
  info_colors_intro:
    'Die Farbe zeigt vor allem, wie alt das Blut ist — frisches Blut ist heller, älteres dunkler. Ein kurzer Überblick.',
  info_color_bright_red: 'Hellrot',
  info_color_bright_red_desc:
    'Frischer, normaler Fluss. Häufig an den stärksten Tagen.',
  info_color_dark_red: 'Dunkelrot',
  info_color_dark_red_desc:
    'Etwas älteres Blut — häufig zu Beginn oder Ende der Periode.',
  info_color_brown: 'Braun',
  info_color_brown_desc:
    'Älteres Blut, oft ganz am Ende der Periode oder als Schmierblutung.',
  info_color_pink: 'Rosa',
  info_color_pink_desc:
    'Leichtes Blut, vermischt mit Zervixschleim. Kann ein früher Beginn oder eine Schmierblutung sein.',
  info_color_orange: 'Orange',
  info_color_orange_desc:
    'Blut vermischt mit Zervixschleim. Meist normal, mit ungewöhnlichem Geruch jedoch möglicher Hinweis auf eine Infektion — bitte ärztlich abklären.',
  info_color_grey: 'Grau',
  info_color_grey_desc:
    'Kann auf eine Infektion oder selten auf eine Fehlgeburt hinweisen. Bitte ärztlich abklären.',
  info_color_black: 'Schwarz',
  info_color_black_desc:
    'Sehr altes Blut. Häufig normal zu Beginn oder Ende der Periode. Bei Dauer ärztlich abklären.',

  info_prevention_title: 'Schwangerschaftsverhütung',
  info_prevention_intro:
    'Keine Methode ist zu 100% sicher — außer kein vaginaler Geschlechtsverkehr. Die Prozentangaben sind typische Fehlerraten pro Jahr (Pearl-Index für gebräuchliche Anwendung).',
  info_prevention_pill_title: 'Pille, Pflaster oder Ring (~7%)',
  info_prevention_pill_body:
    'Hormonelle Verhütung täglich, wöchentlich oder monatlich.',
  info_prevention_iud_title: 'Spirale, hormonell oder Kupfer (<1%)',
  info_prevention_iud_body:
    'Langwirksam und reversibel. Wird von einer Ärztin eingesetzt, hält 3 bis 10 Jahre.',
  info_prevention_implant_title: 'Hormonimplantat (<1%)',
  info_prevention_implant_body:
    'Ein kleines Stäbchen unter der Haut des Oberarms. Wirkt etwa 3 Jahre.',
  info_prevention_injection_title: 'Drei-Monats-Spritze (~4%)',
  info_prevention_injection_body: 'Hormonspritze alle 12 Wochen.',
  info_prevention_condom_title: 'Kondome (~13%)',
  info_prevention_condom_body:
    'Außen oder innen. Schützen zusätzlich vor sexuell übertragbaren Infektionen.',
  info_prevention_fertility_title: 'Natürliche Familienplanung (~12–24%)',
  info_prevention_fertility_body:
    'Beobachtung von Eisprung, Basaltemperatur und Zervixschleim. Erfordert Disziplin und ist anfällig für Zyklusänderungen.',
  info_prevention_ec_title: 'Notfallverhütung',
  info_prevention_ec_body:
    'Pille danach oder Kupferspirale innerhalb von 72 bis 120 Stunden nach ungeschütztem Sex.',
  info_prevention_note:
    'Zyklus-Apps allein sind keine zuverlässige Verhütung. Sprich mit einer Ärztin, welche Methode zu dir passt.',

  info_pregnancy_title: 'Wie eine Schwangerschaft abläuft',
  info_pregnancy_intro:
    'Eine Schwangerschaft beginnt, wenn ein Spermium eine Eizelle befruchtet, meist im Eileiter. Die befruchtete Eizelle nistet sich etwa 6 bis 10 Tage später in der Gebärmutter ein.',
  info_pregnancy_lmp:
    'Eine Schwangerschaft wird offiziell vom ersten Tag der letzten Periode (LMP) gerechnet, nicht vom Tag der Empfängnis. Der LMP ist ein bekanntes Datum; die Empfängnis liegt meist etwa 2 Wochen später.',
  info_pregnancy_length:
    'Gesamtdauer: ca. 40 Wochen ab LMP (etwa 38 Wochen ab Empfängnis). 37 bis 42 Wochen gelten als „termingerecht“.',
  info_pregnancy_trimesters_title: 'Die drei Trimester',
  info_pregnancy_trimester_1_title: 'Erstes (Woche 1–12)',
  info_pregnancy_trimester_1_body:
    'Die wichtigsten Organe bilden sich. Die meisten Fehlgeburten ereignen sich in dieser Phase.',
  info_pregnancy_trimester_2_title: 'Zweites (Woche 13–26)',
  info_pregnancy_trimester_2_body:
    'Das Baby wächst schnell. Erste Bewegungen werden meist zwischen Woche 16 und 22 spürbar.',
  info_pregnancy_trimester_3_title: 'Drittes (Woche 27–40)',
  info_pregnancy_trimester_3_body:
    'Das Baby nimmt an Gewicht zu und bereitet sich auf die Geburt vor.',
  info_pregnancy_signs:
    'Frühzeichen sind sehr unterschiedlich und können ausbleibende Periode, Brustspannen, Übelkeit, Müdigkeit und häufiges Wasserlassen umfassen. Sicher bestätigen lässt es sich mit einem Urin- oder Bluttest, danach Vorsorgetermin vereinbaren.',
};

export default de;

const en = {
  app_name: 'Period',

  tab_home: 'Period',
  tab_insights: 'Insights',
  tab_settings: 'Settings',

  next_period_card_empty: 'Log 2 cycles to see prediction',
  next_period_today: 'today',
  next_period_today_label: 'Next period predicted',
  next_period_overdue: '{n}d',
  next_period_overdue_label: 'overdue',
  next_period_days: '{n}',
  next_period_days_label_one: 'day until next period',
  next_period_days_label_other: 'days until next period',

  prediction_ovulation_days: 'Days to ovulation',
  prediction_fertile_window: 'Fertile window',

  btn_start_bleeding: 'Start\nbleeding',
  btn_end_bleeding: 'End\nbleeding',
  btn_ovulation: 'Ovulation',

  modal_title_start: 'Start of bleeding',
  modal_title_end: 'End of bleeding',
  modal_title_ovulation: 'Ovulation',
  modal_subtitle: 'Defaults to today. Tap a previous day to backdate.',
  modal_picked: 'Picked: {date}',
  modal_cancel: 'Cancel',
  modal_save: 'Save',

  insights_title: 'Insights',
  defaults_section: 'Defaults',
  defaults_help: 'Used as a fallback until you have logged 2 cycles.',
  prediction_section: 'Prediction',
  prediction_help: 'Based on your logged cycles',
  prediction_help_insufficient: 'Log 2 cycles to see predictions',
  prediction_insufficient: 'Log 2 cycles to unlock predictions',
  prediction_next_period: 'Next period:',
  prediction_next_ovulation: 'Next ovulation:',
  prediction_fertile_window: 'Fertile window:',
  prediction_cycle_length: 'Predicted cycle length:',
  typical_cycle_length: 'Typical cycle length (days)',
  typical_bleeding_length: 'Typical bleeding length (days)',
  rolling_average_window: 'Rolling-average window (N cycles)',
  stats_section: 'Stats',
  cycles_logged: 'Cycles logged:',
  mean_cycle_length: 'Mean cycle length:',
  mean_bleeding_length: 'Mean bleeding length:',
  none_dash: '—',
  chart_cycle_length: 'Cycle length over time',
  chart_bleeding_length: 'Bleeding length over time',
  chart_empty: 'Need at least 2 data points',
  chart_mean: 'mean {value}d',
  stat_value: '{value} d (±{sd})',

  settings_title: 'Settings',

  widget_section: 'Home-screen widget',
  widget_section_help:
    'Two sizes are available: a medium tile and a 1x1 countdown to your next period. Android only.',
  widget_btn: 'How to add a widget',
  widget_alert_title: 'Add a widget',
  widget_alert_body:
    'Long-press an empty spot on your home screen, tap "Widgets", scroll to "Period", and drag either size onto your home screen:\n\n• Period — medium tile with the day count\n• Period (1x1) — small countdown to your next period start',
  widget_alert_android_only_title: 'Android only',
  widget_alert_android_only_body: 'Home-screen widgets are only available on Android.',

  export_import_section: 'Export / Import',
  export_now_btn: 'Export now (JSON)',
  import_btn: 'Import from JSON',
  import_invalid_title: 'Invalid file',
  import_invalid_body: 'That JSON does not look like a period-app export.',
  import_confirm_title: 'Replace all data?',
  import_confirm_body:
    'Found {n} cycles. This will replace what is currently stored.',
  import_success_title: 'Imported',
  import_success_body: 'Loaded {n} cycles.',
  export_failed_title: 'Export failed',
  import_failed_title: 'Import failed',
  saved_title: 'Saved',
  saved_body: 'Exported to {path}',

  email_section: 'Scheduled email export',
  email_help:
    'On the chosen schedule, a notification reminds you. Tapping it opens a draft in your mail app with the export attached. You tap send — your data never leaves the device until then.',
  email_enabled: 'Enabled',
  email_frequency: 'Frequency',
  email_frequency_weekly: 'weekly',
  email_frequency_monthly: 'monthly',
  email_recipient: 'Recipient',
  email_send_now_btn: 'Email export now',
  email_no_mail_app_title: 'No mail app',
  email_no_mail_app_body:
    'Set up a mail app on this device first to use scheduled export.',
  email_failed_title: 'Email failed',
  permission_needed_title: 'Permission needed',
  permission_needed_body: 'Enable notifications for this app first.',

  upcoming_section: 'Upcoming-period reminder',
  upcoming_help:
    'A one-shot local notification before your predicted next period. You can disable it any time.',
  upcoming_toggle: 'Notify me before my period',
  upcoming_leadtime: 'Lead time (days before)',
  upcoming_notif_title: 'Your period is coming soon',
  upcoming_notif_body_one: 'Predicted to start in about {n} day.',
  upcoming_notif_body_other: 'Predicted to start in about {n} days.',
  email_notif_title: 'Time to email your period data',
  email_notif_body: 'Tap to open a draft with your latest export attached.',

  theme_section: 'Theme',
  theme_pink: 'White & pink',
  theme_blue: 'Black & blue',

  language_section: 'Language',
  language_help:
    'Default follows your device. Pick a specific language below to override.',
  language_auto: 'Auto (system)',

  privacy_footer:
    'All data is stored on this device only. No backend, no analytics, no tracking.',

  legal_section: 'Legal',
  privacy_policy_link: 'Privacy Policy',
  impressum_title: 'Impressum',
  impressum_body: 'Kseniia Gritzki\nGröninger Weg 10/4\n74321 Bietigheim-Bissingen\nDeutschland\n\nContact: knoppninchen@gmail.com',

  pregnancy_register_btn: 'I’m pregnant',
  pregnancy_end_btn: 'End pregnancy',
  pregnancy_card_big: '{n}',
  pregnancy_card_label_one: 'week pregnant',
  pregnancy_card_label_other: 'weeks pregnant',
  pregnancy_card_of: 'of 40 weeks',
  pregnancy_card_extra_one: '+ {d} day',
  pregnancy_card_extra_other: '+ {d} days',
  pregnancy_card_done: 'Past 40 weeks — talk to your provider',
  pregnancy_modal_title: 'Register pregnancy',
  pregnancy_modal_note:
    'Pregnancy is officially counted from the start of your last menstrual period (LMP) and lasts about 40 weeks. Tap a different date to adjust the LMP.',
  pregnancy_modal_lmp_label: 'Last menstrual period:',
  pregnancy_modal_confirm: 'Register',
  pregnancy_no_cycle_title: 'No period logged yet',
  pregnancy_no_cycle_body:
    'Log at least one period start (first day of bleeding) so we can use it as your LMP.',
  pregnancy_end_confirm_title: 'End pregnancy?',
  pregnancy_end_confirm_body:
    'This switches back to the cycle view. Your logged cycles are preserved.',

  pregnancy_history_section: 'Previous pregnancies',
  pregnancy_history_empty: 'No previous pregnancies recorded.',
  pregnancy_history_started: 'LMP: {date}',
  pregnancy_history_ended: 'Ended: {date}',
  pregnancy_history_delete_btn: 'Delete',
  pregnancy_history_delete_confirm_title: 'Delete pregnancy record?',
  pregnancy_history_delete_confirm_body: 'This permanently removes this pregnancy entry.',

  delete_event_title: 'Delete entry',
  delete_bleeding_start: 'Delete period start',
  delete_bleeding_end: 'Delete period end',
  delete_ovulation: 'Delete ovulation',
  delete_confirm: 'Delete',

  welcome_title: 'Welcome to Period',
  welcome_body:
    'Period is free and has no ads because basic period tracking should be basic healthcare.\n\nIf you find it useful, a rating on the app store keeps it alive — it takes 30 seconds and means a lot.',
  welcome_rate_btn: 'Rate on the app store',
  welcome_skip_btn: 'Continue',

  tab_info: 'Info',
  info_title: 'Information',
  info_disclaimer:
    'This is general information, not medical advice. For your specific situation, talk to a clinician.',

  info_tab_cycle: 'Cycle',
  info_tab_colors: 'Colors',
  info_tab_prevention: 'Prevention',
  info_tab_pregnancy: 'Pregnancy',

  info_cycle_title: 'How the menstrual cycle works',
  info_cycle_intro:
    'The menstrual cycle is the monthly process your body goes through in preparation for possible pregnancy. It is counted from day 1 of one period to day 1 of the next.',
  info_cycle_length:
    'Average length: 21 to 35 days. Some variation between cycles is normal.',
  info_cycle_phases_title: 'The four phases',
  info_cycle_phase_menstruation_title: 'Menstruation (about days 1–5)',
  info_cycle_phase_menstruation_body:
    'The uterine lining sheds — this is your period.',
  info_cycle_phase_follicular_title: 'Follicular phase (about days 1–13)',
  info_cycle_phase_follicular_body:
    'Estrogen rises, follicles grow in the ovary, the uterine lining starts to rebuild.',
  info_cycle_phase_ovulation_title: 'Ovulation (around day 14)',
  info_cycle_phase_ovulation_body:
    'A mature egg is released. The fertile window is about 5 days before ovulation plus the day itself.',
  info_cycle_phase_luteal_title: 'Luteal phase (about days 15–28)',
  info_cycle_phase_luteal_body:
    'Progesterone rises. If no pregnancy, hormones drop and the next period starts.',
  info_cycle_note:
    'Cycle length is affected by stress, sleep, illness, weight changes, hormones, and many other factors. Tracking helps you see your own pattern.',

  info_colors_title: 'Period colors and what they mean',
  info_colors_intro:
    'Colour mostly reflects how old the blood is — newer blood is brighter, older blood is darker. Here is a quick guide.',
  info_color_bright_red: 'Bright red',
  info_color_bright_red_desc:
    'Fresh, normal flow. Common during the heaviest days.',
  info_color_dark_red: 'Dark red',
  info_color_dark_red_desc:
    'Slightly older blood — common at the start or end of a period.',
  info_color_brown: 'Brown',
  info_color_brown_desc:
    'Older blood, often at the very end of a period or as spotting.',
  info_color_pink: 'Pink',
  info_color_pink_desc:
    'Light blood mixed with cervical fluid. Can be early bleeding or spotting.',
  info_color_orange: 'Orange',
  info_color_orange_desc:
    'Blood mixed with cervical fluid. Usually fine, but with an unusual odour it can indicate infection — see a clinician.',
  info_color_grey: 'Grey',
  info_color_grey_desc:
    'Can indicate infection or, rarely, miscarriage. See a clinician.',
  info_color_black: 'Black',
  info_color_black_desc:
    'Very old blood. Often normal at the start or end of a period. If it persists, see a clinician.',

  info_prevention_title: 'Pregnancy prevention',
  info_prevention_intro:
    'No method is 100% effective except not having vaginal sex. The percentages below are typical-use failure rates over one year — how often pregnancy happens with real-world use.',
  info_prevention_pill_title: 'Pill, patch, or ring (~7%)',
  info_prevention_pill_body: 'Daily, weekly, or monthly hormonal contraception.',
  info_prevention_iud_title: 'IUD, hormonal or copper (<1%)',
  info_prevention_iud_body:
    'Long-acting and reversible. Inserted by a clinician, lasts 3 to 10 years.',
  info_prevention_implant_title: 'Implant (<1%)',
  info_prevention_implant_body:
    'A small rod placed under the skin of the arm. Lasts about 3 years.',
  info_prevention_injection_title: 'Injection (~4%)',
  info_prevention_injection_body: 'Hormonal shot every 12 weeks.',
  info_prevention_condom_title: 'Condoms (~13%)',
  info_prevention_condom_body:
    'External or internal. Also reduce risk of sexually transmitted infections.',
  info_prevention_fertility_title: 'Fertility-awareness methods (~12–24%)',
  info_prevention_fertility_body:
    'Tracking ovulation, basal temperature, and cervical fluid. Requires discipline and is sensitive to cycle changes.',
  info_prevention_ec_title: 'Emergency contraception',
  info_prevention_ec_body:
    'Pills, or a copper IUD, within 72 to 120 hours after unprotected sex.',
  info_prevention_note:
    'Cycle-tracking apps alone are not reliable contraception. Talk to a clinician about which method fits your health and life.',

  info_pregnancy_title: 'How pregnancy works',
  info_pregnancy_intro:
    'Pregnancy begins when a sperm fertilises an egg, usually in a fallopian tube. The fertilised egg implants in the uterus about 6 to 10 days later.',
  info_pregnancy_lmp:
    'Pregnancy is officially counted from the first day of your last menstrual period (LMP), not from the day of conception. The LMP is a known date; conception is usually about 2 weeks later.',
  info_pregnancy_length:
    'Total length: about 40 weeks from LMP (around 38 weeks from conception). 37 to 42 weeks counts as full term.',
  info_pregnancy_trimesters_title: 'The three trimesters',
  info_pregnancy_trimester_1_title: 'First (week 1–12)',
  info_pregnancy_trimester_1_body:
    'Major organs form. Most miscarriages happen during this phase.',
  info_pregnancy_trimester_2_title: 'Second (week 13–26)',
  info_pregnancy_trimester_2_body:
    'The baby grows quickly. First movements are usually felt between 16 and 22 weeks.',
  info_pregnancy_trimester_3_title: 'Third (week 27–40)',
  info_pregnancy_trimester_3_body:
    'The baby gains weight and prepares for birth.',
  info_pregnancy_signs:
    'Early signs vary widely and can include a missed period, breast tenderness, nausea, fatigue, and frequent urination. Confirm with a urine or blood test, then book a prenatal appointment.',
};

export type Messages = typeof en;
export default en;

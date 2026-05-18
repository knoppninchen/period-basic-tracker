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
};

export type Messages = typeof en;
export default en;

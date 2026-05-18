import type { Messages } from './en';

const ar: Messages = {
  app_name: 'الدورة',

  tab_home: 'الدورة',
  tab_insights: 'الإحصاءات',
  tab_settings: 'الإعدادات',

  next_period_card_empty: 'سجّلي دورتين لرؤية التوقّع',
  next_period_today: 'اليوم',
  next_period_today_label: 'الدورة المتوقعة',
  next_period_overdue: '{n}ي',
  next_period_overdue_label: 'تأخّر',
  next_period_days: '{n}',
  next_period_days_label_one: 'يوم حتى الدورة القادمة',
  next_period_days_label_other: 'أيام حتى الدورة القادمة',

  btn_start_bleeding: 'بداية\nالنزيف',
  btn_end_bleeding: 'نهاية\nالنزيف',
  btn_ovulation: 'الإباضة',

  modal_title_start: 'بداية النزيف',
  modal_title_end: 'نهاية النزيف',
  modal_title_ovulation: 'الإباضة',
  modal_subtitle: 'اليوم افتراضياً. اضغطي على يوم سابق لتعديل التاريخ.',
  modal_picked: 'المختار: {date}',
  modal_cancel: 'إلغاء',
  modal_save: 'حفظ',

  insights_title: 'الإحصاءات',
  defaults_section: 'القيم الافتراضية',
  defaults_help: 'تُستخدم إلى أن تسجّلي دورتين.',
  typical_cycle_length: 'الطول النموذجي للدورة (أيام)',
  typical_bleeding_length: 'المدة النموذجية للنزيف (أيام)',
  rolling_average_window: 'نافذة المتوسط المتحرّك (عدد الدورات)',
  stats_section: 'القيم',
  cycles_logged: 'الدورات المسجَّلة:',
  mean_cycle_length: 'متوسط طول الدورة:',
  mean_bleeding_length: 'متوسط مدة النزيف:',
  none_dash: '—',
  chart_cycle_length: 'طول الدورة مع الوقت',
  chart_bleeding_length: 'مدة النزيف مع الوقت',
  chart_empty: 'يلزم نقطتا بيانات على الأقل',
  chart_mean: 'المتوسط {value}ي',
  stat_value: '{value} ي (±{sd})',

  settings_title: 'الإعدادات',

  widget_section: 'أداة الشاشة الرئيسية',
  widget_section_help:
    'مقاسان متاحان: مربّع متوسط وعدّ تنازلي 1×1 حتى دورتك القادمة. أندرويد فقط.',
  widget_btn: 'كيف تضيفين الأداة',
  widget_alert_title: 'إضافة الأداة',
  widget_alert_body:
    'اضغطي مطوّلاً على مكان فارغ على الشاشة الرئيسية، ثم «الأدوات»، ومرّري إلى «الدورة»، واسحبي المقاس المطلوب:\n\n• الدورة — مربّع متوسط مع عدد الأيام\n• الدورة (1×1) — عدّ تنازلي صغير حتى بداية الدورة القادمة',
  widget_alert_android_only_title: 'أندرويد فقط',
  widget_alert_android_only_body:
    'أدوات الشاشة الرئيسية متاحة على أندرويد فقط.',

  export_import_section: 'تصدير / استيراد',
  export_now_btn: 'تصدير الآن (JSON)',
  import_btn: 'استيراد من JSON',
  import_invalid_title: 'ملف غير صالح',
  import_invalid_body: 'هذا الملف لا يبدو تصديراً للتطبيق.',
  import_confirm_title: 'استبدال جميع البيانات؟',
  import_confirm_body:
    'تم العثور على {n} دورات. سيستبدل ذلك البيانات الحالية.',
  import_success_title: 'تم الاستيراد',
  import_success_body: 'تم تحميل {n} دورات.',
  export_failed_title: 'فشل التصدير',
  import_failed_title: 'فشل الاستيراد',
  saved_title: 'تم الحفظ',
  saved_body: 'تم التصدير إلى {path}',

  email_section: 'تصدير عبر البريد الإلكتروني المجدول',
  email_help:
    'وفق الجدول المختار، يصلك إشعار يذكّرك. عند الضغط عليه يفتح مسوّدة في تطبيق البريد لديك مع المرفق. تضغطين «إرسال» — لا تغادر بياناتك جهازك حتى هذه اللحظة.',
  email_enabled: 'مفعّل',
  email_frequency: 'التكرار',
  email_frequency_weekly: 'أسبوعي',
  email_frequency_monthly: 'شهري',
  email_recipient: 'المستلم',
  email_send_now_btn: 'إرسال التصدير الآن',
  email_no_mail_app_title: 'لا يوجد تطبيق بريد',
  email_no_mail_app_body:
    'اضبطي تطبيق بريد على هذا الجهاز أولاً لاستخدام التصدير المجدول.',
  email_failed_title: 'فشل الإرسال',
  permission_needed_title: 'يلزم الإذن',
  permission_needed_body: 'فعّلي إشعارات هذا التطبيق أولاً.',

  upcoming_section: 'تذكير قبل الدورة',
  upcoming_help:
    'إشعار محلي لمرّة واحدة قبل الدورة المتوقعة. يمكن إيقافه في أي وقت.',
  upcoming_toggle: 'ذكّريني قبل دورتي',
  upcoming_leadtime: 'المدة قبلها (أيام)',
  upcoming_notif_title: 'دورتك قريبة',
  upcoming_notif_body_one: 'من المتوقع أن تبدأ بعد نحو {n} يوم.',
  upcoming_notif_body_other: 'من المتوقع أن تبدأ بعد نحو {n} أيام.',
  email_notif_title: 'حان وقت إرسال بياناتك عبر البريد',
  email_notif_body: 'اضغطي لفتح مسوّدة مع آخر تصدير.',

  theme_section: 'السمة',
  theme_pink: 'أبيض ووردي',
  theme_blue: 'أسود وأزرق',

  language_section: 'اللغة',
  language_help:
    'الافتراضي هو لغة الجهاز. اختاري لغة من الأسفل لتجاوز ذلك.',
  language_auto: 'تلقائي (النظام)',

  privacy_footer:
    'تُحفظ جميع البيانات على هذا الجهاز فقط. لا خادم، لا تحليلات، لا تتبّع.',

  pregnancy_register_btn: 'أنا حامل',
  pregnancy_end_btn: 'إنهاء الحمل',
  pregnancy_card_big: '{n}',
  pregnancy_card_label_one: 'أسبوع حمل',
  pregnancy_card_label_other: 'أسابيع حمل',
  pregnancy_card_of: 'من 40 أسبوعاً',
  pregnancy_card_extra_one: '+ {d} يوم',
  pregnancy_card_extra_other: '+ {d} أيام',
  pregnancy_card_done: 'تجاوزتِ 40 أسبوعاً — راجعي مقدم الرعاية',
  pregnancy_modal_title: 'تسجيل الحمل',
  pregnancy_modal_note:
    'يُحتسب الحمل رسمياً من بداية آخر دورة شهرية (LMP) ويستمر حوالي 40 أسبوعاً. اضغطي على تاريخ آخر لتعديل LMP.',
  pregnancy_modal_lmp_label: 'آخر دورة شهرية:',
  pregnancy_modal_confirm: 'تسجيل',
  pregnancy_no_cycle_title: 'لم تُسجَّل دورة بعد',
  pregnancy_no_cycle_body:
    'سجّلي أولاً بداية دورة واحدة على الأقل (أول يوم نزيف) لاستخدامها كـ LMP.',
  pregnancy_end_confirm_title: 'إنهاء الحمل؟',
  pregnancy_end_confirm_body:
    'سيعيدكِ ذلك إلى عرض الدورات. تُحفظ الدورات المسجلة كما هي.',
};

export default ar;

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

  prediction_ovulation_days: 'أيام حتى الإباضة',
  prediction_fertile_window: 'فترة الخصوبة',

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
  prediction_section: 'التوقّع',
  prediction_help: 'بناءً على دوراتك المسجّلة',
  prediction_help_insufficient: 'سجّلي دورتين لرؤية التوقّعات',
  prediction_insufficient: 'سجّلي دورتين لفتح التوقّعات',
  prediction_next_period: 'الدورة القادمة:',
  prediction_next_ovulation: 'الإباضة القادمة:',
  prediction_fertile_window: 'الفترة الخصبة:',
  prediction_cycle_length: 'طول الدورة المتوقّع:',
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

  legal_section: 'قانوني',
  privacy_policy_link: 'سياسة الخصوصية',
  impressum_title: 'بيانات المطوّر',
  impressum_body: 'Kseniia Gritzki\nGröninger Weg 10/4\n74321 Bietigheim-Bissingen\nDeutschland\n\nالتواصل: knoppninchen@gmail.com',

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

  pregnancy_history_section: 'حمل سابق',
  pregnancy_history_empty: 'لا توجد حمل سابقة مسجلة.',
  pregnancy_history_started: 'LMP: {date}',
  pregnancy_history_ended: 'انتهى: {date}',
  pregnancy_history_delete_btn: 'حذف',
  pregnancy_history_delete_confirm_title: 'حذف سجل الحمل؟',
  pregnancy_history_delete_confirm_body: 'سيُحذف هذا الإدخال نهائياً.',

  delete_event_title: 'حذف إدخال',
  delete_bleeding_start: 'حذف بداية الدورة',
  delete_bleeding_end: 'حذف نهاية الدورة',
  delete_ovulation: 'حذف الإباضة',
  delete_confirm: 'حذف',

  welcome_title: 'مرحباً بك في Period',
  welcome_body:
    'التطبيق مجاني وبدون إعلانات لأن تتبع الدورة الشهرية يجب أن يكون متاحاً للجميع كجزء من الرعاية الصحية الأساسية.\n\nإذا أعجبك التطبيق، تقييمك في متجر التطبيقات يساعد كثيراً — يستغرق 30 ثانية فقط.',
  welcome_rate_btn: 'تقييم في المتجر',
  welcome_skip_btn: 'متابعة',

  tab_info: 'معلومات',
  info_title: 'معلومات',
  info_disclaimer:
    'هذه معلومات عامة وليست استشارة طبية. لحالتك الخاصة، استشيري مقدم الرعاية الصحية.',

  info_tab_cycle: 'الدورة',
  info_tab_colors: 'الألوان',
  info_tab_prevention: 'الوقاية',
  info_tab_pregnancy: 'الحمل',

  info_cycle_title: 'كيف تعمل الدورة الشهرية',
  info_cycle_intro:
    'الدورة الشهرية هي العملية الشهرية التي يستعد بها الجسم لحمل محتمل. تُحتسب من اليوم الأول للدورة إلى اليوم الأول للدورة التالية.',
  info_cycle_length:
    'المدة المتوسطة: من 21 إلى 35 يوماً. وجود اختلاف بسيط بين الدورات أمر طبيعي.',
  info_cycle_phases_title: 'المراحل الأربع',
  info_cycle_phase_menstruation_title: 'الحيض (تقريباً اليوم 1–5)',
  info_cycle_phase_menstruation_body:
    'تتساقط بطانة الرحم — وهذه هي الدورة.',
  info_cycle_phase_follicular_title: 'الطور الجريبي (تقريباً اليوم 1–13)',
  info_cycle_phase_follicular_body:
    'يرتفع الإستروجين، تنمو الجريبات في المبيض، وتتجدد بطانة الرحم.',
  info_cycle_phase_ovulation_title: 'الإباضة (حوالي اليوم 14)',
  info_cycle_phase_ovulation_body:
    'تُطلَق بويضة ناضجة. النافذة الخصبة حوالي 5 أيام قبل الإباضة بالإضافة إلى يوم الإباضة نفسه.',
  info_cycle_phase_luteal_title: 'الطور الأصفري (تقريباً اليوم 15–28)',
  info_cycle_phase_luteal_body:
    'يرتفع البروجستيرون. إذا لم يحدث حمل، تنخفض الهرمونات وتبدأ الدورة التالية.',
  info_cycle_note:
    'تتأثر مدة الدورة بالتوتر والنوم والمرض وتغيرات الوزن والهرمونات وعوامل أخرى. التسجيل يساعدك على رؤية نمطك الخاص.',

  info_colors_title: 'ألوان الدورة وما تعنيه',
  info_colors_intro:
    'يعكس اللون عادة عمر الدم: الجديد أفتح والقديم أغمق. دليل سريع.',
  info_color_bright_red: 'أحمر زاهٍ',
  info_color_bright_red_desc:
    'تدفق طازج وطبيعي. شائع في الأيام الأكثر غزارة.',
  info_color_dark_red: 'أحمر داكن',
  info_color_dark_red_desc:
    'دم أقدم قليلاً — شائع في بداية أو نهاية الدورة.',
  info_color_brown: 'بني',
  info_color_brown_desc:
    'دم قديم، غالباً في نهاية الدورة أو كتبقيع بسيط.',
  info_color_pink: 'وردي',
  info_color_pink_desc:
    'دم خفيف ممزوج بمخاط عنق الرحم. قد يكون نزفاً مبكراً أو تبقيعاً.',
  info_color_orange: 'برتقالي',
  info_color_orange_desc:
    'دم ممزوج بمخاط عنق الرحم. عادةً طبيعي، لكنه مع رائحة غير معتادة قد يدل على عدوى — راجعي طبيبتك.',
  info_color_grey: 'رمادي',
  info_color_grey_desc:
    'قد يدل على عدوى، أو نادراً على إجهاض. راجعي مقدم الرعاية.',
  info_color_black: 'أسود',
  info_color_black_desc:
    'دم قديم جداً. غالباً طبيعي في بداية أو نهاية الدورة. إذا استمر، راجعي طبيبتك.',

  info_prevention_title: 'الوقاية من الحمل',
  info_prevention_intro:
    'لا توجد طريقة فعّالة 100% سوى الامتناع عن الجماع المهبلي. النسب أدناه هي معدلات الفشل في الاستخدام المعتاد خلال سنة — كم مرة يحدث الحمل في الاستخدام الفعلي.',
  info_prevention_pill_title: 'حبوب أو لاصقة أو حلقة (~7%)',
  info_prevention_pill_body:
    'وسائل هرمونية تُؤخذ يومياً أو أسبوعياً أو شهرياً.',
  info_prevention_iud_title: 'اللولب، الهرموني أو النحاسي (<1%)',
  info_prevention_iud_body:
    'طويل المفعول وقابل للإزالة. يضعه مقدم الرعاية، ويدوم من 3 إلى 10 سنوات.',
  info_prevention_implant_title: 'الشريحة (<1%)',
  info_prevention_implant_body:
    'قضيب صغير يُوضع تحت جلد الذراع. يدوم نحو 3 سنوات.',
  info_prevention_injection_title: 'الحقنة (~4%)',
  info_prevention_injection_body: 'حقنة هرمونية كل 12 أسبوعاً.',
  info_prevention_condom_title: 'الواقي الذكري/الأنثوي (~13%)',
  info_prevention_condom_body:
    'خارجي أو داخلي. يقلل أيضاً خطر الأمراض المنقولة جنسياً.',
  info_prevention_fertility_title: 'طرق الوعي بالخصوبة (~12–24%)',
  info_prevention_fertility_body:
    'تتبع الإباضة ودرجة الحرارة الأساسية ومخاط عنق الرحم. يتطلب انضباطاً ويتأثر بتغيرات الدورة.',
  info_prevention_ec_title: 'الوقاية الطارئة',
  info_prevention_ec_body:
    'حبوب أو لولب نحاسي خلال 72 إلى 120 ساعة بعد الجماع غير المحمي.',
  info_prevention_note:
    'تطبيقات تتبع الدورة وحدها ليست وسيلة موثوقة. استشيري مقدم الرعاية لاختيار الطريقة المناسبة لك.',

  info_pregnancy_title: 'كيف يحدث الحمل',
  info_pregnancy_intro:
    'يبدأ الحمل عند تخصيب الحيوان المنوي للبويضة، عادةً في قناة فالوب. تنغرس البويضة المخصبة في الرحم بعد نحو 6 إلى 10 أيام.',
  info_pregnancy_lmp:
    'يُحتسب الحمل رسمياً من أول يوم في آخر دورة شهرية (LMP)، وليس من يوم الإخصاب. LMP تاريخ معروف؛ بينما يحدث الإخصاب عادة بعد نحو أسبوعين.',
  info_pregnancy_length:
    'المدة الكلية: حوالي 40 أسبوعاً من LMP (نحو 38 أسبوعاً من الإخصاب). من 37 إلى 42 أسبوعاً يُعدّ حملاً مكتمل المدة.',
  info_pregnancy_trimesters_title: 'الفصول الثلاثة',
  info_pregnancy_trimester_1_title: 'الأول (الأسابيع 1–12)',
  info_pregnancy_trimester_1_body:
    'تتشكل الأعضاء الرئيسية. تحدث معظم حالات الإجهاض في هذه المرحلة.',
  info_pregnancy_trimester_2_title: 'الثاني (الأسابيع 13–26)',
  info_pregnancy_trimester_2_body:
    'ينمو الجنين بسرعة. تُحس الحركات الأولى عادة بين الأسبوع 16 و22.',
  info_pregnancy_trimester_3_title: 'الثالث (الأسابيع 27–40)',
  info_pregnancy_trimester_3_body:
    'يكتسب الجنين الوزن ويستعد للولادة.',
  info_pregnancy_signs:
    'تتفاوت العلامات المبكرة كثيراً: انقطاع الدورة، حساسية الثدي، الغثيان، التعب، كثرة التبول. أكّدي بفحص بول أو دم، ثم حدّدي موعداً للمتابعة.',
};

export default ar;

import type { Messages } from './en';

const uk: Messages = {
  app_name: 'Місячні',

  tab_home: 'Місячні',
  tab_insights: 'Статистика',
  tab_settings: 'Налаштування',

  next_period_card_empty: 'Запиши 2 цикли, щоб побачити прогноз',
  next_period_today: 'сьогодні',
  next_period_today_label: 'Очікуються наступні місячні',
  next_period_overdue: '{n}д',
  next_period_overdue_label: 'затримка',
  next_period_days: '{n}',
  next_period_days_label_one: 'день до наступних місячних',
  next_period_days_label_other: 'днів до наступних місячних',

  btn_start_bleeding: 'Початок\nкровотечі',
  btn_end_bleeding: 'Кінець\nкровотечі',
  btn_ovulation: 'Овуляція',

  modal_title_start: 'Початок кровотечі',
  modal_title_end: 'Кінець кровотечі',
  modal_title_ovulation: 'Овуляція',
  modal_subtitle: 'За замовчуванням — сьогодні. Торкнись попереднього дня, щоб змінити.',
  modal_picked: 'Обрано: {date}',
  modal_cancel: 'Скасувати',
  modal_save: 'Зберегти',

  insights_title: 'Статистика',
  defaults_section: 'Значення за замовчуванням',
  defaults_help: 'Використовуються, поки не записано 2 цикли.',
  typical_cycle_length: 'Типова довжина циклу (днів)',
  typical_bleeding_length: 'Типова тривалість кровотечі (днів)',
  rolling_average_window: 'Вікно ковзного середнього (N циклів)',
  stats_section: 'Показники',
  cycles_logged: 'Записаних циклів:',
  mean_cycle_length: 'Середня довжина циклу:',
  mean_bleeding_length: 'Середня тривалість кровотечі:',
  none_dash: '—',
  chart_cycle_length: 'Довжина циклу з часом',
  chart_bleeding_length: 'Тривалість кровотечі з часом',
  chart_empty: 'Потрібно мінімум 2 значення',
  chart_mean: 'середнє {value}д',
  stat_value: '{value} д (±{sd})',

  settings_title: 'Налаштування',

  widget_section: 'Віджет на головному екрані',
  widget_section_help:
    'Два розміри: середня плитка та зворотний відлік 1×1 до наступних місячних. Лише Android.',
  widget_btn: 'Як додати віджет',
  widget_alert_title: 'Додати віджет',
  widget_alert_body:
    'Утримуй порожнє місце на головному екрані, торкнись «Віджети», прокрути до «Місячні» та перетягни потрібний розмір:\n\n• Місячні — середня плитка з лічильником днів\n• Місячні (1×1) — невеликий зворотний відлік до початку наступних місячних',
  widget_alert_android_only_title: 'Лише Android',
  widget_alert_android_only_body:
    'Віджети головного екрана доступні лише на Android.',

  export_import_section: 'Експорт / Імпорт',
  export_now_btn: 'Експортувати зараз (JSON)',
  import_btn: 'Імпортувати з JSON',
  import_invalid_title: 'Невірний файл',
  import_invalid_body: 'Цей JSON не схожий на експорт застосунку.',
  import_confirm_title: 'Замінити всі дані?',
  import_confirm_body:
    'Знайдено {n} циклів. Це замінить поточні дані.',
  import_success_title: 'Імпортовано',
  import_success_body: 'Завантажено {n} циклів.',
  export_failed_title: 'Помилка експорту',
  import_failed_title: 'Помилка імпорту',
  saved_title: 'Збережено',
  saved_body: 'Експортовано в {path}',

  email_section: 'Експорт e-mail за розкладом',
  email_help:
    'У вибраний час приходить сповіщення. Натиснувши, відкривається чернетка у твоєму поштовому застосунку з прикріпленим експортом. Ти натискаєш «Надіслати» — до цього моменту дані не залишають пристрій.',
  email_enabled: 'Увімкнено',
  email_frequency: 'Частота',
  email_frequency_weekly: 'щотижня',
  email_frequency_monthly: 'щомісяця',
  email_recipient: 'Отримувач',
  email_send_now_btn: 'Надіслати експорт зараз',
  email_no_mail_app_title: 'Немає поштового застосунку',
  email_no_mail_app_body:
    'Спочатку налаштуй поштовий застосунок на цьому пристрої.',
  email_failed_title: 'Помилка надсилання',
  permission_needed_title: 'Потрібен дозвіл',
  permission_needed_body: 'Спочатку дозволь сповіщення для цього застосунку.',

  upcoming_section: 'Нагадування перед місячними',
  upcoming_help:
    'Одноразове локальне сповіщення перед очікуваним початком наступних місячних. Можна вимкнути будь-коли.',
  upcoming_toggle: 'Повідомляти перед місячними',
  upcoming_leadtime: 'За скільки днів (заздалегідь)',
  upcoming_notif_title: 'Скоро твої місячні',
  upcoming_notif_body_one: 'Очікуваний початок приблизно через {n} день.',
  upcoming_notif_body_other: 'Очікуваний початок приблизно через {n} днів.',
  email_notif_title: 'Час надіслати дані e-mailʼом',
  email_notif_body: 'Натисни, щоб відкрити чернетку з останнім експортом.',

  theme_section: 'Тема',
  theme_pink: 'Білий і рожевий',
  theme_blue: 'Чорний і синій',

  language_section: 'Мова',
  language_help:
    'За замовчуванням використовується мова пристрою. Обери нижче, щоб замінити.',
  language_auto: 'Автоматично (система)',

  privacy_footer:
    'Усі дані зберігаються лише на цьому пристрої. Без сервера, без аналітики, без стеження.',

  pregnancy_register_btn: 'Я вагітна',
  pregnancy_end_btn: 'Завершити вагітність',
  pregnancy_card_big: '{n}',
  pregnancy_card_label_one: 'тиждень вагітності',
  pregnancy_card_label_other: 'тижнів вагітності',
  pregnancy_card_of: 'з 40 тижнів',
  pregnancy_card_extra_one: '+ {d} день',
  pregnancy_card_extra_other: '+ {d} дн.',
  pregnancy_card_done: 'Понад 40 тижнів — звернись до лікаря',
  pregnancy_modal_title: 'Зареєструвати вагітність',
  pregnancy_modal_note:
    'Вагітність офіційно рахується від першого дня останньої менструації (LMP) і триває приблизно 40 тижнів. Торкнись іншої дати, щоб змінити LMP.',
  pregnancy_modal_lmp_label: 'Остання менструація:',
  pregnancy_modal_confirm: 'Зареєструвати',
  pregnancy_no_cycle_title: 'Місячні ще не записані',
  pregnancy_no_cycle_body:
    'Спочатку запиши хоча б один початок місячних (перший день кровотечі), щоб використати як LMP.',
  pregnancy_end_confirm_title: 'Завершити вагітність?',
  pregnancy_end_confirm_body:
    'Це поверне до перегляду циклів. Записані цикли збережуться.',
};

export default uk;

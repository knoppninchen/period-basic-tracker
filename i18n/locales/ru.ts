import type { Messages } from './en';

const ru: Messages = {
  app_name: 'Месячные',

  tab_home: 'Месячные',
  tab_insights: 'Статистика',
  tab_settings: 'Настройки',

  next_period_card_empty: 'Запиши 2 цикла, чтобы увидеть прогноз',
  next_period_today: 'сегодня',
  next_period_today_label: 'Ожидаются следующие месячные',
  next_period_overdue: '{n}д',
  next_period_overdue_label: 'задержка',
  next_period_days: '{n}',
  next_period_days_label_one: 'день до следующих месячных',
  next_period_days_label_other: 'дней до следующих месячных',

  btn_start_bleeding: 'Начало\nкровотечения',
  btn_end_bleeding: 'Конец\nкровотечения',
  btn_ovulation: 'Овуляция',

  modal_title_start: 'Начало кровотечения',
  modal_title_end: 'Конец кровотечения',
  modal_title_ovulation: 'Овуляция',
  modal_subtitle: 'По умолчанию — сегодня. Коснись прошедшего дня, чтобы изменить.',
  modal_picked: 'Выбрано: {date}',
  modal_cancel: 'Отмена',
  modal_save: 'Сохранить',

  insights_title: 'Статистика',
  defaults_section: 'Значения по умолчанию',
  defaults_help: 'Используются, пока не записано 2 цикла.',
  typical_cycle_length: 'Обычная длина цикла (дней)',
  typical_bleeding_length: 'Обычная длительность кровотечения (дней)',
  rolling_average_window: 'Окно скользящего среднего (N циклов)',
  stats_section: 'Показатели',
  cycles_logged: 'Записанных циклов:',
  mean_cycle_length: 'Средняя длина цикла:',
  mean_bleeding_length: 'Средняя длительность кровотечения:',
  none_dash: '—',
  chart_cycle_length: 'Длина цикла со временем',
  chart_bleeding_length: 'Длительность кровотечения со временем',
  chart_empty: 'Нужно минимум 2 значения',
  chart_mean: 'среднее {value}д',
  stat_value: '{value} д (±{sd})',

  settings_title: 'Настройки',

  widget_section: 'Виджет на главном экране',
  widget_section_help:
    'Два размера: средняя плитка и обратный отсчёт 1×1 до следующих месячных. Только Android.',
  widget_btn: 'Как добавить виджет',
  widget_alert_title: 'Добавить виджет',
  widget_alert_body:
    'Удерживай палец на свободном месте главного экрана, выбери «Виджеты», прокрути до «Месячные» и перетащи нужный размер:\n\n• Месячные — средняя плитка со счётчиком дней\n• Месячные (1×1) — маленький обратный отсчёт до начала следующих месячных',
  widget_alert_android_only_title: 'Только Android',
  widget_alert_android_only_body:
    'Виджеты главного экрана доступны только на Android.',

  export_import_section: 'Экспорт / Импорт',
  export_now_btn: 'Экспорт сейчас (JSON)',
  import_btn: 'Импорт из JSON',
  import_invalid_title: 'Неверный файл',
  import_invalid_body: 'Этот JSON не похож на экспорт приложения.',
  import_confirm_title: 'Заменить все данные?',
  import_confirm_body:
    'Найдено {n} циклов. Это заменит текущие данные.',
  import_success_title: 'Импортировано',
  import_success_body: 'Загружено {n} циклов.',
  export_failed_title: 'Ошибка экспорта',
  import_failed_title: 'Ошибка импорта',
  saved_title: 'Сохранено',
  saved_body: 'Экспортировано в {path}',

  email_section: 'Экспорт по e-mail по расписанию',
  email_help:
    'По выбранному расписанию приходит уведомление. По нажатию открывается черновик письма в твоём почтовом приложении с прикреплённым экспортом. Ты нажимаешь «Отправить» — данные не покидают устройство до этого момента.',
  email_enabled: 'Включено',
  email_frequency: 'Частота',
  email_frequency_weekly: 'еженедельно',
  email_frequency_monthly: 'ежемесячно',
  email_recipient: 'Получатель',
  email_send_now_btn: 'Отправить экспорт сейчас',
  email_no_mail_app_title: 'Нет почтового приложения',
  email_no_mail_app_body:
    'Сначала настрой почтовое приложение на этом устройстве.',
  email_failed_title: 'Ошибка отправки',
  permission_needed_title: 'Нужно разрешение',
  permission_needed_body: 'Сначала разреши уведомления для приложения.',

  upcoming_section: 'Напоминание о месячных',
  upcoming_help:
    'Одноразовое локальное уведомление перед ожидаемым началом следующих месячных. Можно отключить в любой момент.',
  upcoming_toggle: 'Уведомлять до начала месячных',
  upcoming_leadtime: 'За сколько дней (заранее)',
  upcoming_notif_title: 'Скоро твои месячные',
  upcoming_notif_body_one: 'Ожидаемое начало через примерно {n} день.',
  upcoming_notif_body_other: 'Ожидаемое начало через примерно {n} дней.',
  email_notif_title: 'Пора отправить данные по e-mail',
  email_notif_body: 'Нажми, чтобы открыть черновик с последним экспортом.',

  theme_section: 'Тема',
  theme_pink: 'Белый и розовый',
  theme_blue: 'Чёрный и синий',

  language_section: 'Язык',
  language_help:
    'По умолчанию используется язык устройства. Выбери язык ниже, чтобы переопределить.',
  language_auto: 'Автоматически (система)',

  privacy_footer:
    'Все данные хранятся только на этом устройстве. Нет сервера, нет аналитики, нет слежки.',
};

export default ru;

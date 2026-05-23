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

  prediction_ovulation_days: 'Дней до овуляции',
  prediction_fertile_window: 'Фертильное окно',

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
  prediction_section: 'Прогноз',
  prediction_help: 'На основе твоих записанных циклов',
  prediction_help_insufficient: 'Запиши 2 цикла, чтобы увидеть прогнозы',
  prediction_insufficient: 'Запиши 2 цикла, чтобы разблокировать прогнозы',
  prediction_next_period: 'Следующие месячные:',
  prediction_next_ovulation: 'Следующая овуляция:',
  prediction_fertile_window: 'Фертильное окно:',
  prediction_cycle_length: 'Предсказанная длина цикла:',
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

  legal_section: 'Правовая информация',
  privacy_policy_link: 'Политика конфиденциальности',
  impressum_title: 'Выходные данные',
  impressum_body: 'Kseniia Gritzki\nGröninger Weg 10/4\n74321 Bietigheim-Bissingen\nDeutschland\n\nКонтакт: knoppninchen@gmail.com',

  pregnancy_register_btn: 'Я беременна',
  pregnancy_end_btn: 'Завершить беременность',
  pregnancy_card_big: '{n}',
  pregnancy_card_label_one: 'неделя беременности',
  pregnancy_card_label_other: 'недель беременности',
  pregnancy_card_of: 'из 40 недель',
  pregnancy_card_extra_one: '+ {d} день',
  pregnancy_card_extra_other: '+ {d} дн.',
  pregnancy_card_done: 'Более 40 недель — обратись к врачу',
  pregnancy_modal_title: 'Зарегистрировать беременность',
  pregnancy_modal_note:
    'Беременность официально считается с первого дня последней менструации (LMP) и длится примерно 40 недель. Коснись другой даты, чтобы изменить LMP.',
  pregnancy_modal_lmp_label: 'Последняя менструация:',
  pregnancy_modal_confirm: 'Зарегистрировать',
  pregnancy_no_cycle_title: 'Месячные ещё не записаны',
  pregnancy_no_cycle_body:
    'Сначала запиши хотя бы одно начало месячных (первый день кровотечения), чтобы использовать как LMP.',
  pregnancy_end_confirm_title: 'Завершить беременность?',
  pregnancy_end_confirm_body:
    'Это вернёт тебя к виду циклов. Твои записанные циклы сохранятся.',

  pregnancy_history_section: 'Прошлые беременности',
  pregnancy_history_empty: 'Нет записей о прошлых беременностях.',
  pregnancy_history_started: 'LMP: {date}',
  pregnancy_history_ended: 'Завершена: {date}',
  pregnancy_history_delete_btn: 'Удалить',
  pregnancy_history_delete_confirm_title: 'Удалить запись о беременности?',
  pregnancy_history_delete_confirm_body: 'Эта запись будет удалена безвозвратно.',

  delete_event_title: 'Удалить запись',
  delete_bleeding_start: 'Удалить начало месячных',
  delete_bleeding_end: 'Удалить конец месячных',
  delete_ovulation: 'Удалить овуляцию',
  delete_confirm: 'Удалить',

  welcome_title: 'Добро пожаловать в Месячные',
  welcome_body:
    'Месячные — бесплатное приложение без рекламы, потому что базовое отслеживание цикла должно быть доступно каждому.\n\nЕсли приложение нравится, оцени его в магазине — это занимает 30 секунд и очень помогает.',
  welcome_rate_btn: 'Оценить в магазине',
  welcome_skip_btn: 'Продолжить',

  tab_info: 'Инфо',
  info_title: 'Информация',
  info_disclaimer:
    'Это общая информация, а не медицинская консультация. По своей ситуации обратись к врачу.',

  info_tab_cycle: 'Цикл',
  info_tab_colors: 'Цвета',
  info_tab_prevention: 'Контрацепция',
  info_tab_pregnancy: 'Беременность',

  info_cycle_title: 'Как работает менструальный цикл',
  info_cycle_intro:
    'Менструальный цикл — ежемесячный процесс, которым организм готовится к возможной беременности. Он считается от 1-го дня одной менструации до 1-го дня следующей.',
  info_cycle_length:
    'Средняя длина: 21–35 дней. Небольшие отклонения между циклами — это нормально.',
  info_cycle_phases_title: 'Четыре фазы',
  info_cycle_phase_menstruation_title: 'Менструация (примерно дни 1–5)',
  info_cycle_phase_menstruation_body:
    'Слизистая матки отторгается — это и есть месячные.',
  info_cycle_phase_follicular_title: 'Фолликулярная фаза (примерно дни 1–13)',
  info_cycle_phase_follicular_body:
    'Растёт уровень эстрогена, в яичнике созревают фолликулы, слизистая матки восстанавливается.',
  info_cycle_phase_ovulation_title: 'Овуляция (около 14-го дня)',
  info_cycle_phase_ovulation_body:
    'Выходит зрелая яйцеклетка. Фертильное окно — примерно 5 дней до овуляции и сам день овуляции.',
  info_cycle_phase_luteal_title: 'Лютеиновая фаза (примерно дни 15–28)',
  info_cycle_phase_luteal_body:
    'Растёт прогестерон. Если беременности нет, уровень гормонов падает и начинается следующая менструация.',
  info_cycle_note:
    'На длину цикла влияют стресс, сон, болезни, изменения веса, гормоны и многое другое. Записи помогут увидеть твой собственный ритм.',

  info_colors_title: 'Цвета менструации и что они значат',
  info_colors_intro:
    'Цвет в основном отражает возраст крови: свежая ярче, старая темнее. Краткий справочник.',
  info_color_bright_red: 'Ярко-красный',
  info_color_bright_red_desc:
    'Свежий, обычный поток. Часто в самые обильные дни.',
  info_color_dark_red: 'Тёмно-красный',
  info_color_dark_red_desc:
    'Чуть более старая кровь — часто в начале или конце менструации.',
  info_color_brown: 'Коричневый',
  info_color_brown_desc:
    'Старая кровь, часто в самом конце менструации или мажущие выделения.',
  info_color_pink: 'Розовый',
  info_color_pink_desc:
    'Лёгкая кровь, смешанная с цервикальной жидкостью. Может быть начало кровотечения или мажущие выделения.',
  info_color_orange: 'Оранжевый',
  info_color_orange_desc:
    'Кровь с цервикальной жидкостью. Обычно норма, но с необычным запахом может указывать на инфекцию — обратись к врачу.',
  info_color_grey: 'Серый',
  info_color_grey_desc:
    'Может указывать на инфекцию или, реже, на выкидыш. Обратись к врачу.',
  info_color_black: 'Чёрный',
  info_color_black_desc:
    'Очень старая кровь. Часто норма в начале или конце менструации. Если повторяется — обратись к врачу.',

  info_prevention_title: 'Контрацепция',
  info_prevention_intro:
    'Ни один метод не даёт 100% защиты, кроме отказа от вагинального секса. Проценты ниже — типичная частота неудач за год при реальном использовании.',
  info_prevention_pill_title: 'Таблетки, пластырь или кольцо (~7%)',
  info_prevention_pill_body:
    'Гормональная контрацепция ежедневно, еженедельно или ежемесячно.',
  info_prevention_iud_title: 'Спираль, гормональная или медная (<1%)',
  info_prevention_iud_body:
    'Длительного действия, обратима. Ставит врач, держится 3–10 лет.',
  info_prevention_implant_title: 'Имплант (<1%)',
  info_prevention_implant_body:
    'Тонкий стержень под кожей плеча. Действует около 3 лет.',
  info_prevention_injection_title: 'Инъекция (~4%)',
  info_prevention_injection_body: 'Гормональный укол каждые 12 недель.',
  info_prevention_condom_title: 'Презервативы (~13%)',
  info_prevention_condom_body:
    'Внешние или внутренние. Дополнительно снижают риск ИППП.',
  info_prevention_fertility_title: 'Методы естественного планирования (~12–24%)',
  info_prevention_fertility_body:
    'Отслеживание овуляции, базальной температуры и цервикальной слизи. Требует дисциплины и чувствителен к колебаниям цикла.',
  info_prevention_ec_title: 'Экстренная контрацепция',
  info_prevention_ec_body:
    'Таблетки или медная спираль в течение 72–120 часов после незащищённого секса.',
  info_prevention_note:
    'Только приложения для отслеживания цикла — не надёжный метод контрацепции. Обсуди с врачом, какой метод подойдёт тебе.',

  info_pregnancy_title: 'Как протекает беременность',
  info_pregnancy_intro:
    'Беременность начинается, когда сперматозоид оплодотворяет яйцеклетку, обычно в маточной трубе. Оплодотворённая яйцеклетка имплантируется в матку примерно через 6–10 дней.',
  info_pregnancy_lmp:
    'Беременность официально считается от первого дня последней менструации (LMP), а не от дня зачатия. LMP — известная дата; зачатие обычно происходит примерно через 2 недели.',
  info_pregnancy_length:
    'Общая длительность: около 40 недель от LMP (около 38 от зачатия). 37–42 недели считаются доношенной беременностью.',
  info_pregnancy_trimesters_title: 'Три триместра',
  info_pregnancy_trimester_1_title: 'Первый (недели 1–12)',
  info_pregnancy_trimester_1_body:
    'Формируются основные органы. Большинство выкидышей происходит в этой фазе.',
  info_pregnancy_trimester_2_title: 'Второй (недели 13–26)',
  info_pregnancy_trimester_2_body:
    'Малыш активно растёт. Первые шевеления обычно ощущаются между 16 и 22 неделями.',
  info_pregnancy_trimester_3_title: 'Третий (недели 27–40)',
  info_pregnancy_trimester_3_body:
    'Малыш набирает вес и готовится к рождению.',
  info_pregnancy_signs:
    'Ранние признаки очень разные: задержка месячных, чувствительность груди, тошнота, усталость, частое мочеиспускание. Подтверди тестом мочи или крови и запишись на приём.',
};

export default ru;

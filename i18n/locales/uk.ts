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

  prediction_ovulation_days: 'Днів до овуляції',
  prediction_fertile_window: 'Фертильне вікно',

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
  prediction_section: 'Прогноз',
  prediction_help: 'На основі твоїх записаних циклів',
  prediction_help_insufficient: 'Запиши 2 цикли, щоб побачити прогнози',
  prediction_insufficient: 'Запиши 2 цикли, щоб розблокувати прогнози',
  prediction_next_period: 'Наступні місячні:',
  prediction_next_ovulation: 'Наступна овуляція:',
  prediction_fertile_window: 'Фертильне вікно:',
  prediction_cycle_length: 'Прогнозована довжина циклу:',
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

  legal_section: 'Правова інформація',
  privacy_policy_link: 'Політика конфіденційності',
  impressum_title: 'Вихідні дані',
  impressum_body: 'Kseniia Gritzki\nGröninger Weg 10/4\n74321 Bietigheim-Bissingen\nDeutschland\n\nКонтакт: knoppninchen@gmail.com',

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

  pregnancy_history_section: 'Попередні вагітності',
  pregnancy_history_empty: 'Записів про попередні вагітності немає.',
  pregnancy_history_started: 'LMP: {date}',
  pregnancy_history_ended: 'Завершена: {date}',
  pregnancy_history_delete_btn: 'Видалити',
  pregnancy_history_delete_confirm_title: 'Видалити запис про вагітність?',
  pregnancy_history_delete_confirm_body: 'Цей запис буде видалено назавжди.',

  delete_event_title: 'Видалити запис',
  delete_bleeding_start: 'Видалити початок місячних',
  delete_bleeding_end: 'Видалити кінець місячних',
  delete_ovulation: 'Видалити овуляцію',
  delete_confirm: 'Видалити',

  welcome_title: 'Ласкаво просимо до Місячні',
  welcome_body:
    'Місячні — безкоштовний застосунок без реклами, бо базове відстеження циклу має бути частиною базової медицини.\n\nЯкщо застосунок корисний, оціни його у магазині — це займає 30 секунд і дуже допомагає.',
  welcome_rate_btn: 'Оцінити у магазині',
  welcome_skip_btn: 'Продовжити',

  tab_info: 'Інфо',
  info_title: 'Інформація',
  info_disclaimer:
    'Це загальна інформація, а не медична порада. Щодо твоєї ситуації звернись до лікаря.',

  info_tab_cycle: 'Цикл',
  info_tab_colors: 'Кольори',
  info_tab_prevention: 'Запобігання',
  info_tab_pregnancy: 'Вагітність',

  info_cycle_title: 'Як працює менструальний цикл',
  info_cycle_intro:
    'Менструальний цикл — щомісячний процес, яким організм готується до можливої вагітності. Його рахують від 1-го дня однієї менструації до 1-го дня наступної.',
  info_cycle_length:
    'Середня тривалість: 21–35 днів. Невеликі відхилення між циклами — це нормально.',
  info_cycle_phases_title: 'Чотири фази',
  info_cycle_phase_menstruation_title: 'Менструація (приблизно дні 1–5)',
  info_cycle_phase_menstruation_body:
    'Слизова оболонка матки відшаровується — це і є місячні.',
  info_cycle_phase_follicular_title: 'Фолікулярна фаза (приблизно дні 1–13)',
  info_cycle_phase_follicular_body:
    'Зростає рівень естрогену, у яєчнику ростуть фолікули, слизова матки відновлюється.',
  info_cycle_phase_ovulation_title: 'Овуляція (близько 14-го дня)',
  info_cycle_phase_ovulation_body:
    'Виходить зріла яйцеклітина. Фертильне вікно — приблизно 5 днів до овуляції та сам день овуляції.',
  info_cycle_phase_luteal_title: 'Лютеїнова фаза (приблизно дні 15–28)',
  info_cycle_phase_luteal_body:
    'Зростає прогестерон. Якщо вагітності немає, рівень гормонів падає й починається наступна менструація.',
  info_cycle_note:
    'На тривалість циклу впливають стрес, сон, хвороби, зміни ваги, гормони і ще багато факторів. Записи допомагають побачити твій ритм.',

  info_colors_title: 'Кольори менструації та їх значення',
  info_colors_intro:
    'Колір переважно відображає вік крові: свіжа яскравіша, давніша — темніша. Короткий довідник.',
  info_color_bright_red: 'Яскраво-червоний',
  info_color_bright_red_desc:
    'Свіжий, нормальний потік. Часто в найрясніші дні.',
  info_color_dark_red: 'Темно-червоний',
  info_color_dark_red_desc:
    'Трохи давніша кров — часто на початку або в кінці менструації.',
  info_color_brown: 'Коричневий',
  info_color_brown_desc:
    'Давня кров, часто наприкінці менструації або як мажучі виділення.',
  info_color_pink: 'Рожевий',
  info_color_pink_desc:
    'Легка кров, змішана з цервікальною рідиною. Може бути початок кровотечі або мажучі виділення.',
  info_color_orange: 'Помаранчевий',
  info_color_orange_desc:
    'Кров із цервікальною рідиною. Зазвичай норма, але з незвичним запахом може вказувати на інфекцію — звернись до лікаря.',
  info_color_grey: 'Сірий',
  info_color_grey_desc:
    'Може вказувати на інфекцію або, рідше, на викидень. Звернись до лікаря.',
  info_color_black: 'Чорний',
  info_color_black_desc:
    'Дуже давня кров. Часто нормально на початку або в кінці менструації. Якщо повторюється — звернись до лікаря.',

  info_prevention_title: 'Запобігання вагітності',
  info_prevention_intro:
    'Жоден метод не дає 100% захисту, крім відмови від вагінального сексу. Відсотки нижче — типова частота невдач за рік у реальному використанні.',
  info_prevention_pill_title: 'Таблетки, пластир або кільце (~7%)',
  info_prevention_pill_body:
    'Гормональна контрацепція щодня, щотижня або щомісяця.',
  info_prevention_iud_title: 'ВМК, гормональна або мідна (<1%)',
  info_prevention_iud_body:
    'Тривалої дії, оборотна. Встановлює лікар, тримається 3–10 років.',
  info_prevention_implant_title: 'Імплант (<1%)',
  info_prevention_implant_body:
    'Тонкий стрижень під шкірою плеча. Діє близько 3 років.',
  info_prevention_injection_title: 'Ін’єкція (~4%)',
  info_prevention_injection_body: 'Гормональний укол кожні 12 тижнів.',
  info_prevention_condom_title: 'Презервативи (~13%)',
  info_prevention_condom_body:
    'Зовнішні або внутрішні. Додатково знижують ризик ІПСШ.',
  info_prevention_fertility_title: 'Методи природного планування (~12–24%)',
  info_prevention_fertility_body:
    'Відстеження овуляції, базальної температури та цервікальної рідини. Потребує дисципліни й чутливий до коливань циклу.',
  info_prevention_ec_title: 'Екстрена контрацепція',
  info_prevention_ec_body:
    'Таблетки або мідна ВМК протягом 72–120 годин після незахищеного сексу.',
  info_prevention_note:
    'Лише застосунки для відстеження циклу — ненадійна контрацепція. Обговори з лікарем, який метод підходить тобі.',

  info_pregnancy_title: 'Як перебігає вагітність',
  info_pregnancy_intro:
    'Вагітність починається, коли сперматозоїд запліднює яйцеклітину, зазвичай у маточній трубі. Запліднена яйцеклітина імплантується в матку приблизно через 6–10 днів.',
  info_pregnancy_lmp:
    'Вагітність офіційно рахують від першого дня останньої менструації (LMP), а не від дня зачаття. LMP — відома дата; зачаття зазвичай відбувається приблизно через 2 тижні.',
  info_pregnancy_length:
    'Загальна тривалість: близько 40 тижнів від LMP (близько 38 від зачаття). 37–42 тижні вважаються доношеною вагітністю.',
  info_pregnancy_trimesters_title: 'Три триместри',
  info_pregnancy_trimester_1_title: 'Перший (тижні 1–12)',
  info_pregnancy_trimester_1_body:
    'Формуються основні органи. Більшість викиднів стається саме в цій фазі.',
  info_pregnancy_trimester_2_title: 'Другий (тижні 13–26)',
  info_pregnancy_trimester_2_body:
    'Дитина активно росте. Перші ворушіння зазвичай відчуваються між 16 і 22 тижнем.',
  info_pregnancy_trimester_3_title: 'Третій (тижні 27–40)',
  info_pregnancy_trimester_3_body:
    'Дитина набирає вагу і готується до народження.',
  info_pregnancy_signs:
    'Ранні ознаки дуже різні: затримка місячних, чутливість грудей, нудота, втома, часте сечовипускання. Підтверди тестом сечі або крові, потім запишись на прийом.',
};

export default uk;

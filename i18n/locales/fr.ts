import type { Messages } from './en';

const fr: Messages = {
  app_name: 'Règles',

  tab_home: 'Règles',
  tab_insights: 'Statistiques',
  tab_settings: 'Réglages',

  next_period_card_empty: 'Enregistre 2 cycles pour voir la prévision',
  next_period_today: "aujourd'hui",
  next_period_today_label: 'Prochaines règles prévues',
  next_period_overdue: '{n}j',
  next_period_overdue_label: 'de retard',
  next_period_days: '{n}',
  next_period_days_label_one: 'jour avant les prochaines règles',
  next_period_days_label_other: 'jours avant les prochaines règles',

  prediction_ovulation_days: "Jours avant l'ovulation",
  prediction_fertile_window: 'Fenêtre fertile',

  btn_start_bleeding: 'Début\nrègles',
  btn_end_bleeding: 'Fin\nrègles',
  btn_ovulation: 'Ovulation',

  modal_title_start: 'Début des règles',
  modal_title_end: 'Fin des règles',
  modal_title_ovulation: 'Ovulation',
  log_from_day_title: 'Enregistrer pour ce jour',
  modal_quick_today: "Aujourd'hui",
  modal_quick_yesterday: 'Hier',
  modal_quick_days_ago: 'Il y a {n} jours',
  modal_pick_older: 'Choisir une date plus ancienne…',
  modal_hide_calendar: 'Masquer le calendrier',
  modal_picked: 'Choisi : {date}',
  modal_cancel: 'Annuler',
  modal_save: 'Enregistrer',

  insights_title: 'Statistiques',
  defaults_section: 'Valeurs par défaut',
  defaults_help: 'Utilisées tant que 2 cycles ne sont pas enregistrés.',
  prediction_section: 'Prévision',
  prediction_help: 'Basé sur tes cycles enregistrés',
  prediction_help_insufficient: 'Enregistre 2 cycles pour voir les prévisions',
  prediction_insufficient: 'Enregistre 2 cycles pour déverrouiller les prévisions',
  prediction_next_period: 'Prochaines règles :',
  prediction_next_ovulation: 'Prochaine ovulation :',
  prediction_fertile_window: 'Fenêtre fertile :',
  prediction_cycle_length: 'Durée du cycle prévue :',
  typical_cycle_length: 'Durée typique du cycle (jours)',
  typical_bleeding_length: 'Durée typique des règles (jours)',
  rolling_average_window: 'Fenêtre de moyenne (N cycles)',
  stats_section: 'Données',
  cycles_logged: 'Cycles enregistrés :',
  mean_cycle_length: 'Durée moyenne du cycle :',
  mean_bleeding_length: 'Durée moyenne des règles :',
  none_dash: '—',
  chart_cycle_length: 'Durée du cycle au fil du temps',
  chart_bleeding_length: 'Durée des règles au fil du temps',
  chart_empty: 'Au moins 2 points de données nécessaires',
  chart_mean: 'moyenne {value}j',
  stat_value: '{value} j (±{sd})',

  settings_title: 'Réglages',

  widget_section: "Widget de l'écran d'accueil",
  widget_section_help:
    "Deux tailles : une tuile moyenne et un compte à rebours 1×1 jusqu'aux prochaines règles. Android uniquement.",
  widget_btn: 'Comment ajouter un widget',
  widget_alert_title: 'Ajouter un widget',
  widget_alert_body:
    "Appuie longuement sur un espace vide de ton écran d'accueil, touche « Widgets », fais défiler jusqu'à « Règles » et glisse l'une des tailles sur l'écran :\n\n• Règles — tuile moyenne avec le nombre de jours\n• Règles (1×1) — petit compte à rebours jusqu'au prochain début des règles",
  widget_alert_android_only_title: 'Android uniquement',
  widget_alert_android_only_body:
    "Les widgets d'écran d'accueil ne sont disponibles que sur Android.",

  export_import_section: 'Export / Import',
  export_now_btn: 'Exporter (JSON)',
  import_btn: 'Importer depuis JSON',
  import_invalid_title: 'Fichier non valide',
  import_invalid_body: "Ce JSON ne ressemble pas à un export de l'app.",
  import_confirm_title: 'Remplacer toutes les données ?',
  import_confirm_body:
    '{n} cycles trouvés. Cela remplacera les données enregistrées.',
  import_success_title: 'Importé',
  import_success_body: '{n} cycles chargés.',
  export_failed_title: "Échec de l'export",
  import_failed_title: "Échec de l'import",
  saved_title: 'Enregistré',
  saved_body: 'Exporté vers {path}',

  email_section: 'Export e-mail planifié',
  email_help:
    "À la fréquence choisie, une notification te le rappelle. En la touchant, un brouillon s'ouvre dans ton app mail avec l'export en pièce jointe. Tu appuies sur envoyer — tes données ne quittent pas l'appareil avant.",
  email_enabled: 'Activé',
  email_frequency: 'Fréquence',
  email_frequency_weekly: 'hebdomadaire',
  email_frequency_monthly: 'mensuelle',
  email_recipient: 'Destinataire',
  email_send_now_btn: 'Envoyer maintenant par e-mail',
  email_no_mail_app_title: 'Aucune app mail',
  email_no_mail_app_body:
    "Configure d'abord une app mail sur cet appareil pour utiliser l'export planifié.",
  email_failed_title: "Échec de l'e-mail",
  permission_needed_title: 'Autorisation requise',
  permission_needed_body: "Active d'abord les notifications pour cette app.",

  upcoming_section: 'Rappel avant les règles',
  upcoming_help:
    'Une notification locale unique avant la date prévue de tes prochaines règles. Désactivable à tout moment.',
  upcoming_toggle: 'Me prévenir avant mes règles',
  upcoming_leadtime: 'Délai (jours avant)',
  upcoming_notif_title: 'Tes règles arrivent bientôt',
  upcoming_notif_body_one: 'Début prévu dans environ {n} jour.',
  upcoming_notif_body_other: 'Début prévu dans environ {n} jours.',
  email_notif_title: "C'est l'heure d'envoyer tes données par e-mail",
  email_notif_body: 'Touche pour ouvrir un brouillon avec le dernier export.',

  theme_section: 'Thème',
  theme_pink: 'Blanc et rose',
  theme_blue: 'Noir et bleu',

  language_section: 'Langue',
  language_help:
    "Par défaut, la langue de l'appareil est utilisée. Choisis une langue ci-dessous pour la remplacer.",
  language_auto: 'Automatique (système)',

  privacy_footer:
    "Toutes les données restent sur cet appareil. Pas de backend, pas d'analyse, pas de suivi.",

  legal_section: 'Mentions légales',
  privacy_policy_link: 'Politique de confidentialité',
  pregnancy_register_btn: 'Je suis enceinte',
  pregnancy_end_btn: 'Terminer la grossesse',
  pregnancy_card_big: '{n}',
  pregnancy_card_label_one: 'semaine de grossesse',
  pregnancy_card_label_other: 'semaines de grossesse',
  pregnancy_card_of: 'sur 40 semaines',
  pregnancy_card_extra_one: '+ {d} jour',
  pregnancy_card_extra_other: '+ {d} jours',
  pregnancy_card_done: 'Plus de 40 semaines — parles-en à ton praticien',
  pregnancy_modal_title: 'Enregistrer une grossesse',
  pregnancy_modal_note:
    'La grossesse est officiellement comptée depuis le début de tes dernières règles (DDR) et dure environ 40 semaines. Touche une autre date pour ajuster la DDR.',
  pregnancy_modal_lmp_label: 'Dernières règles :',
  pregnancy_modal_confirm: 'Enregistrer',
  pregnancy_no_cycle_title: 'Aucune règle enregistrée',
  pregnancy_no_cycle_body:
    "Enregistre d'abord un début de règles (premier jour de saignement) pour l'utiliser comme DDR.",
  pregnancy_end_confirm_title: 'Terminer la grossesse ?',
  pregnancy_end_confirm_body:
    'Cela revient à la vue cycles. Tes cycles enregistrés sont conservés.',

  pregnancy_history_section: 'Grossesses précédentes',
  pregnancy_history_empty: 'Aucune grossesse précédente enregistrée.',
  pregnancy_history_started: 'DDR : {date}',
  pregnancy_history_ended: 'Terminée : {date}',
  pregnancy_history_delete_btn: 'Supprimer',
  pregnancy_history_delete_confirm_title: 'Supprimer cet enregistrement ?',
  pregnancy_history_delete_confirm_body: 'Cette entrée sera supprimée définitivement.',

  delete_event_title: 'Supprimer une entrée',
  delete_bleeding_start: 'Supprimer le début des règles',
  delete_bleeding_end: 'Supprimer la fin des règles',
  delete_ovulation: "Supprimer l'ovulation",
  delete_confirm: 'Supprimer',

  welcome_title: 'Bienvenue dans Règles',
  welcome_body:
    "Règles est gratuit et sans pub parce que le suivi de cycle de base devrait faire partie des soins de santé de base.\n\nSi l'app te convient, une note sur l'app store l'aide à continuer — ça prend 30 secondes.",
  welcome_rate_btn: "Noter sur l'app store",
  welcome_skip_btn: 'Continuer',

  tab_info: 'Info',
  info_title: 'Information',
  info_disclaimer:
    "Ce sont des informations générales, pas un avis médical. Pour ta situation, parles-en à un·e professionnel·le de santé.",

  info_tab_cycle: 'Cycle',
  info_tab_colors: 'Couleurs',
  info_tab_prevention: 'Contraception',
  info_tab_pregnancy: 'Grossesse',

  info_cycle_title: 'Comment fonctionne le cycle menstruel',
  info_cycle_intro:
    'Le cycle menstruel est le processus mensuel par lequel le corps se prépare à une éventuelle grossesse. Il se compte du 1er jour des règles au 1er jour des règles suivantes.',
  info_cycle_length:
    'Durée moyenne : 21 à 35 jours. Une certaine variation entre cycles est normale.',
  info_cycle_phases_title: 'Les quatre phases',
  info_cycle_phase_menstruation_title: 'Menstruations (env. jours 1–5)',
  info_cycle_phase_menstruation_body:
    "L'endomètre se détache — ce sont les règles.",
  info_cycle_phase_follicular_title: 'Phase folliculaire (env. jours 1–13)',
  info_cycle_phase_follicular_body:
    "L'œstrogène augmente, des follicules grandissent dans l'ovaire et l'endomètre se reconstruit.",
  info_cycle_phase_ovulation_title: 'Ovulation (autour du jour 14)',
  info_cycle_phase_ovulation_body:
    "Un ovule mature est libéré. La fenêtre de fertilité couvre environ 5 jours avant l'ovulation plus le jour même.",
  info_cycle_phase_luteal_title: 'Phase lutéale (env. jours 15–28)',
  info_cycle_phase_luteal_body:
    "La progestérone augmente. En l'absence de grossesse, les hormones chutent et les règles suivantes commencent.",
  info_cycle_note:
    "La durée du cycle dépend du stress, du sommeil, des maladies, des variations de poids, des hormones et de bien d'autres facteurs. Le suivi te montre ton propre rythme.",

  info_colors_title: "Couleurs des règles et ce qu'elles signifient",
  info_colors_intro:
    "La couleur reflète surtout l'âge du sang : plus il est récent, plus il est vif ; plus il est ancien, plus il est foncé. Petit guide rapide.",
  info_color_bright_red: 'Rouge vif',
  info_color_bright_red_desc:
    'Flux frais et normal. Fréquent les jours les plus abondants.',
  info_color_dark_red: 'Rouge foncé',
  info_color_dark_red_desc:
    'Sang un peu plus ancien — fréquent au début ou à la fin des règles.',
  info_color_brown: 'Marron',
  info_color_brown_desc:
    'Sang ancien, souvent à la toute fin des règles ou en spotting.',
  info_color_pink: 'Rose',
  info_color_pink_desc:
    'Sang léger mêlé à la glaire cervicale. Peut être un début de règles ou un spotting.',
  info_color_orange: 'Orange',
  info_color_orange_desc:
    "Sang mêlé à la glaire. Souvent normal, mais avec une odeur inhabituelle, possible signe d'infection — consulte.",
  info_color_grey: 'Gris',
  info_color_grey_desc:
    'Peut indiquer une infection ou, plus rarement, une fausse couche. Consulte un professionnel.',
  info_color_black: 'Noir',
  info_color_black_desc:
    'Sang très ancien. Souvent normal au début ou à la fin des règles. Si cela persiste, consulte.',

  info_prevention_title: 'Contraception',
  info_prevention_intro:
    "Aucune méthode n'est efficace à 100 %, sauf l'abstinence de rapports vaginaux. Les pourcentages sont des taux d'échec en usage typique sur un an — combien de grossesses surviennent en utilisation réelle.",
  info_prevention_pill_title: 'Pilule, patch ou anneau (~7 %)',
  info_prevention_pill_body:
    'Contraception hormonale quotidienne, hebdomadaire ou mensuelle.',
  info_prevention_iud_title: 'DIU, hormonal ou cuivre (<1 %)',
  info_prevention_iud_body:
    "Longue durée, réversible. Posé par un·e professionnel·le, tient 3 à 10 ans.",
  info_prevention_implant_title: 'Implant (<1 %)',
  info_prevention_implant_body:
    'Petit bâtonnet placé sous la peau du bras. Dure environ 3 ans.',
  info_prevention_injection_title: 'Injection (~4 %)',
  info_prevention_injection_body: 'Injection hormonale toutes les 12 semaines.',
  info_prevention_condom_title: 'Préservatifs (~13 %)',
  info_prevention_condom_body:
    "Externe ou interne. Réduisent aussi le risque d'IST.",
  info_prevention_fertility_title: 'Méthodes naturelles (~12–24 %)',
  info_prevention_fertility_body:
    "Suivi de l'ovulation, de la température et de la glaire cervicale. Demande de la rigueur et est sensible aux variations.",
  info_prevention_ec_title: "Contraception d'urgence",
  info_prevention_ec_body:
    'Pilule ou DIU au cuivre dans les 72 à 120 heures après un rapport non protégé.',
  info_prevention_note:
    "Les applis de suivi seules ne sont pas une contraception fiable. Parle avec un·e professionnel·le pour choisir la méthode qui te convient.",

  info_pregnancy_title: 'Comment fonctionne la grossesse',
  info_pregnancy_intro:
    "La grossesse commence quand un spermatozoïde féconde un ovule, généralement dans une trompe. L'œuf fécondé s'implante dans l'utérus environ 6 à 10 jours plus tard.",
  info_pregnancy_lmp:
    "La grossesse est officiellement comptée à partir du premier jour des dernières règles (DDR), pas du jour de la conception. La DDR est une date connue ; la conception a lieu environ 2 semaines plus tard.",
  info_pregnancy_length:
    'Durée totale : environ 40 semaines depuis la DDR (environ 38 depuis la conception). De 37 à 42 semaines est considéré à terme.',
  info_pregnancy_trimesters_title: 'Les trois trimestres',
  info_pregnancy_trimester_1_title: 'Premier (semaines 1–12)',
  info_pregnancy_trimester_1_body:
    'Les organes majeurs se forment. La plupart des fausses couches arrivent à cette phase.',
  info_pregnancy_trimester_2_title: 'Deuxième (semaines 13–26)',
  info_pregnancy_trimester_2_body:
    'Le bébé grandit vite. Les premiers mouvements sont perçus généralement entre 16 et 22 semaines.',
  info_pregnancy_trimester_3_title: 'Troisième (semaines 27–40)',
  info_pregnancy_trimester_3_body:
    'Le bébé prend du poids et se prépare à la naissance.',
  info_pregnancy_signs:
    "Les premiers signes varient beaucoup : absence de règles, seins sensibles, nausées, fatigue, envies fréquentes d'uriner. Confirme par un test urinaire ou sanguin, puis prends un rendez-vous prénatal.",
};

export default fr;

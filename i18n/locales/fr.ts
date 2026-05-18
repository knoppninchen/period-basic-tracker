import type { Messages } from './en';

const fr: Messages = {
  app_name: 'Règles',

  tab_home: 'Règles',
  tab_insights: 'Statistiques',
  tab_settings: 'Réglages',

  next_period_card_empty: 'Enregistre 2 cycles pour voir la prévision',
  next_period_today: 'aujourd’hui',
  next_period_today_label: 'Prochaines règles prévues',
  next_period_overdue: '{n}j',
  next_period_overdue_label: 'de retard',
  next_period_days: '{n}',
  next_period_days_label_one: 'jour avant les prochaines règles',
  next_period_days_label_other: 'jours avant les prochaines règles',

  btn_start_bleeding: 'Début\nrègles',
  btn_end_bleeding: 'Fin\nrègles',
  btn_ovulation: 'Ovulation',

  modal_title_start: 'Début des règles',
  modal_title_end: 'Fin des règles',
  modal_title_ovulation: 'Ovulation',
  modal_subtitle: 'Aujourd’hui par défaut. Touche un jour précédent pour antidater.',
  modal_picked: 'Choisi : {date}',
  modal_cancel: 'Annuler',
  modal_save: 'Enregistrer',

  insights_title: 'Statistiques',
  defaults_section: 'Valeurs par défaut',
  defaults_help: 'Utilisées tant que 2 cycles ne sont pas enregistrés.',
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

  widget_section: 'Widget de l’écran d’accueil',
  widget_section_help:
    'Deux tailles : une tuile moyenne et un compte à rebours 1×1 jusqu’aux prochaines règles. Android uniquement.',
  widget_btn: 'Comment ajouter un widget',
  widget_alert_title: 'Ajouter un widget',
  widget_alert_body:
    'Appuie longuement sur un espace vide de ton écran d’accueil, touche « Widgets », fais défiler jusqu’à « Règles » et glisse l’une des tailles sur l’écran :\n\n• Règles — tuile moyenne avec le nombre de jours\n• Règles (1×1) — petit compte à rebours jusqu’au prochain début des règles',
  widget_alert_android_only_title: 'Android uniquement',
  widget_alert_android_only_body:
    'Les widgets d’écran d’accueil ne sont disponibles que sur Android.',

  export_import_section: 'Export / Import',
  export_now_btn: 'Exporter (JSON)',
  import_btn: 'Importer depuis JSON',
  import_invalid_title: 'Fichier non valide',
  import_invalid_body: 'Ce JSON ne ressemble pas à un export de l’app.',
  import_confirm_title: 'Remplacer toutes les données ?',
  import_confirm_body:
    '{n} cycles trouvés. Cela remplacera les données enregistrées.',
  import_success_title: 'Importé',
  import_success_body: '{n} cycles chargés.',
  export_failed_title: 'Échec de l’export',
  import_failed_title: 'Échec de l’import',
  saved_title: 'Enregistré',
  saved_body: 'Exporté vers {path}',

  email_section: 'Export e-mail planifié',
  email_help:
    'À la fréquence choisie, une notification te le rappelle. En la touchant, un brouillon s’ouvre dans ton app mail avec l’export en pièce jointe. Tu appuies sur envoyer — tes données ne quittent pas l’appareil avant.',
  email_enabled: 'Activé',
  email_frequency: 'Fréquence',
  email_frequency_weekly: 'hebdomadaire',
  email_frequency_monthly: 'mensuelle',
  email_recipient: 'Destinataire',
  email_send_now_btn: 'Envoyer maintenant par e-mail',
  email_no_mail_app_title: 'Aucune app mail',
  email_no_mail_app_body:
    'Configure d’abord une app mail sur cet appareil pour utiliser l’export planifié.',
  email_failed_title: 'Échec de l’e-mail',
  permission_needed_title: 'Autorisation requise',
  permission_needed_body: 'Active d’abord les notifications pour cette app.',

  upcoming_section: 'Rappel avant les règles',
  upcoming_help:
    'Une notification locale unique avant la date prévue de tes prochaines règles. Désactivable à tout moment.',
  upcoming_toggle: 'Me prévenir avant mes règles',
  upcoming_leadtime: 'Délai (jours avant)',
  upcoming_notif_title: 'Tes règles arrivent bientôt',
  upcoming_notif_body_one: 'Début prévu dans environ {n} jour.',
  upcoming_notif_body_other: 'Début prévu dans environ {n} jours.',
  email_notif_title: 'C’est l’heure d’envoyer tes données par e-mail',
  email_notif_body: 'Touche pour ouvrir un brouillon avec le dernier export.',

  theme_section: 'Thème',
  theme_pink: 'Blanc et rose',
  theme_blue: 'Noir et bleu',

  language_section: 'Langue',
  language_help:
    'Par défaut, la langue de l’appareil est utilisée. Choisis une langue ci-dessous pour la remplacer.',
  language_auto: 'Automatique (système)',

  privacy_footer:
    'Toutes les données restent sur cet appareil. Pas de backend, pas d’analyse, pas de suivi.',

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
    'Enregistre d’abord un début de règles (premier jour de saignement) pour l’utiliser comme DDR.',
  pregnancy_end_confirm_title: 'Terminer la grossesse ?',
  pregnancy_end_confirm_body:
    'Cela revient à la vue cycles. Tes cycles enregistrés sont conservés.',
};

export default fr;

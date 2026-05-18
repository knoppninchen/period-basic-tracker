import type { Messages } from './en';

const es: Messages = {
  app_name: 'Periodo',

  tab_home: 'Periodo',
  tab_insights: 'Estadísticas',
  tab_settings: 'Ajustes',

  next_period_card_empty: 'Registra 2 ciclos para ver la predicción',
  next_period_today: 'hoy',
  next_period_today_label: 'Próximo periodo previsto',
  next_period_overdue: '{n}d',
  next_period_overdue_label: 'de retraso',
  next_period_days: '{n}',
  next_period_days_label_one: 'día hasta el próximo periodo',
  next_period_days_label_other: 'días hasta el próximo periodo',

  btn_start_bleeding: 'Inicio\nsangrado',
  btn_end_bleeding: 'Fin\nsangrado',
  btn_ovulation: 'Ovulación',

  modal_title_start: 'Inicio del sangrado',
  modal_title_end: 'Fin del sangrado',
  modal_title_ovulation: 'Ovulación',
  modal_subtitle: 'Hoy por defecto. Toca un día anterior para retroceder.',
  modal_picked: 'Elegido: {date}',
  modal_cancel: 'Cancelar',
  modal_save: 'Guardar',

  insights_title: 'Estadísticas',
  defaults_section: 'Valores por defecto',
  defaults_help: 'Se usan como respaldo hasta registrar 2 ciclos.',
  typical_cycle_length: 'Duración típica del ciclo (días)',
  typical_bleeding_length: 'Duración típica del sangrado (días)',
  rolling_average_window: 'Ventana de promedio (N ciclos)',
  stats_section: 'Datos',
  cycles_logged: 'Ciclos registrados:',
  mean_cycle_length: 'Duración media del ciclo:',
  mean_bleeding_length: 'Duración media del sangrado:',
  none_dash: '—',
  chart_cycle_length: 'Duración del ciclo en el tiempo',
  chart_bleeding_length: 'Duración del sangrado en el tiempo',
  chart_empty: 'Se necesitan al menos 2 datos',
  chart_mean: 'media {value}d',
  stat_value: '{value} d (±{sd})',

  settings_title: 'Ajustes',

  widget_section: 'Widget en pantalla de inicio',
  widget_section_help:
    'Hay dos tamaños: una baldosa mediana y un contador 1×1 hasta tu próximo periodo. Solo Android.',
  widget_btn: 'Cómo añadir un widget',
  widget_alert_title: 'Añadir un widget',
  widget_alert_body:
    'Mantén pulsado un espacio vacío en tu pantalla de inicio, toca «Widgets», desplázate hasta «Periodo» y arrastra cualquiera de los tamaños:\n\n• Periodo — baldosa mediana con la cuenta de días\n• Periodo (1×1) — contador pequeño hasta el inicio del próximo periodo',
  widget_alert_android_only_title: 'Solo Android',
  widget_alert_android_only_body:
    'Los widgets de pantalla de inicio solo están disponibles en Android.',

  export_import_section: 'Exportar / Importar',
  export_now_btn: 'Exportar ahora (JSON)',
  import_btn: 'Importar desde JSON',
  import_invalid_title: 'Archivo no válido',
  import_invalid_body: 'Ese JSON no parece una exportación de la app.',
  import_confirm_title: '¿Reemplazar todos los datos?',
  import_confirm_body:
    'Se encontraron {n} ciclos. Esto reemplazará lo guardado actualmente.',
  import_success_title: 'Importado',
  import_success_body: 'Se cargaron {n} ciclos.',
  export_failed_title: 'Error al exportar',
  import_failed_title: 'Error al importar',
  saved_title: 'Guardado',
  saved_body: 'Exportado a {path}',

  email_section: 'Exportación por correo programada',
  email_help:
    'Según la frecuencia elegida, una notificación te recuerda. Al tocarla se abre un borrador en tu app de correo con el archivo adjunto. Tú tocas enviar — tus datos no salen del dispositivo hasta entonces.',
  email_enabled: 'Activo',
  email_frequency: 'Frecuencia',
  email_frequency_weekly: 'semanal',
  email_frequency_monthly: 'mensual',
  email_recipient: 'Destinatario',
  email_send_now_btn: 'Enviar exportación ahora',
  email_no_mail_app_title: 'Sin app de correo',
  email_no_mail_app_body:
    'Configura primero una app de correo en este dispositivo para usar la exportación programada.',
  email_failed_title: 'Error al enviar',
  permission_needed_title: 'Permiso necesario',
  permission_needed_body: 'Activa primero las notificaciones para esta app.',

  upcoming_section: 'Aviso del próximo periodo',
  upcoming_help:
    'Una notificación local única antes de tu próximo periodo previsto. Puedes desactivarla cuando quieras.',
  upcoming_toggle: 'Avísame antes de mi periodo',
  upcoming_leadtime: 'Antelación (días antes)',
  upcoming_notif_title: 'Tu periodo se acerca',
  upcoming_notif_body_one: 'Inicio previsto en unos {n} día.',
  upcoming_notif_body_other: 'Inicio previsto en unos {n} días.',
  email_notif_title: 'Hora de enviar tus datos por correo',
  email_notif_body: 'Toca para abrir un borrador con la última exportación.',

  theme_section: 'Tema',
  theme_pink: 'Blanco y rosa',
  theme_blue: 'Negro y azul',

  language_section: 'Idioma',
  language_help:
    'Por defecto se usa el idioma del dispositivo. Elige uno abajo para forzar otro.',
  language_auto: 'Automático (sistema)',

  privacy_footer:
    'Todos los datos se guardan solo en este dispositivo. Sin backend, sin analítica, sin rastreo.',

  pregnancy_register_btn: 'Estoy embarazada',
  pregnancy_end_btn: 'Finalizar embarazo',
  pregnancy_card_big: '{n}',
  pregnancy_card_label_one: 'semana de embarazo',
  pregnancy_card_label_other: 'semanas de embarazo',
  pregnancy_card_of: 'de 40 semanas',
  pregnancy_card_extra_one: '+ {d} día',
  pregnancy_card_extra_other: '+ {d} días',
  pregnancy_card_done: 'Más de 40 semanas — consulta con tu profesional',
  pregnancy_modal_title: 'Registrar embarazo',
  pregnancy_modal_note:
    'El embarazo se cuenta oficialmente desde el inicio de tu última menstruación (FUR) y dura aproximadamente 40 semanas. Toca otro día para ajustar la FUR.',
  pregnancy_modal_lmp_label: 'Última menstruación:',
  pregnancy_modal_confirm: 'Registrar',
  pregnancy_no_cycle_title: 'Aún no hay periodo registrado',
  pregnancy_no_cycle_body:
    'Registra al menos un inicio de periodo (primer día de sangrado) para usarlo como FUR.',
  pregnancy_end_confirm_title: '¿Finalizar embarazo?',
  pregnancy_end_confirm_body:
    'Esto vuelve a la vista de ciclos. Tus ciclos registrados se conservan.',
};

export default es;

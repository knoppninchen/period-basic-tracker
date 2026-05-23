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

  prediction_ovulation_days: 'Días hasta la ovulación',
  prediction_fertile_window: 'Ventana fértil',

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
  prediction_section: 'Predicción',
  prediction_help: 'Basado en tus ciclos registrados',
  prediction_help_insufficient: 'Registra 2 ciclos para ver predicciones',
  prediction_insufficient: 'Registra 2 ciclos para desbloquear predicciones',
  prediction_next_period: 'Próximo período:',
  prediction_next_ovulation: 'Próxima ovulación:',
  prediction_fertile_window: 'Ventana fértil:',
  prediction_cycle_length: 'Duración del ciclo prevista:',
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

  legal_section: 'Legal',
  privacy_policy_link: 'Política de privacidad',
  impressum_title: 'Aviso legal',
  impressum_body: 'Kseniia Gritzki\nGröninger Weg 10/4\n74321 Bietigheim-Bissingen\nDeutschland\n\nContacto: knoppninchen@gmail.com',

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

  pregnancy_history_section: 'Embarazos anteriores',
  pregnancy_history_empty: 'No hay embarazos anteriores registrados.',
  pregnancy_history_started: 'FUR: {date}',
  pregnancy_history_ended: 'Finalizado: {date}',
  pregnancy_history_delete_btn: 'Eliminar',
  pregnancy_history_delete_confirm_title: '¿Eliminar registro de embarazo?',
  pregnancy_history_delete_confirm_body: 'Esta entrada se eliminará de forma permanente.',

  delete_event_title: 'Eliminar entrada',
  delete_bleeding_start: 'Eliminar inicio de regla',
  delete_bleeding_end: 'Eliminar fin de regla',
  delete_ovulation: 'Eliminar ovulación',
  delete_confirm: 'Eliminar',

  welcome_title: 'Bienvenida a Periodo',
  welcome_body:
    'Periodo es gratuito y sin anuncios porque el seguimiento básico del ciclo debería ser atención sanitaria básica.\n\nSi te resulta útil, una valoración en la tienda de apps lo mantiene vivo — solo lleva 30 segundos.',
  welcome_rate_btn: 'Valorar en la tienda de apps',
  welcome_skip_btn: 'Continuar',

  tab_info: 'Info',
  info_title: 'Información',
  info_disclaimer:
    'Esto es información general, no consejo médico. Para tu situación específica, consulta a un profesional sanitario.',

  info_tab_cycle: 'Ciclo',
  info_tab_colors: 'Colores',
  info_tab_prevention: 'Prevención',
  info_tab_pregnancy: 'Embarazo',

  info_cycle_title: 'Cómo funciona el ciclo menstrual',
  info_cycle_intro:
    'El ciclo menstrual es el proceso mensual con el que el cuerpo se prepara para un posible embarazo. Se cuenta desde el día 1 de una regla hasta el día 1 de la siguiente.',
  info_cycle_length:
    'Duración media: 21 a 35 días. Es normal que haya cierta variación entre ciclos.',
  info_cycle_phases_title: 'Las cuatro fases',
  info_cycle_phase_menstruation_title: 'Menstruación (≈ días 1–5)',
  info_cycle_phase_menstruation_body:
    'El endometrio se desprende — es tu regla.',
  info_cycle_phase_follicular_title: 'Fase folicular (≈ días 1–13)',
  info_cycle_phase_follicular_body:
    'Sube el estrógeno, crecen los folículos en el ovario y el endometrio empieza a reconstruirse.',
  info_cycle_phase_ovulation_title: 'Ovulación (≈ día 14)',
  info_cycle_phase_ovulation_body:
    'Se libera un óvulo maduro. La ventana fértil son unos 5 días antes de la ovulación más el día mismo.',
  info_cycle_phase_luteal_title: 'Fase lútea (≈ días 15–28)',
  info_cycle_phase_luteal_body:
    'Sube la progesterona. Si no hay embarazo, las hormonas bajan y empieza la siguiente regla.',
  info_cycle_note:
    'La duración del ciclo cambia con el estrés, el sueño, las enfermedades, los cambios de peso, las hormonas y muchos otros factores. Registrarlo te muestra tu propio patrón.',

  info_colors_title: 'Colores de la regla y qué significan',
  info_colors_intro:
    'El color suele reflejar lo antigua que es la sangre: la nueva es más viva, la antigua más oscura. Aquí una guía rápida.',
  info_color_bright_red: 'Rojo vivo',
  info_color_bright_red_desc:
    'Flujo fresco y normal. Común durante los días más abundantes.',
  info_color_dark_red: 'Rojo oscuro',
  info_color_dark_red_desc:
    'Sangre algo más antigua — común al inicio o al final de la regla.',
  info_color_brown: 'Marrón',
  info_color_brown_desc:
    'Sangre antigua, a menudo al final de la regla o como manchado.',
  info_color_pink: 'Rosa',
  info_color_pink_desc:
    'Sangre ligera mezclada con flujo cervical. Puede ser sangrado inicial o manchado.',
  info_color_orange: 'Naranja',
  info_color_orange_desc:
    'Sangre mezclada con flujo cervical. Suele ser normal, pero con olor inusual puede indicar infección — consulta a un profesional.',
  info_color_grey: 'Gris',
  info_color_grey_desc:
    'Puede indicar infección o, raras veces, aborto. Consulta a un profesional.',
  info_color_black: 'Negro',
  info_color_black_desc:
    'Sangre muy antigua. A menudo normal al inicio o final de la regla. Si persiste, consulta a un profesional.',

  info_prevention_title: 'Prevención del embarazo',
  info_prevention_intro:
    'Ningún método es 100% eficaz salvo no tener sexo vaginal. Los porcentajes son tasas de fallo de uso típico al año — con qué frecuencia ocurre un embarazo en uso real.',
  info_prevention_pill_title: 'Píldora, parche o anillo (~7%)',
  info_prevention_pill_body:
    'Anticoncepción hormonal diaria, semanal o mensual.',
  info_prevention_iud_title: 'DIU, hormonal o de cobre (<1%)',
  info_prevention_iud_body:
    'De acción prolongada y reversible. Lo coloca un profesional, dura de 3 a 10 años.',
  info_prevention_implant_title: 'Implante (<1%)',
  info_prevention_implant_body:
    'Una pequeña varilla bajo la piel del brazo. Dura unos 3 años.',
  info_prevention_injection_title: 'Inyección (~4%)',
  info_prevention_injection_body: 'Inyección hormonal cada 12 semanas.',
  info_prevention_condom_title: 'Preservativo (~13%)',
  info_prevention_condom_body:
    'Externo o interno. También reducen el riesgo de infecciones de transmisión sexual.',
  info_prevention_fertility_title: 'Métodos de conciencia de fertilidad (~12–24%)',
  info_prevention_fertility_body:
    'Seguimiento de ovulación, temperatura basal y flujo cervical. Requiere disciplina y se ve afectado por cambios del ciclo.',
  info_prevention_ec_title: 'Anticoncepción de emergencia',
  info_prevention_ec_body:
    'Pastillas o DIU de cobre entre 72 y 120 horas después del sexo sin protección.',
  info_prevention_note:
    'Las apps de seguimiento del ciclo por sí solas no son anticonceptivo fiable. Habla con un profesional para elegir el método que te conviene.',

  info_pregnancy_title: 'Cómo funciona el embarazo',
  info_pregnancy_intro:
    'El embarazo empieza cuando un espermatozoide fecunda un óvulo, normalmente en una trompa de Falopio. El óvulo fecundado se implanta en el útero unos 6 a 10 días después.',
  info_pregnancy_lmp:
    'El embarazo se cuenta oficialmente desde el primer día de la última menstruación (FUR), no desde la fecundación. La FUR es una fecha conocida; la fecundación suele ocurrir unas 2 semanas después.',
  info_pregnancy_length:
    'Duración total: unas 40 semanas desde la FUR (unas 38 desde la fecundación). 37 a 42 semanas se considera a término.',
  info_pregnancy_trimesters_title: 'Los tres trimestres',
  info_pregnancy_trimester_1_title: 'Primero (semanas 1–12)',
  info_pregnancy_trimester_1_body:
    'Se forman los órganos principales. La mayoría de los abortos espontáneos ocurren en esta fase.',
  info_pregnancy_trimester_2_title: 'Segundo (semanas 13–26)',
  info_pregnancy_trimester_2_body:
    'El bebé crece rápido. Los primeros movimientos suelen sentirse entre la semana 16 y la 22.',
  info_pregnancy_trimester_3_title: 'Tercero (semanas 27–40)',
  info_pregnancy_trimester_3_body:
    'El bebé gana peso y se prepara para el parto.',
  info_pregnancy_signs:
    'Los primeros signos varían mucho y pueden incluir ausencia de regla, sensibilidad en los pechos, náuseas, cansancio y orinar a menudo. Confirma con un test de orina o sangre y luego pide cita prenatal.',
};

export default es;

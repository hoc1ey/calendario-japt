export type EvidenceStat = {
  id: string
  tabLabel: string
  title: string
  absurdMetric: string
  metricLabel: string
  meterPercent: number
  evidenceText: string
  reportStamp: string
}

export const SUSPECT_PROFILE = {
  caseCode: 'CASO #J-17-WHATSAPP',
  subjectLabel: 'Sujeto de estudio: Josselyn',
  aliases: 'Joss, Anahí, Srita. "Estoy sanita"',
  dangerLevel:
    'Alto (amenaza con picar, pero se ríe en medio del ataque)',
  caseStatus: 'Clasificado — Evidencia 100% verídica',
} as const

export const CONFIDENTIAL_EVIDENCE: readonly EvidenceStat[] = [
  {
    id: 'limon-milon',
    tabLabel: 'Evidencia 01',
    title: 'Índice de Supervivencia y Negación Médica (Caso "Limón / Milón")',
    absurdMetric: '99.4%',
    metricLabel:
      'Probabilidad de seguir negando que está enferma incluso mientras tiene gripa y ataques de tos.',
    meterPercent: 99,
    evidenceText:
      'Registro oficial de que cuando José se enferma su cerebro invierte las sílabas del "limón" hasta convertirlo en "milón", mientras Joss insiste en que ella "está sanita" aunque esté con dolor de cabeza y malestar.',
    reportStamp: 'ESTADO: INMUNE A LA REALIDAD',
  },
  {
    id: 'te-voy-a-picar',
    tabLabel: 'Evidencia 02',
    title: 'Tasa de Amenazas de "Te Voy a Picar" vs. Ejecución Real',
    absurdMetric: '142 / 0',
    metricLabel:
      '142 advertencias registradas de "te voy a picar" — 0 agresiones físicas consumadas.',
    meterPercent: 100,
    evidenceText:
      'Método de defensa favorito de Joss ante cualquier broma de José, acompañado de risas nocturnas (jsjsjs) que anulan el 100% de la peligrosidad de la amenaza.',
    reportStamp: 'NIVEL DE PELIGRO: INOFENSIVA',
  },
  {
    id: 'insomnio-madrugadas',
    tabLabel: 'Evidencia 03',
    title: 'Coeficiente de Insomnio y Madrugadas Improductivas',
    absurdMetric: '02:47 AM',
    metricLabel:
      'Hora pico en la que ambos juran "ya me voy a dormir" y proceden a quedarse hablando 45 minutos más.',
    meterPercent: 92,
    evidenceText:
      'Conversaciones de madrugada sobre tareas pendientes de la U, sueño acumulado, frío y planes espontáneos para el día siguiente que desafían cualquier reloj biológico.',
    reportStamp: 'DIAGNÓSTICO: BÚHOS CRÓNICOS',
  },
  {
    id: 'protocolo-emanuel',
    tabLabel: 'Evidencia 04',
    title: 'Porcentaje de Respuestas con "Emanuel" (Protocolo de Seriedad)',
    absurdMetric: '100%',
    metricLabel:
      'Correlación exacta entre usar el segundo nombre "Emanuel" y un intento fallido de sonar seria o regañar a José.',
    meterPercent: 100,
    evidenceText:
      'Cada vez que José hace una broma pesada o se hace el inocente, aparece el invocador "Emanuel" como alerta máxima de indignación teatral.',
    reportStamp: 'ALERTA: MODO SERIA ACTIVADO',
  },
  {
    id: 'antojos-cultura',
    tabLabel: 'Evidencia 05',
    title: 'Índice de Antojos Nocturnos y Cultura General Cuestionable',
    absurdMetric: '87%',
    metricLabel:
      'Más probabilidad de que se antoje un cevichito o comida salada a medianoche que a la hora del almuerzo.',
    meterPercent: 87,
    evidenceText:
      'Debatir sobre comida a horas absurdas, partidas de Cuarenta, películas de Spider-Man (y Miles Morales) y la promesa eterna de practicar inglés en un par de meses que sigue en fase de investigación.',
    reportStamp: 'EXPEDIENTE: EN REVISIÓN PERMANENTE',
  },
] as const

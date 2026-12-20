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
  aliases: 'La niña',
  dangerLevel:
    'Alto (amenaza con picar costillas, pero se ríe en medio del ataque)',
  caseStatus: 'Clasificado — Evidencia 100% verídica',
} as const

export const CONFIDENTIAL_EVIDENCE: readonly EvidenceStat[] = [
  {
    id: 'te-voy-a-picar',
    tabLabel: 'Evidencia 01',
    title: 'Tasa de Amenazas de "Te Voy a Picar" vs. Ejecución Real',
    absurdMetric: '142 / 0',
    metricLabel:
      '142 advertencias registradas de "te voy a picar" — 0 agresiones físicas consumadas.',
    meterPercent: 100,
    evidenceText:
      'Método de defensa favorito de Joss ante cualquier broma de José.',
    reportStamp: 'NIVEL DE PELIGRO: INOFENSIVA',
  },
  {
    id: 'insomnio-madrugadas',
    tabLabel: 'Evidencia 02',
    title: 'Coeficiente de Insomnio y Madrugadas Improductivas',
    absurdMetric: '02:47 AM',
    metricLabel:
      'Hora pico hasta la cual has hecho desvelarse al "viejito".',
    meterPercent: 92,
    evidenceText:
      'Conversaciones de madrugada sobre tareas pendientes de la U, sueño acumulado, frío y planes espontáneos para el día siguiente que desafían cualquier reloj biológico.',
    reportStamp: 'DIAGNÓSTICO: BÚHOS CRÓNICOS',
  },
  {
    id: 'protocolo-emanuel',
    tabLabel: 'Evidencia 03',
    title: 'Porcentaje de Respuestas con "Emanuel"',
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
    tabLabel: 'Evidencia 04',
    title: 'Índice de Antojos Nocturnos y Cultura General Cuestionable',
    absurdMetric: '87%',
    metricLabel:
      'Más probabilidad de que se antoje un cevichito o comida a medianoche que a la hora del almuerzo.',
    meterPercent: 87,
    evidenceText:
      'Debatir sobre comida a horas absurdas, partidas de Cuarenta, películas y la promesa eterna de practicar inglés en un par de meses que sigue en fase de investigación.',
    reportStamp: 'EXPEDIENTE: EN REVISIÓN PERMANENTE',
  },
] as const

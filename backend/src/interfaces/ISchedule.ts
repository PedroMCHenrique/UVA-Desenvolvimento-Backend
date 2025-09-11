export type StatusConsulta = 'AGENDADA' | 'CONCLUIDA' | 'CANCELADA'

export interface ISchedule {
  id?: string

  dataHora: Date
  
  previsaoChuva: Boolean

  pacienteId: string

  nome: string

  email: string
}
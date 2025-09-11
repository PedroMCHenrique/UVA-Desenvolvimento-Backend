import NotFound from '../customErrors/NotFound'
import BadRequest from '../customErrors/BadRequest'
import { ScheduleModel } from '../database/schemas/schedule.schema'
import { UserModel } from '../database/schemas/user.schema'
import { parseDate } from '../utils/date.utils'
import { checkRainByCity } from '../client/wheater.client'


const createScheduleByPacient = async (id: string, date: string) => {
  const user = await UserModel.findOne({ _id: id })

  if (!user) {
    throw new NotFound('usuario nao encontrado')
  }
  const dateParsed = parseDate(date)

  const existingSchedule = await ScheduleModel.findOne({
    pacienteId: user._id,
    dataHora: dateParsed
  })

  if (existingSchedule) {
    throw new BadRequest('Já existe um agendamento para este horário')
  }

  const wheater = await checkRainByCity(user.endereco?.cidade as string, date.split(' ')[0] as string)
  
  const schedule = await ScheduleModel.create(
    { dataHora: dateParsed, pacienteId: user._id, nome: user.name, email: user.email, previsaoChuva: wheater.rain})

  return schedule
}

const getSchedulesByPacientEmail = async (email: string) => {
  return ScheduleModel.find({ email })
}

const getAllSchedules = async () => {
  return ScheduleModel.find()
}

export default {
  createScheduleByPacient,
  getSchedulesByPacientEmail,
  getAllSchedules
}
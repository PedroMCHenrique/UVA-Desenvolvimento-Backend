import mongoose, { Schema, Document } from 'mongoose'
import { ISchedule } from '../../interfaces/ISchedule'

const ScheduleSchema = new Schema<ISchedule>({
  dataHora: { type: Date, required: true },
  pacienteId: { type: String, required: true },
  nome: { type: String, required: true },
  email: { type: String, required: true },
  previsaoChuva: { type: Boolean, required: true }
}, { timestamps: true })

export const ScheduleModel = mongoose.model<ISchedule>('Schedule', ScheduleSchema)
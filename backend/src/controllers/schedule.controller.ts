import { Request, Response, NextFunction } from "express";
import scheduleService from '../service/schedule.service'

const createScheduleByPacient = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { date, user } = req.body

    const schedule = await scheduleService.createScheduleByPacient(user.id, date)

    res.status(201).json(schedule)
  } catch (err) {
    next(err)
  }
}

const getSchedulesByPacientEmail = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const email = req.query.email as string 
    const schedules = await scheduleService.getSchedulesByPacientEmail(email)
    res.status(200).json(schedules)
  } catch (err) {
    next(err)
  }
}

export default {
  createScheduleByPacient,
  getSchedulesByPacientEmail,
}
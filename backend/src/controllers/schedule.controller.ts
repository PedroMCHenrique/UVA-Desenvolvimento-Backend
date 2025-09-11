import { Request, Response, NextFunction } from "express";
import scheduleService from '../service/schedule.service'
import BadRequest from "../customErrors/BadRequest";

const createScheduleByPacient = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { date } = req.body

    if (!req.user) {
      throw new BadRequest("Usuário não autenticado")
    }

    const { id } = req.user

    const schedule = await scheduleService.createScheduleByPacient(id, date)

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

const getAllSchedules = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const schedules = await scheduleService.getAllSchedules()
    res.status(200).json(schedules)
  } catch (err) {
    next(err)
  }
}

export default {
  createScheduleByPacient,
  getSchedulesByPacientEmail,
  getAllSchedules
}
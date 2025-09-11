import { Router } from 'express'
import scheduleController from '../controllers/schedule.controller'
import { validateToken } from '../middlewares/auth.middleware' 

const scheduleRouter = Router()

scheduleRouter.get('/pacient', validateToken, scheduleController.getSchedulesByPacientEmail)

scheduleRouter.post('/pacient', validateToken, scheduleController.createScheduleByPacient)

scheduleRouter.get('/', validateToken, scheduleController.getAllSchedules)

export default scheduleRouter
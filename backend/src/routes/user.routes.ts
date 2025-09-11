import { Router } from 'express'
import userController from '../controllers/user.controller.js'
const userRouter = Router()

userRouter.post('/register', userController.register)
userRouter.post('/login', userController.login)
userRouter.get('/list/:id', userController.findById)
userRouter.get('/list', userController.findAll)

export default userRouter
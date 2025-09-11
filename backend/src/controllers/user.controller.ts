import { NextFunction, Request, Response } from 'express'
import userSerivce from '../service/user.service'
import { IUser } from '../interfaces/IUser'

const register = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userResquest: IUser = req.body as IUser

    const user = await userSerivce.userRegister(userResquest)
    
    return res.status(201).json(user)
  } catch (err) {
    next(err)
  }
}

const login = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, password } = req.body

    const token = await userSerivce.login(email, password)
    res.status(200).json({ token })
  } catch (err) {
    next(err)
  }
}

const findAll = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const users = await userSerivce.findAll()
    return res.status(200).json(users)
  } catch (err) {
    next(err)
  }
}

const findById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params
    const user = await userSerivce.findById(id)
    return res.status(200).json(user)
  } catch (err) {
    next(err)
  }
}

export default {
  register,
  login,
  findAll,
  findById
}
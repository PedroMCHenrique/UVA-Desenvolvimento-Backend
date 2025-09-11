import Joi from 'joi'
import { IUser, UserType } from '../interfaces/IUser'
import BadRequest from '../customErrors/BadRequest'

const userType: UserType[] = ['PACIENTE', 'SECRETARIO', 'ADMIN']

export const userValidator = (userRequest: IUser) => {
  const validBody = Joi.object({
    name: Joi.string().min(2).max(100).required(),
    password: Joi.string().min(6).required(),
    email: Joi.string().email().required(),
    cpf: Joi.string(),
    phone: Joi.string(),
    type: Joi.string().valid(...userType).required(),
    endereco: Joi.any()
  })

  const { error } = validBody.validate(userRequest)
    if (error) {
      throw new BadRequest(error.message)
    }
}
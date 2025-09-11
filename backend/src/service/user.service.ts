import jwt from 'jsonwebtoken'
import mongoose from 'mongoose'
import Conflict from "../customErrors/Conflict"
import { UserModel } from "../database/schemas/user.schema"
import { IUser } from "../interfaces/IUser"
import { userValidator } from "../validations/user.validation"
import BadRequest from '../customErrors/BadRequest'
import NotFound from '../customErrors/NotFound'
import { findAddressByCEP } from '../client/cep.client'

const userRegister = async (userRequest: IUser) => {

  userValidator(userRequest)

  const user = await findUserByEmail(userRequest.email)

  if (user) {
    throw new Conflict('Email ja cadastrado')
  }

  const address = await getAddressByCEP(userRequest)

  userRequest.endereco = address

  const newUser = await UserModel.create(userRequest)
  console.log('M=userRegister, I=usuario cadastrado: ', newUser)
  return newUser
}

const findUserByEmail = async (email: string) => {
  return UserModel.findOne({ email: email })
}

const createToken = (userData: IUser) => {
  const secret = 'mysecret'
  return jwt.sign({ id: userData.id, name: userData.name, email: userData.email }, secret)
}

const login = async (email: string, password: string) => {
  const user = await UserModel.findOne({ email, password })

  if (!user) {
    throw new BadRequest('Email ou senha incorretas')
  }

  return createToken(user)
}

const findAll = async () => {
  const users = await UserModel.find()
  return users
}

const findById = async (id: string) => {

  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new BadRequest('ID no formato invalido')
  }

  const user = await UserModel.findOne({ _id: id})

  if (!user) {
    throw new NotFound('Usuario nao encontrado')
  }

  return user
}

const getAddressByCEP = async (userRequest: IUser) => {
  if (!userRequest.endereco) {
    throw new BadRequest('endereco nao pode ser vazio')
  }

  const { endereco } = userRequest

  const address = await findAddressByCEP(userRequest.endereco?.cep as string)

  endereco.cep = address.cep || endereco.cep
  endereco.estado = address.uf || endereco.estado
  endereco.cidade = address.localidade || endereco.cidade
  endereco.bairro = address.bairro || endereco.bairro
  endereco.logradouro = address.logradouro || endereco.logradouro
  
  return userRequest.endereco
}

export default {
  userRegister,
  login,
  findAll,
  findById
}
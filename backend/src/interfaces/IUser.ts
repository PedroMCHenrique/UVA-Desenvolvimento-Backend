import { IAddress } from './IAddress'

export type UserType
 = 'PACIENTE' | 'SECRETARIO' | 'ADMIN'

export interface IUser {
  id: string
  name: string
  email: string
  password: string
  cpf?: string
  phone?: string
  type: UserType
  endereco?: IAddress
}
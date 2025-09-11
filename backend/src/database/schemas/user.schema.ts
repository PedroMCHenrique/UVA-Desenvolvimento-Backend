import mongoose, { Schema, Document } from 'mongoose'
import { IUser } from '../../interfaces/IUser'
import { IAddress } from '../../interfaces/IAddress'

const AddressSchema = new Schema<IAddress>({
  cep: { type: String, required: true },
  logradouro: { type: String, required: true },
  numero: { type: String },
  complemento: { type: String },
  bairro: { type: String, required: true },
  cidade: { type: String, required: true },
  estado: { type: String, required: true }
}, { _id: false })

const UserSchema = new Schema<IUser>({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true, select: false },
  cpf: { type: String },
  phone: { type: String },
  type: { type: String, enum: ['PACIENTE', 'SECRETARIO', 'ADMIN'], required: true },
  endereco: { type: AddressSchema, required: false }
}, { timestamps: true })

export const UserModel = mongoose.model<IUser>("User", UserSchema)
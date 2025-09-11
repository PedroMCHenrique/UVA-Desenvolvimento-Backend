import mongoose from 'mongoose'

export async function connectDB() {
  try {
    await mongoose.connect('mongodb://admin:admin123@localhost:27017/minha_clinica?authSource=admin')
    console.log('Conectado ao MongoDB')
  } catch (err) {
    console.error('Erro ao conectar no MongoDB:', err)
    process.exit(1)
  }
}

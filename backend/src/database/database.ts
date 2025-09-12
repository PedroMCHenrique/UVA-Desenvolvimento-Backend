import mongoose from 'mongoose'

export async function connectDB() {
  try {
    const uri = process.env.MONGO_URI || 'mongodb://admin:admin123@localhost:27017/minha_clinica?authSource=admin'
    
    await mongoose.connect(uri)
    
    console.log('Conectado ao MongoDB')
  } catch (err) {
    console.error('Erro ao conectar no MongoDB:', err)
    process.exit(1)
  }
}

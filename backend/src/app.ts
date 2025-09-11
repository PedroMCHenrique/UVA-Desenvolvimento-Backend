import express, { NextFunction, Request, Response }  from 'express'
import cors from 'cors'
import { connectDB } from './database/database'
import userRouter from './routes/user.routes'
import scheduleRouter from './routes/schedule.routes'

const PORT = 3000

const app = express()

app.use(express.json())
app.use(cors())

connectDB()

app.use('/users', userRouter)

app.use('/schedule', scheduleRouter)

app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
  if (err.status) {
    return res.status(err.status).json({ error: err.message })
  }
  return res.status(500).json({ error: err.message })
})

app.listen(PORT, () => console.log(`Server running on port: ${PORT}`))
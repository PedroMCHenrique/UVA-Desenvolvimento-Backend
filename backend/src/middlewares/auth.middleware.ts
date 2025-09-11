import { Request, Response, NextFunction } from 'express'
import jwt from 'jsonwebtoken'

export const validateToken = (req: Request, res: Response, next: NextFunction) => {
  try {
    const { authorization } = req.headers
    
    if (!authorization) {
      return res.status(400).json({ message: 'token must be a valid token' })
    }

    const decoded = jwt.verify(authorization, 'mysecret')
    req.body.user = decoded
    
    next()
  } catch (err) {
    next(err)
  }
}
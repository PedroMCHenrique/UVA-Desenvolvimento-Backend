import { Request, Response, NextFunction } from 'express'
import jwt from 'jsonwebtoken'
import { IJwtUserPayload } from '../interfaces/IJwtUserPayload'

export const validateToken = (req: Request, res: Response, next: NextFunction) => {
  try {
    const { authorization } = req.headers
    
    if (!authorization) {
      return res.status(400).json({ message: 'token must be a valid token' })
    }

    const decoded = jwt.verify(authorization, 'mysecret') as IJwtUserPayload
    req.user = decoded
    
    next()
  } catch (err) {
    next(err)
  }
}
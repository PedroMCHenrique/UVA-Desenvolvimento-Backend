import { JwtPayload } from "jsonwebtoken"

export interface IJwtUserPayload extends JwtPayload {
  id: string
  email: string
  type: string
}
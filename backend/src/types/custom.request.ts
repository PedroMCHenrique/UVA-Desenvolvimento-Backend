import { IJwtUserPayload } from '../interfaces/IJwtUserPayload'

declare module 'express-serve-static-core' {
  interface Request {
    user?: IJwtUserPayload
  }
}

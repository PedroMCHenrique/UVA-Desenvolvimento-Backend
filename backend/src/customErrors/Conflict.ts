export default class Conflict extends Error {
  status: number =  409
  
  constructor(message: string) {
    super(message)
  }
}
export const parseDate = (dateStr: string): Date => {
  
  const dateTimeRegex = /^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[0-2])\/\d{4} ([01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]$/

  if (!dateTimeRegex.test(dateStr)) {
  throw new Error('Formato de data inválido. Use dd/MM/yyyy hh:mm:ss')
}
  
  const [datePart, timePart] = dateStr.split(' ')
  const [day, month, year] = datePart.split('/').map(Number)
  const [hours, minutes, seconds] = timePart.split(':').map(Number)

  return new Date(year, month - 1, day, hours, minutes, seconds)
}
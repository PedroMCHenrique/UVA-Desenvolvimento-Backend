import axios from 'axios'
import BadRequest from '../customErrors/BadRequest'
import NotFound from '../customErrors/NotFound'

const OPEN_WEATHER_URL = 'https://api.openweathermap.org/data/2.5/forecast'
const API_KEY = process.env.OPENWEATHER_KEY || '721cdf30946ee4e2c0588f7efb3b3831'

type OWMForecast = {
  list: {
    dt_txt: string
    weather: {
      main: string
    }[]
  }[]
}

export const formatDateForOWM = (dateStr: string): string => {
  // Recebe "12/09/2025 15:00:00"
  const [datePart] = dateStr.split(' ')
  const [day, month, year] = datePart.split('/').map(Number)

  // Retorna "2025-09-12"
  return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`
}

export const checkRainByCity = async (city: string, date: string) => {
  if (!city || !date) {
    throw new BadRequest('Cidade e data são obrigatórios')
  }

  const response = await axios.get<OWMForecast>(
    `${OPEN_WEATHER_URL}?q=${encodeURIComponent(city)},BR&appid=${API_KEY}&units=metric&lang=pt_br`
  )


  const isoDate = formatDateForOWM(date)

  const forecasts = response.data.list.filter(f => f.dt_txt.startsWith(isoDate))

  if (forecasts.length === 0) {
    throw new NotFound('Não há previsão para a data informada')
  }

  const rain = forecasts.some(f => f.weather.some(w => w.main.toLowerCase().includes('rain')))
  
  return {
    cidade: city,
    date,
    rain
  }
}

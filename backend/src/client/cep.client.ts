import axios from 'axios'
import BadRequest from '../customErrors/BadRequest'
import NotFound from '../customErrors/NotFound'

const VIA_CEP_URL = 'https://viacep.com.br/ws/'

export type ViaCepResponse = {
  cep: string
  logradouro: string
  complemento: string
  bairro: string
  localidade: string
  uf: string
  ibge: string
  gia: string
  ddd: string
  siafi: string
  erro?: boolean
}

export const findAddressByCEP = async (cep: string) => {

   const cepRegex = /^[0-9]{5}-?[0-9]{3}$/
  if (!cepRegex.test(cep)) {
    throw new BadRequest('CEP precisa ter 8 digitos numericos')
  }
  
  const response = await axios.get<ViaCepResponse>(`${VIA_CEP_URL}${cep}/json`)

  if (response.data.erro) {
    throw new NotFound('Cep nao encontrado')
  }

  return response.data
}
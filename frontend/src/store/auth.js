import { ref } from 'vue'
import api from '../lib/api'
import { decodeJwt } from '../utils/jwt'

const token = ref(localStorage.getItem('token') || '')
const user = ref(null)
const isAuthenticated = ref(!!token.value)

const setToken = (t) => {
  token.value = t
  isAuthenticated.value = !!t
  if (t) localStorage.setItem('token', t)
  else localStorage.removeItem('token')
}

const fetchMe = async () => {
  try {
    if (!token.value) return
    const payload = decodeJwt(token.value)
    if (!payload?.id) return
    const res = await api.get(`/users/list/${payload.id}`)
    user.value = res.data
  } catch (e) {
    console.error('fetchMe error', e)
    logout()
  }
}

const loginWithToken = async (t) => {
  setToken(t)
  await fetchMe()
}

const logout = () => {
  setToken('')
  user.value = null
}

export const auth = { token, user, isAuthenticated, fetchMe, loginWithToken, logout }

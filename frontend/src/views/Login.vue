<template>
  <div class="max-w-md mx-auto bg-white shadow rounded p-6">
    <h1 class="text-xl font-semibold mb-4">Entrar</h1>

    <form @submit.prevent="onSubmit" class="space-y-4">
      <div>
        <label class="block text-sm mb-1" for="email">Email</label>
        <input v-model="form.email" id="email" type="email" class="w-full border rounded px-3 py-2" required />
      </div>
      <div>
        <label class="block text-sm mb-1" for="password">Senha</label>
        <input v-model="form.password" id="password" type="password" class="w-full border rounded px-3 py-2" required />
      </div>
      <div v-if="error" class="text-red-600 text-sm">{{ error }}</div>
      <button :disabled="loading" class="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:opacity-50">
        {{ loading ? 'Entrando...' : 'Entrar' }}
      </button>
    </form>

    <p class="text-sm text-gray-600 mt-4">Não tem conta? <router-link class="text-blue-700" to="/register">Cadastre-se</router-link></p>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import api from '../lib/api'
import { auth } from '../store/auth'

const router = useRouter()
const loading = ref(false)
const error = ref('')
const form = reactive({ email: '', password: '' })

const onSubmit = async () => {
  error.value = ''
  loading.value = true
  try {
    const res = await api.post('/users/login', form)
    await auth.loginWithToken(res.data.token)
    const type = auth.user.value?.type
    const dest = type === 'PACIENTE' ? '/schedule' : '/admin'
    router.push(dest)
  } catch (e) {
    error.value = e?.response?.data?.error || 'Falha ao autenticar'
  } finally {
    loading.value = false
  }
}
</script>

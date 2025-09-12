<template>
  <div class="max-w-2xl mx-auto bg-white shadow rounded p-6">
    <h1 class="text-xl font-semibold mb-4">Cadastro</h1>

    <form @submit.prevent="onSubmit" class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="md:col-span-2">
        <label class="block text-sm mb-1" for="name">Nome</label>
        <input v-model="form.name" id="name" type="text" class="w-full border rounded px-3 py-2" required />
      </div>
      <div>
        <label class="block text-sm mb-1" for="email">Email</label>
        <input v-model="form.email" id="email" type="email" class="w-full border rounded px-3 py-2" required />
      </div>
      <div>
        <label class="block text-sm mb-1" for="password">Senha</label>
        <input v-model="form.password" id="password" type="password" class="w-full border rounded px-3 py-2" required />
      </div>
      <div>
        <label class="block text-sm mb-1" for="cpf">CPF</label>
        <input v-model="form.cpf" id="cpf" type="text" class="w-full border rounded px-3 py-2" />
      </div>
      <div>
        <label class="block text-sm mb-1" for="phone">Telefone</label>
        <input v-model="form.phone" id="phone" type="text" class="w-full border rounded px-3 py-2" />
      </div>
      <div>
        <label class="block text-sm mb-1" for="type">Tipo de usuário</label>
        <select v-model="form.type" id="type" class="w-full border rounded px-3 py-2" required>
          <option value="PACIENTE">PACIENTE</option>
          <option value="SECRETARIO">SECRETARIO</option>
          <option value="ADMIN">ADMIN</option>
        </select>
      </div>

      <div class="md:col-span-2 mt-2">
        <h2 class="font-medium mb-2">Endereço</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label class="block text-sm mb-1" for="cep">CEP</label>
            <input v-model="form.endereco.cep" id="cep" type="text" placeholder="00000-000" class="w-full border rounded px-3 py-2" required />
          </div>
          <div>
            <label class="block text-sm mb-1" for="numero">Número (opcional)</label>
            <input v-model="form.endereco.numero" id="numero" type="text" class="w-full border rounded px-3 py-2" />
          </div>
          <div>
            <label class="block text-sm mb-1" for="complemento">Complemento (opcional)</label>
            <input v-model="form.endereco.complemento" id="complemento" type="text" class="w-full border rounded px-3 py-2" />
          </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
          <div>
            <label class="block text-sm mb-1" for="logradouro">Rua (Logradouro)</label>
            <input v-model="form.endereco.logradouro" id="logradouro" type="text" class="w-full border rounded px-3 py-2" placeholder="Preencha caso não retorne pelo CEP" />
          </div>
          <div>
            <label class="block text-sm mb-1" for="bairro">Bairro</label>
            <input v-model="form.endereco.bairro" id="bairro" type="text" class="w-full border rounded px-3 py-2" placeholder="Preencha caso não retorne pelo CEP" />
          </div>
        </div>
        <div class="mt-2 flex items-center gap-2">
          <button type="button" @click="buscarCep" class="px-3 py-2 bg-gray-100 rounded border hover:bg-gray-200">Buscar CEP</button>
          <span v-if="cepStatus" class="text-sm" :class="cepStatusClass">{{ cepStatus }}</span>
        </div>
        <div v-if="addressPreview" class="mt-2 text-sm text-gray-700">
          {{ addressPreview.logradouro }} - {{ addressPreview.bairro }}, {{ addressPreview.localidade }} / {{ addressPreview.uf }}
        </div>
      </div>

      <div v-if="error" class="md:col-span-2 text-red-600 text-sm">{{ error }}</div>
      <div class="md:col-span-2">
        <button :disabled="loading" class="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:opacity-50">
          {{ loading ? 'Cadastrando...' : 'Cadastrar' }}
        </button>
      </div>
    </form>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import api from '../lib/api'

const router = useRouter()
const loading = ref(false)
const error = ref('')
const addressPreview = ref(null)
const cepStatus = ref('')
const cepStatusClass = ref('text-gray-600')

const form = reactive({
  name: '', email: '', password: '', cpf: '', phone: '', type: 'PACIENTE',
  endereco: { cep: '', numero: '', complemento: '', logradouro: '', bairro: '' }
})

const buscarCep = async () => {
  cepStatus.value = ''
  addressPreview.value = null
  if (!form.endereco.cep) return
  try {
    const cep = form.endereco.cep.replace(/\D/g, '')
    const res = await fetch(`https://viacep.com.br/ws/${cep}/json/`)
    const data = await res.json()
    if (data.erro) throw new Error('CEP não encontrado')
    addressPreview.value = data
    form.endereco.logradouro = data.logradouro || form.endereco.logradouro || ''
    form.endereco.bairro = data.bairro || form.endereco.bairro || ''
    cepStatus.value = 'CEP encontrado'
    cepStatusClass.value = 'text-green-600'
  } catch (e) {
    cepStatus.value = e.message || 'Erro ao buscar CEP'
    cepStatusClass.value = 'text-red-600'
  }
}

const onSubmit = async () => {
  error.value = ''
  loading.value = true
  try {
    await api.post('/users/register', form)
    router.push('/login')
  } catch (e) {
    error.value = e?.response?.data?.error || 'Falha ao cadastrar'
  } finally {
    loading.value = false
  }
}
</script>

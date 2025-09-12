<template>
  <div class="max-w-5xl mx-auto bg-white shadow rounded p-6">
    <h1 class="text-xl font-semibold mb-4">Painel Administrativo</h1>

    <div v-if="loading" class="text-gray-600">Carregando...</div>
    <div v-else>
      <div v-if="error" class="text-red-600 text-sm mb-3">{{ error }}</div>

      <h2 class="text-lg font-medium mt-2 mb-2">Agendamentos</h2>
      <div v-if="items.length === 0" class="text-gray-600">Nenhum agendamento encontrado.</div>
      <div class="overflow-x-auto" v-else>
        <table class="min-w-full text-sm">
          <thead class="bg-gray-100 text-left">
            <tr>
              <th class="px-3 py-2">Paciente</th>
              <th class="px-3 py-2">Email</th>
              <th class="px-3 py-2">Data/Hora</th>
              <th class="px-3 py-2">Chuva</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in items" :key="item._id" class="border-b">
              <td class="px-3 py-2">{{ item.nome }}</td>
              <td class="px-3 py-2">{{ item.email }}</td>
              <td class="px-3 py-2">{{ formatFromISO(item.dataHora) }}</td>
              <td class="px-3 py-2">
                <span :class="item.previsaoChuva ? 'text-red-600' : 'text-green-600'">
                  {{ item.previsaoChuva ? 'Chuva prevista' : 'Sem chuva' }}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Usuários -->
      <h2 class="text-lg font-medium mt-6 mb-2">Usuários</h2>
      <div v-if="users.length === 0" class="text-gray-600">Nenhum usuário encontrado.</div>
      <div class="overflow-x-auto" v-else>
        <table class="min-w-full text-sm">
          <thead class="bg-gray-100 text-left">
            <tr>
              <th class="px-3 py-2">Nome</th>
              <th class="px-3 py-2">Email</th>
              <th class="px-3 py-2">Tipo</th>
              <th class="px-3 py-2">Cidade</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="u in users" :key="u._id" class="border-b">
              <td class="px-3 py-2">{{ u.name }}</td>
              <td class="px-3 py-2">{{ u.email }}</td>
              <td class="px-3 py-2">{{ u.type }}</td>
              <td class="px-3 py-2">{{ u.endereco?.cidade || '-' }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import api from '../lib/api'
import { formatFromISO } from '../utils/date'

const items = ref([])
const users = ref([])
const loading = ref(true)
const error = ref('')

const fetchData = async () => {
  error.value = ''
  loading.value = true
  try {
    const [schedulesRes, usersRes] = await Promise.all([
      api.get('/schedule'),
      api.get('/users/list'),
    ])
    items.value = schedulesRes.data
    users.value = usersRes.data
  } catch (e) {
    error.value = e?.response?.data?.error || 'Falha ao carregar dados'
  } finally {
    loading.value = false
  }
}

onMounted(fetchData)
</script>

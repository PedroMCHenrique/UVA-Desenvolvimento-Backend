<template>
  <div class="max-w-3xl mx-auto bg-white shadow rounded p-6">
    <h1 class="text-xl font-semibold mb-4">Meus Agendamentos</h1>

    <div v-if="loading" class="text-gray-600">Carregando...</div>
    <div v-else>
      <div v-if="error" class="text-red-600 text-sm mb-3">{{ error }}</div>
      <div v-if="items.length === 0" class="text-gray-600">Nenhum agendamento encontrado.</div>
      <ul class="divide-y">
        <li v-for="item in items" :key="item._id" class="py-3">
          <div class="flex items-center justify-between">
            <div>
              <div class="font-medium">{{ item.nome }} <span class="text-gray-500 text-sm">({{ item.email }})</span></div>
              <div class="text-sm text-gray-700">{{ formatFromISO(item.dataHora) }}</div>
            </div>
            <div>
              <span :class="item.previsaoChuva ? 'text-red-600' : 'text-green-600'">
                {{ item.previsaoChuva ? 'Chuva prevista' : 'Sem chuva' }}
              </span>
            </div>
          </div>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import api from '../lib/api'
import { auth } from '../store/auth'
import { formatFromISO } from '../utils/date'

const items = ref([])
const loading = ref(true)
const error = ref('')

const fetchData = async () => {
  error.value = ''
  loading.value = true
  try {
    const email = auth.user.value?.email
    const res = await api.get('/schedule/pacient', { params: { email } })
    items.value = res.data
  } catch (e) {
    error.value = e?.response?.data?.error || 'Falha ao carregar agendamentos'
  } finally {
    loading.value = false
  }
}

onMounted(fetchData)
</script>

<template>
  <div class="max-w-xl mx-auto bg-white shadow rounded p-6">
    <h1 class="text-xl font-semibold mb-4">Agendar Consulta</h1>

    <form @submit.prevent="onSubmit" class="space-y-4">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label class="block text-sm mb-1" for="date">Data</label>
          <input v-model="date" id="date" type="date" class="w-full border rounded px-3 py-2" required />
        </div>
        <div>
          <label class="block text-sm mb-1" for="time">Hora</label>
          <input v-model="time" id="time" type="time" step="1" class="w-full border rounded px-3 py-2" required />
        </div>
      </div>

      <div v-if="error" class="text-red-600 text-sm">{{ error }}</div>
      <button :disabled="loading" class="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:opacity-50">
        {{ loading ? 'Agendando...' : 'Agendar' }}
      </button>
    </form>

    <div v-if="result" class="mt-6 p-4 border rounded bg-gray-50">
      <h2 class="font-medium mb-2">Agendamento criado</h2>
      <p><span class="font-medium">Data/Hora:</span> {{ formattedDate(result.dataHora) }}</p>
      <p><span class="font-medium">Chuva prevista:</span> <span :class="result.previsaoChuva ? 'text-red-600' : 'text-green-600'">{{ result.previsaoChuva ? 'Sim' : 'Não' }}</span></p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import api from '../lib/api'
import { formatToBackend, formatFromISO } from '../utils/date'

const date = ref('')
const time = ref('')
const loading = ref(false)
const error = ref('')
const result = ref(null)

const formattedDate = (iso) => formatFromISO(iso)

const onSubmit = async () => {
  error.value = ''
  result.value = null
  loading.value = true
  try {
    const dateStr = formatToBackend(date.value, time.value)
    const res = await api.post('/schedule/pacient', { date: dateStr })
    result.value = res.data
  } catch (e) {
    error.value = e?.response?.data?.error || 'Falha ao criar agendamento'
  } finally {
    loading.value = false
  }
}
</script>

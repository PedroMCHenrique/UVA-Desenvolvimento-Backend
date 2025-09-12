<template>
  <header class="bg-white shadow">
    <div class="container py-4 flex items-center justify-between">
      <router-link to="/" class="font-semibold text-lg">Clínica</router-link>
      <nav class="flex items-center gap-4">
        <template v-if="auth.isAuthenticated.value">
          <template v-if="isPatient">
            <router-link class="text-sm text-gray-700 hover:text-gray-900" to="/schedule">Agendar</router-link>
            <router-link class="text-sm text-gray-700 hover:text-gray-900" to="/my-appointments">Meus Agendamentos</router-link>
          </template>
          <template v-else>
            <router-link class="text-sm text-gray-700 hover:text-gray-900" to="/admin">Admin</router-link>
          </template>
          <span class="text-sm text-gray-500">Olá, {{ auth.user.value?.name }}</span>
          <button @click="logout" class="text-sm text-red-600 hover:text-red-700">Sair</button>
        </template>
        <template v-else>
          <router-link class="text-sm text-gray-700 hover:text-gray-900" to="/login">Entrar</router-link>
          <router-link class="text-sm text-gray-700 hover:text-gray-900" to="/register">Cadastrar</router-link>
        </template>
      </nav>
    </div>
  </header>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { auth } from '../store/auth'

const router = useRouter()
const isStaff = computed(() => auth.user.value && ['ADMIN','SECRETARIO'].includes(auth.user.value.type))
const isPatient = computed(() => auth.user.value && auth.user.value.type === 'PACIENTE')

const logout = () => {
  auth.logout()
  router.push('/login')
}
</script>

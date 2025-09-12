import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import './index.css'

import Login from './views/Login.vue'
import Register from './views/Register.vue'
import Schedule from './views/Schedule.vue'
import MyAppointments from './views/MyAppointments.vue'
import AdminDashboard from './views/AdminDashboard.vue'
import { auth } from './store/auth'

const isStaff = () => auth.user.value && ['ADMIN', 'SECRETARIO'].includes(auth.user.value.type)
const isPatient = () => auth.user.value && auth.user.value.type === 'PACIENTE'

const routes = [
  { path: '/', redirect: () => {
      if (!auth.isAuthenticated.value) return '/login'
      return isPatient() ? '/schedule' : '/admin'
    }
  },
  { path: '/login', component: Login },
  { path: '/register', component: Register },
  { path: '/schedule', component: Schedule, meta: { requiresAuth: true, requiresPatient: true } },
  { path: '/my-appointments', component: MyAppointments, meta: { requiresAuth: true, requiresPatient: true } },
  { path: '/admin', component: AdminDashboard, meta: { requiresAuth: true, requiresStaff: true } },
]

const router = createRouter({ history: createWebHistory(), routes })

router.beforeEach(async (to, _from, next) => {
  if (to.meta.requiresAuth && !auth.isAuthenticated.value) {
    return next('/login')
  }
  if (auth.isAuthenticated.value && !auth.user.value) {
    await auth.fetchMe()
  }
  if (to.meta.requiresStaff && !isStaff()) {
    return next('/schedule')
  }
  if (to.meta.requiresPatient && !isPatient()) {
    return next('/admin')
  }
  next()
})

if (auth.isAuthenticated.value) {
  auth.fetchMe()
}

createApp(App).use(router).mount('#app')

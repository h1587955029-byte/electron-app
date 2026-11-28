import { createRouter, createMemoryHistory } from 'vue-router'

import home from '../renderer/src/components/Home.vue'
import profile from '../renderer/src/components/Profile.vue'
import courseDetail from '../renderer/src/components/courseDetail.vue'


const routes = [
  { path: '/home', component: home },
  { path: '/profile', component: profile },
  { path: '/courses/:id', component: courseDetail },
  { path: '/', redirect: '/home' },

]

export const router = createRouter({
  history: createMemoryHistory(),
  routes,
})
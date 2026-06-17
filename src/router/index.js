import { createRouter, createWebHashHistory } from 'vue-router'
import LandingPage from '../App.vue'
import HomePage from '../pages/HomePage.vue'

const routes = [
  { path: '/', component: LandingPage },
  { path: '/home', component: HomePage }
]

export default createRouter({
  history: createWebHashHistory(),
  routes
})

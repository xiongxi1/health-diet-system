import Vue from 'vue'
import Router from 'vue-router'
import Home from '../views/Home.vue'
import About from '../views/About.vue'
import Login from '../components/Login.vue'
import Register from '../components/Register.vue'
import Dashboard from '../components/Dashboard.vue'
import DietLog from '../components/DietLog.vue'
import NutritionAnalysis from '../components/NutritionAnalysis.vue'
import Recommendations from '../components/Recommendations.vue'
import ProgressTracker from '../components/ProgressTracker.vue'

Vue.use(Router)

export default new Router({
  mode: 'history',
  routes: [
    {
      path: '/',
      name: 'Home',
      component: Home
    },
    {
      path: '/about',
      name: 'About',
      component: About
    },
    {
      path: '/login',
      name: 'Login',
      component: Login
    },
    {
      path: '/register',
      name: 'Register',
      component: Register
    },
    {
      path: '/dashboard',
      name: 'Dashboard',
      component: Dashboard
    },
    {
      path: '/diet-log',
      name: 'DietLog',
      component: DietLog
    },
    {
      path: '/nutrition-analysis',
      name: 'NutritionAnalysis',
      component: NutritionAnalysis
    },
    {
      path: '/recommendations',
      name: 'Recommendations',
      component: Recommendations
    },
    {
      path: '/progress-tracker',
      name: 'ProgressTracker',
      component: ProgressTracker
    }
  ]
})
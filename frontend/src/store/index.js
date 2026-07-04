import Vue from 'vue'
import Vuex from 'vuex'

Vue.use(Vuex)

export default new Vuex.Store({
  state: {
    user: null,
    dietLogs: [],
    nutritionData: {},
    recommendations: [],
    progress: {}
  },
  mutations: {
    SET_USER(state, user) {
      state.user = user
    },
    ADD_DIET_LOG(state, log) {
      state.dietLogs.push(log)
    },
    SET_NUTRITION_DATA(state, data) {
      state.nutritionData = data
    },
    SET_RECOMMENDATIONS(state, recommendations) {
      state.recommendations = recommendations
    },
    SET_PROGRESS(state, progress) {
      state.progress = progress
    }
  },
  actions: {
    login({ commit }, user) {
      commit('SET_USER', user)
    },
    addDietLog({ commit }, log) {
      commit('ADD_DIET_LOG', log)
    },
    fetchNutritionData({ commit }, data) {
      commit('SET_NUTRITION_DATA', data)
    },
    fetchRecommendations({ commit }, recommendations) {
      commit('SET_RECOMMENDATIONS', recommendations)
    },
    updateProgress({ commit }, progress) {
      commit('SET_PROGRESS', progress)
    }
  },
  getters: {
    isLoggedIn: state => !!state.user,
    getUser: state => state.user,
    getDietLogs: state => state.dietLogs,
    getNutritionData: state => state.nutritionData,
    getRecommendations: state => state.recommendations,
    getProgress: state => state.progress
  }
})
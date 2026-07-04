<template>
  <div class="recommendations">
    <h2>个性化饮食推荐</h2>
    <div v-if="recommendations.length === 0">
      <p>没有可用的饮食推荐。</p>
    </div>
    <ul v-else>
      <li v-for="(item, index) in recommendations" :key="index">
        <h3>{{ item.title }}</h3>
        <p>{{ item.description }}</p>
        <p>营养成分: {{ item.nutrition }}</p>
      </li>
    </ul>
  </div>
</template>

<script>
export default {
  data() {
    return {
      recommendations: []
    };
  },
  created() {
    this.fetchRecommendations();
  },
  methods: {
    async fetchRecommendations() {
      try {
        const response = await fetch('/api/recommendations');
        if (response.ok) {
          this.recommendations = await response.json();
        } else {
          console.error('无法获取推荐数据');
        }
      } catch (error) {
        console.error('请求失败:', error);
      }
    }
  }
};
</script>

<style scoped>
.recommendations {
  padding: 20px;
}
.recommendations h2 {
  margin-bottom: 20px;
}
.recommendations ul {
  list-style-type: none;
  padding: 0;
}
.recommendations li {
  margin-bottom: 15px;
  border: 1px solid #ccc;
  padding: 10px;
  border-radius: 5px;
}
</style>
<template>
  <div class="nutrition-analysis">
    <h1>营养成分分析</h1>
    <div v-if="nutritionData">
      <h2>饮食日志</h2>
      <ul>
        <li v-for="(item, index) in nutritionData" :key="index">
          {{ item.food }}: {{ item.calories }} 卡路里, {{ item.protein }} 克蛋白质, {{ item.carbs }} 克碳水化合物, {{ item.fats }} 克脂肪
        </li>
      </ul>
      <h3>总营养成分</h3>
      <p>总卡路里: {{ totalCalories }} 卡路里</p>
      <p>总蛋白质: {{ totalProtein }} 克</p>
      <p>总碳水化合物: {{ totalCarbs }} 克</p>
      <p>总脂肪: {{ totalFats }} 克</p>
    </div>
    <div v-else>
      <p>正在加载营养数据...</p>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      nutritionData: null,
    };
  },
  computed: {
    totalCalories() {
      return this.nutritionData.reduce((total, item) => total + item.calories, 0);
    },
    totalProtein() {
      return this.nutritionData.reduce((total, item) => total + item.protein, 0);
    },
    totalCarbs() {
      return this.nutritionData.reduce((total, item) => total + item.carbs, 0);
    },
    totalFats() {
      return this.nutritionData.reduce((total, item) => total + item.fats, 0);
    },
  },
  mounted() {
    this.fetchNutritionData();
  },
  methods: {
    async fetchNutritionData() {
      try {
        const response = await fetch('/api/nutrition'); // 假设后端API路径
        this.nutritionData = await response.json();
      } catch (error) {
        console.error('获取营养数据失败:', error);
      }
    },
  },
};
</script>

<style scoped>
.nutrition-analysis {
  padding: 20px;
}
</style>
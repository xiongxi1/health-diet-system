<template>
  <div class="dashboard">
    <h1>个人健康仪表盘</h1>
    <div class="health-data">
      <h2>健康数据</h2>
      <p>体重: {{ userData.weight }} kg</p>
      <p>身高: {{ userData.height }} cm</p>
      <p>年龄: {{ userData.age }} 岁</p>
      <p>活动水平: {{ userData.activityLevel }}</p>
    </div>
    <div class="diet-recommendations">
      <h2>饮食建议</h2>
      <ul>
        <li v-for="recommendation in dietRecommendations" :key="recommendation.id">
          {{ recommendation.text }}
        </li>
      </ul>
    </div>
    <div class="progress-tracker">
      <h2>进度跟踪</h2>
      <p>当前目标: {{ userGoal }}</p>
      <p>当前进度: {{ progress }}%</p>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      userData: {
        weight: 70,
        height: 175,
        age: 25,
        activityLevel: '中等'
      },
      dietRecommendations: [
        { id: 1, text: '增加蔬菜摄入量' },
        { id: 2, text: '减少糖分摄入' },
        { id: 3, text: '保持水分摄入充足' }
      ],
      userGoal: '减重5公斤',
      progress: 40
    };
  }
};
</script>

<style scoped>
.dashboard {
  padding: 20px;
}

.health-data, .diet-recommendations, .progress-tracker {
  margin-bottom: 20px;
}

h1, h2 {
  color: #333;
}
</style>
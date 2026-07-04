<template>
  <div class="progress-tracker">
    <h2>饮食目标设定与进度跟踪</h2>
    <form @submit.prevent="setGoal">
      <div>
        <label for="goal">设定目标:</label>
        <input type="text" v-model="goal" id="goal" required />
      </div>
      <div>
        <label for="targetDate">目标日期:</label>
        <input type="date" v-model="targetDate" id="targetDate" required />
      </div>
      <button type="submit">设定目标</button>
    </form>

    <div v-if="progress">
      <h3>当前进度</h3>
      <p>目标: {{ progress.goal }}</p>
      <p>完成进度: {{ progress.completed }} / {{ progress.goal }}</p>
      <p>截止日期: {{ progress.targetDate }}</p>
    </div>

    <button @click="updateProgress">更新进度</button>
  </div>
</template>

<script>
export default {
  data() {
    return {
      goal: '',
      targetDate: '',
      progress: null,
    };
  },
  methods: {
    setGoal() {
      this.progress = {
        goal: this.goal,
        completed: 0,
        targetDate: this.targetDate,
      };
      this.goal = '';
      this.targetDate = '';
    },
    updateProgress() {
      if (this.progress) {
        const completed = prompt('请输入已完成的进度:');
        if (completed !== null) {
          this.progress.completed = Math.min(
            this.progress.completed + parseInt(completed, 10),
            this.progress.goal
          );
        }
      }
    },
  },
};
</script>

<style scoped>
.progress-tracker {
  padding: 20px;
  border: 1px solid #ccc;
  border-radius: 5px;
  max-width: 400px;
  margin: auto;
}
</style>
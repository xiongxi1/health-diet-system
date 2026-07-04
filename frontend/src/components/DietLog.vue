<template>
  <div class="diet-log">
    <h2>饮食日志</h2>
    <form @submit.prevent="addDietEntry">
      <div>
        <label for="foodItem">食物项:</label>
        <input type="text" v-model="foodItem" required />
      </div>
      <div>
        <label for="calories">卡路里:</label>
        <input type="number" v-model="calories" required />
      </div>
      <div>
        <label for="date">日期:</label>
        <input type="date" v-model="date" required />
      </div>
      <button type="submit">添加饮食记录</button>
    </form>

    <h3>饮食记录</h3>
    <ul>
      <li v-for="entry in dietEntries" :key="entry.id">
        {{ entry.date }} - {{ entry.foodItem }}: {{ entry.calories }} 卡路里
      </li>
    </ul>
  </div>
</template>

<script>
export default {
  data() {
    return {
      foodItem: '',
      calories: null,
      date: '',
      dietEntries: []
    };
  },
  methods: {
    addDietEntry() {
      const newEntry = {
        id: Date.now(),
        foodItem: this.foodItem,
        calories: this.calories,
        date: this.date
      };
      this.dietEntries.push(newEntry);
      this.foodItem = '';
      this.calories = null;
      this.date = '';
    }
  }
};
</script>

<style scoped>
.diet-log {
  max-width: 600px;
  margin: auto;
  padding: 20px;
  border: 1px solid #ccc;
  border-radius: 5px;
}
</style>
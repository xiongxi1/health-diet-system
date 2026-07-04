<template>
  <div class="register">
    <h2>用户注册</h2>
    <form @submit.prevent="registerUser">
      <div>
        <label for="username">用户名:</label>
        <input type="text" v-model="username" required />
      </div>
      <div>
        <label for="email">邮箱:</label>
        <input type="email" v-model="email" required />
      </div>
      <div>
        <label for="password">密码:</label>
        <input type="password" v-model="password" required />
      </div>
      <button type="submit">注册</button>
    </form>
    <p v-if="message">{{ message }}</p>
  </div>
</template>

<script>
export default {
  data() {
    return {
      username: '',
      email: '',
      password: '',
      message: ''
    };
  },
  methods: {
    async registerUser() {
      try {
        const response = await this.$http.post('/api/register', {
          username: this.username,
          email: this.email,
          password: this.password
        });
        this.message = '注册成功！';
      } catch (error) {
        this.message = '注册失败，请重试。';
      }
    }
  }
};
</script>

<style scoped>
.register {
  max-width: 400px;
  margin: auto;
  padding: 20px;
  border: 1px solid #ccc;
  border-radius: 5px;
}
.register h2 {
  text-align: center;
}
.register form {
  display: flex;
  flex-direction: column;
}
.register div {
  margin-bottom: 15px;
}
.register label {
  margin-bottom: 5px;
}
.register button {
  background-color: #4CAF50;
  color: white;
  border: none;
  padding: 10px;
  cursor: pointer;
}
.register button:hover {
  background-color: #45a049;
}
</style>
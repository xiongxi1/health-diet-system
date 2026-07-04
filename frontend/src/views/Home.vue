<template>
  <div class="home">
    <h1>欢迎来到个人健康饮食推荐系统</h1>
    <p>在这里，您可以记录您的健康数据，分析饮食日志，获取个性化饮食推荐，并设定饮食目标。</p>
    <router-link to="/login">登录</router-link> | 
    <router-link to="/register">注册</router-link>
  </div>
</template>

<script>
export default {
  name: 'Home'
}
</script>

<style scoped>
.home {
  text-align: center;
  margin-top: 50px;
}
</style>
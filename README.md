# 个人健康饮食推荐系统

> Spring Boot + Vue.js 全栈分离架构 | 毕业设计项目

![Tech Stack](https://img.shields.io/badge/Java-17-orange) ![Spring Boot](https://img.shields.io/badge/Spring_Boot-2.6-green) ![Vue.js](https://img.shields.io/badge/Vue.js-2.x-brightgreen) ![License](https://img.shields.io/badge/license-MIT-lightgrey)

---

## 🎯 项目简介

面向日常健康管理的全栈 Web 应用，支持用户记录每日饮食、查看营养摄入分析，并根据个人体质和饮食目标获得个性化食谱推荐。

## ✨ 功能特性

| 模块 | 功能 |
|------|------|
| 🔐 **用户认证** | 注册/登录，Spring Security 实现角色权限（用户/管理员） |
| 📝 **饮食日志** | 记录每日三餐，自动计算卡路里和营养素 |
| 📊 **营养分析** | 可视化展示营养摄入与推荐量的对比 |
| 🥗 **食谱推荐** | 基于 BMI、过敏食材、饮食目标的个性化匹配 |
| 🎯 **目标追踪** | 设定体重/营养目标，跟踪完成进度 |
| 🔍 **食谱浏览** | 浏览和搜索健康食谱库 |

## 🛠 技术栈

### 后端
- **Spring Boot 2.6** — 主框架
- **Spring Data JPA** — ORM 与数据持久化
- **Spring Security** — 认证与角色授权
- **H2** — 开发环境内存数据库
- **Redis** — 热门数据缓存
- **Spring Validation** — 请求参数校验

### 前端
- **Vue.js 2.x** — 前端框架
- **Vue Router** — 前端路由（SPA）
- **Vuex** — 状态管理
- **Axios** — HTTP 请求封装

## 📁 项目结构

```
personal-health-diet-system/
├── backend/                                # Spring Boot 后端
│   ├── src/main/java/com/example/personalhealth/
│   │   ├── PersonalHealthApplication.java  # 启动类
│   │   ├── controller/
│   │   │   ├── UserController.java         # 用户接口
│   │   │   ├── DietLogController.java      # 饮食日志接口
│   │   │   ├── HealthDataController.java   # 健康数据接口
│   │   │   └── RecommendationController.java # 推荐接口
│   │   ├── model/
│   │   │   ├── User.java                   # 用户实体
│   │   │   ├── DietLog.java                # 饮食日志实体
│   │   │   └── HealthData.java             # 健康数据实体
│   │   ├── repository/                     # JPA Repository
│   │   └── service/
│   │       ├── UserService.java            # 用户业务逻辑
│   │       └── RecommendationService.java  # 推荐算法
│   └── pom.xml
├── frontend/                               # Vue.js 前端
│   ├── src/
│   │   ├── components/
│   │   │   ├── Login.vue                   # 登录页
│   │   │   ├── Register.vue                # 注册页
│   │   │   ├── Dashboard.vue               # 仪表盘
│   │   │   ├── DietLog.vue                 # 饮食记录
│   │   │   ├── NutritionAnalysis.vue       # 营养分析
│   │   │   ├── Recommendations.vue          # 食谱推荐
│   │   │   └── ProgressTracker.vue         # 目标追踪
│   │   ├── router/index.js                 # 前端路由
│   │   ├── store/index.js                  # Vuex 状态管理
│   │   └── main.js                         # 入口文件
│   └── package.json
└── README.md
```

## 🚀 快速启动

### 前置条件
- JDK 17+
- Maven 3.8+
- Node.js 16+
- Redis（可选，不配也能跑）

### 1. 启动后端

```bash
cd backend
mvn spring-boot:run
# 后端运行在 http://localhost:8080
```

### 2. 启动前端

```bash
cd frontend
npm install
npm run serve
# 前端运行在 http://localhost:8081
```

### 3. 访问系统

浏览器打开 `http://localhost:8081`，注册新账户即可体验完整功能。

## 🔌 API 概览

| 接口 | 方法 | 说明 |
|------|------|------|
| `/api/user/register` | POST | 用户注册 |
| `/api/user/login` | POST | 用户登录 |
| `/api/dietlog` | POST / GET | 饮食日志增删查 |
| `/api/healthdata` | POST / GET | 健康数据管理 |
| `/api/recommendations` | GET | 获取个性化推荐 |

## 🧠 推荐算法设计

基于规则的多条件匹配推荐（本系统未使用 ML 模型）：

```
用户画像
├─ BMI 指数（身高 + 体重）
├─ 过敏食材列表
└─ 饮食目标（减脂 / 增肌 / 控糖）
         ↓
    食谱库过滤
    ├─ 过敏食材 → 排除含该食材的食谱
    ├─ BMI 分类 → 匹配对应热量区间
    │    • BMI < 18.5 → 高热量食谱
    │    • BMI 18.5~24 → 均衡食谱
    │    • BMI > 24 → 低热量食谱
    └─ 饮食目标 → 营养素配比调整
         • 减脂：低碳水 + 高蛋白
         • 增肌：高蛋白 + 适量碳水
         • 控糖：低GI食材优先
         ↓
    Top-N 推荐结果 → Redis 缓存
```

---

*昆明文理学院 2026 届计算机科学与技术专业毕业设计*

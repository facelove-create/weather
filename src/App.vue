<template>
  <!-- 加载界面 -->
  <div class="loading" v-if="loading">
    <div class="loading-box">
      <div class="loading-spin"></div>
      <div class="loading-text">气象数据加载中...</div>
    </div>
  </div>

  <div class="container">
    <div class="title">全国气象实时监控大屏(模拟数据)</div>
    <CardBox ref="cardBox" />

    <div class="data-chart">
      <div class="chart-card"><MapChart ref="mapRef" /></div>
      <div class="chart-card"><PieChart ref="pieRef" /></div>
      <div class="chart-card"><BarChart ref="barRef" /></div>
      <div class="chart-card"><LineChart ref="lineRef" /></div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import CardBox from './components/CardBox.vue'
import MapChart from './components/MapChart.vue'
import PieChart from './components/PieChart.vue'
import BarChart from './components/BarChart.vue'
import LineChart from './components/LineChart.vue'

const cardBox = ref(null)
const mapRef = ref(null)
const pieRef = ref(null)
const barRef = ref(null)
const lineRef = ref(null)
const loading = ref(true)
let timer = null

const updateAll = () => {
  cardBox.value?.updateCardData()
  mapRef.value?.render()
  pieRef.value?.render()
  barRef.value?.render()
  lineRef.value?.render()
}

const handleResize = () => {
  mapRef.value?.resize()
  pieRef.value?.resize()
  barRef.value?.resize()
  lineRef.value?.resize()
}

onMounted(() => {
  try {
    updateAll()
    timer = setInterval(updateAll, 10000)
    window.addEventListener('resize', handleResize)
  } catch (e) {
    console.error('初始化错误:', e)
  }
  setTimeout(() => {
    loading.value = false
  }, 600)
})

onUnmounted(() => {
  clearInterval(timer)
  window.removeEventListener('resize', handleResize)
})
</script>

<style>
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

html,
body {
    width: 100vw;
    height: 100vh;
    font-family: "Microsoft YaHei", sans-serif;
    overflow: hidden;
}

body {
    background-color: #000f26;
    background-image:
        radial-gradient(rgba(0, 160, 255, 0.1) 0%, transparent 40%),
        linear-gradient(rgba(0, 80, 180, 0.25) 1px, transparent 1px),
        linear-gradient(90deg, rgba(0, 80, 180, 0.25) 1px, transparent 1px);
    background-size: 100% 100%, 45px 45px, 45px 45px;
}

.loading {
    position: fixed;
    left: 0; top: 0;
    width: 100vw;
     height: 100vh;
    background: #000f26;
    z-index: 9999;
    display: flex;
    align-items: center;
    justify-content: center;
}
.loading-box{
    text-align: center;
}
.loading-spin {
    width: 50px; height: 50px;
    margin: 0 auto 20px;
    border: 3px solid rgba(0,160,255,0.2);
    border-top-color: #00a8ff;
    border-radius: 50%;
    animation: spin 1s linear infinite;
}
.loading-text{
    color: #fff;
    font-size: 18px;
    letter-spacing: 2px;
}
@keyframes spin {
    to { transform: rotate(360deg); }
}
</style>

<style scoped>
.container {
    width: 100vw;
    height: 100vh;
    padding: 15px 20px;
}

.title {
    font-weight: bold;
    font-size: 28px;
    text-align: center;
    letter-spacing: 3px;
    color: #ffffff;
    text-shadow:
        0 0 5px #fff,
        0 0 12px #00a8ff,
        0 0 25px #00a8ff,
        0 0 50px rgba(0, 160, 255, 0.7);
    margin-bottom: 20px;
}

.data-chart {
    display: grid;
    grid-template-columns: 1fr 1fr;
    grid-template-rows: 1fr 1fr;
    gap: 15px;
    height: calc(100vh - 210px);
}

.chart-card {
    background: rgba(0, 25, 58, 0.3);
    border: 1px solid rgba(0, 160, 255, 0.55);
    border-radius: 10px;
    padding: 15px;
    box-shadow:
        0 0 30px rgba(0, 160, 255, 0.2),
        0 10px 25px rgba(0, 0, 0, 0.4);
    position: relative;
    overflow: hidden;
}

.chart-card::before {
    content: "";
    position: absolute;
    width: 100%;
    height: 100%;
    top: 0;
    left: -100%;
    background: linear-gradient(90deg,
            transparent,
            rgba(0, 160, 255, 0.3),
            transparent);
    animation: lightflow 3s infinite linear;
}

.chart-inner {
    width: 100%;
    height: 100%;
    opacity: 0.9;
}
</style>
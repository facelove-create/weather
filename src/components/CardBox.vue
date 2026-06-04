<template>
  <div class="data-box">
    <div class="box-card" v-for="card in cards" :key="card.label">
      <div class="label">{{ card.label }}:</div>
      <div class="num">{{ card.value }}{{ card.unit }}</div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const cards = ref([
    { label: '全国实时最高气温', value: 0, unit: '°C' },
    { label: '全国实时最低气温', value: 0, unit: '°C' },
    { label: '全国气象预警实时发布数', value: 0, unit: '个' },
    { label: '观测设备在线率（模拟）', value: 0, unit: '%' }
])

function numflow(index,start,end,duration=2500){
         let starttime=null
         const card=cards.value[index]
         
         function animation(timestamp){
            if(!starttime){starttime=timestamp}
            const progress= Math.min(1,(timestamp-starttime)/duration)
            const current=start+progress*(end-start)
            card.value=Number(current.toFixed(1))
            if(progress<1){
                requestAnimationFrame(animation)
            }
         }
         requestAnimationFrame(animation)
}

function updateCardData(){
numflow(0,0,Math.floor(Math.random() * 6) + 33)
numflow(1, 0,Math.floor(Math.random() * 14) - 8)
numflow(2, 0,Math.floor(Math.random() * 61) + 60)
numflow(3,0,Math.floor(Math.random() * 5) + 93)
}

defineExpose({ updateCardData })
</script>

<style scoped>
.data-box {
    display: flex;
    gap: 20px;
    margin-bottom: 20px;
}

.box-card {
    flex: 1;
    padding: 15px;
    background: rgba(0, 25, 58, 0.35);
    border: 1px solid rgba(0, 160, 255, 0.6);
    border-radius: 10px;
    box-shadow:
        0 0 25px rgba(0, 160, 255, 0.25),
        0 8px 20px rgba(0, 0, 0, 0.4),
        inset 0 1px 0 rgba(255, 255, 255, 0.1);
    position: relative;
    overflow: hidden;
}

.box-card::before {
    content: "";
    position: absolute;
    width: 100%;
    height: 100%;
    top: 0;
    left: -100%;
    background: linear-gradient(90deg,
            transparent,
            rgba(0, 180, 255, 0.4),
            transparent);
    animation: lightflow 2.5s infinite linear;
}

@keyframes lightflow {
    0% {
        left: -100%;
    }

    100% {
        left: 100%
    }
}

.box-card .label {
    font-size: 16px;
    color: #b8d8f0;
    margin-bottom: 15px;
}

.box-card .num {
    font-weight: bold;
    font-size: 26px;
    letter-spacing: 2px;
    color: #00a8ff;
    text-shadow: 0 0 8px #00a8ff;
}
</style>
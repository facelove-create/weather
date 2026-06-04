<template>
  <div ref="barRef" class="chart-inner"></div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, defineExpose } from 'vue'
import { getbaseoption, colorlist } from '../utils/ChartUtils.js'

const barRef = ref(null)
let barchart = null

const render = () => {
    const option = getbaseoption();
    option.title.text = '重点城市空气质量排行  :';
    option.color = colorlist;
    option.tooltip.trigger= 'axis',
    option.tooltip.formatter= '{b}: {c} μg/m³',

    option.xAxis.data = ['北京', '上海', '广州', '深圳', '杭州', '南宁'];
    option.series = [{
        type: 'bar',
        data: [
            55 + Math.floor(Math.random() * 20),
            45 + Math.floor(Math.random() * 15),
            30 + Math.floor(Math.random() * 15),
            25 + Math.floor(Math.random() * 15),
            35 + Math.floor(Math.random() * 15),
            28 + Math.floor(Math.random() * 12)
        ],
        label: {
            show: true,
            position: 'top',
            fontSize: 15,
            formatter: '{c} ',
            textStyle: { color: '#fff' }
        },
        itemStyle: {
            color: colorlist[0],
            shadowBlur: 10,
            shadowColor: 'rgba(0,160,255,0.3)'
        }
    }];
    barchart.setOption(option);
}

onMounted(()=>{
    barchart = window.echarts.init(barRef.value)
    render()
})

defineExpose({ render, resize: ()=>barchart?.resize() })
onUnmounted(()=>barchart?.dispose())
</script>

<style scoped>
.chart-inner { 
    width:100%; 
    height:100%; 
    position: relative;
    overflow: hidden;
}
.chart-inner::before {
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
</style>
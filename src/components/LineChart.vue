<template>
  <div ref="lineRef" class="chart-inner"></div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, defineExpose } from 'vue'
import { getbaseoption, colorlist } from '../utils/ChartUtils.js'

const lineRef = ref(null)
let linechart = null

let lineX = ['3:00', '6:00', '9:00', '12:00', '15:00', '18:00', '21:00', '24:00'];
let lineY = [16, 15, 14, 18, 24, 25, 22, 19];

const render = () => {
    const option = getbaseoption();
    option.title.text = '南宁实时24小时内气温  :';
    option.tooltip.trigger = 'axis';
    option.tooltip.formatter='{b}:<br/>{c}°C'

    function updatelinedata() {
        lineX.push(lineX.shift());
        lineY.shift();
        lineY.push(Math.floor(Math.random() * 25 + 10));
    }
    updatelinedata();

    option.xAxis.data = lineX;
    option.series = [{
        type: 'line',
        smooth: true,
        data: lineY,
        label: {
            show: true,
            position: 'top',
            formatter: '{c}℃',
        },
        itemStyle: {
            color: colorlist[1]
        },
        areaStyle: {
            color: 'rgba(0,210,180,0.2)'
        }
    }];
    linechart.setOption(option);
}

onMounted(()=>{
    linechart = window.echarts.init(lineRef.value)
    render()
})

defineExpose({ render, resize: ()=>linechart?.resize() })
onUnmounted(()=>linechart?.dispose())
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
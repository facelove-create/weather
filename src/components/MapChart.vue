<template>
  <div ref="mapRef" class="chart-inner"></div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, defineExpose } from 'vue'
import { getbaseoption, colorlist } from '../utils/ChartUtils.js'

const mapRef = ref(null)
let mapchart = null

const render = () => {
    if (!mapchart) return
    const option=getbaseoption()
    option.xAxis={show:false}
    option.yAxis={show:false}
    option.title.text='全国各省实时气温（取各省平均值）:'
    option.visualMap={
        min:-20, max:40, text:['高温','低温'],textStyle:{color:'#fff'},
        inRange:{color: ['#4A90FF', '#36D399', '#FBBF24', '#F87171']},
    }
    option.tooltip.formatter='{b}:{c}°C'
    const provinces = ['北京','天津','河北','山西','内蒙古','辽宁','吉林','黑龙江','上海','江苏','浙江','安徽','福建','江西','山东','河南','湖北','湖南','广东','广西','海南','重庆','四川','贵州','云南','西藏','陕西','甘肃','青海','宁夏','新疆']
    const data=provinces.map(name=>({name,value:17+Math.floor(Math.random()*41)-20}))
    option.series=[{type:'map',map:'china',roam:true,label:{show:true,textStyle:{color:'#fff'}},data}]
    mapchart.setOption(option)
}

onMounted(()=>{ 
    mapchart=window.echarts.init(mapRef.value)
    render()
})
defineExpose({ render, resize:()=>mapchart?.resize() })
onUnmounted(()=>mapchart?.dispose())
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
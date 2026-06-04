<template>
  <div ref="pieRef" class="chart-inner"></div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, defineExpose } from 'vue'
import { getbaseoption, colorlist } from '../utils/ChartUtils.js'

const pieRef = ref(null)
let piechart = null

// 你原来的 render 函数 完全不动
const render = ()=>{
    const option=getbaseoption()
    option.title.text='广西各城市降水量占比  :'
    option.xAxis={show:false}
    option.yAxis={show:false}
    option.color = colorlist;

    option.legend={
        textStyle:{color:'#fff'},
        bottom:5
    }

    function getrandomsum(n,total){
        let arr = Array(n).fill(1)
        let sum = n
        while(sum<total){
            let i=Math.floor(Math.random()*5)
            arr[i]++
            sum++
        }
        return arr
    }
    const citys = [
    "南宁", "柳州", "桂林", "梧州",
    "北海", "防城港", "钦州", "贵港",
    "玉林", "百色","贺州", "河池", "来宾", "崇左"
    ]
    function randomcity(arr){
        let sortcitys=[...citys].sort(()=>Math.random()-0.5)
        return arr.map(num => sortcitys.splice(0,num).join('、'))
    }
    const pierandom = getrandomsum(5,14)
    const cityGroups = randomcity(pierandom)

    option.tooltip.formatter=(p) => `降水量：${p.name}<br/>数量：${p.value}个<br/>城市：${cityGroups[p.dataIndex]}`
    
    option.series=[{
        type:'pie',
        radius:'60%',
        label:{
            textStyle:{color:'#fff'},
            formatter:'{b} ({d}%)'
        },
        data:[
            { name: '0~10mm ', value: pierandom[0] },
            { name: '10~20mm ', value: pierandom[1] },
            { name: '20~30mm ', value: pierandom[2] },
            { name: '30~40mm ', value: pierandom[3] },
            { name: '40~50mm ', value: pierandom[4] },
        ]
    }]
    piechart.setOption(option)
}

onMounted(()=>{
    piechart = window.echarts.init(pieRef.value)
    render()
})

defineExpose({ render, resize: ()=>piechart?.resize() })
onUnmounted(()=>piechart?.dispose())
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
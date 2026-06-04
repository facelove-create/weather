// 公共颜色
export const colorlist = [
  '#4A90FF',
  '#36D399',
  '#FBBF24',
  '#F87171',
  '#A78BFA'
]

// 公共基础配置
export const getbaseoption = () => ({
  backgroundColor: 'transparent',
  title: { left: 50, textStyle: { color: '#fff' } },
  tooltip: {
    trigger: 'item',
    textStyle: { color: '#fff' },
    backgroundColor: 'rgba(0,30,60,0.7)',
    borderColor: 'rgba(0,160,255,0.5)',
  },
  xAxis: {
    type: 'category',
    axisLine: { lineStyle: { color: '#fff' } },
    axisLabel: { textStyle: { color: '#fff' } }
  },
  yAxis: {
    type: 'value',
    axisLine: { show: true, lineStyle: { color: '#fff' } },
    axisLabel: { textStyle: { color: '#fff' } },
    splitLine: { lineStyle: { color: 'rgba(255,255,255,0.15)' } },
  }
})
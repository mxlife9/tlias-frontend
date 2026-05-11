<script setup>
import { onMounted } from 'vue'
import * as echarts from 'echarts'
import { queryStudentCountDataApi, queryStudentDegreeDataApi } from '@/api/report'

onMounted(() => {
  loadStudentCountChart()
  loadDegreeChart()
})

const loadStudentCountChart = async () => {
  let result = await queryStudentCountDataApi()
  let clazzList = result.data.clazzList
  let dataList = result.data.dataList
  initStudentCountChart(clazzList, dataList)
}

const loadDegreeChart = async () => {
  let result = await queryStudentDegreeDataApi()
  initDegreeChart(result.data)
}

function initStudentCountChart(clazzList, dataList) {
  var myChart = echarts.init(document.getElementById('container1'))
  myChart.setOption({
    title: {
      text: '班级人数统计',
      textStyle: { fontSize: 18, fontWeight: 600 },
      left: 'center'
    },
    grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
    tooltip: {},
    xAxis: { data: clazzList },
    yAxis: {},
    series: [{
      name: '人数',
      type: 'bar',
      data: dataList,
      itemStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 1, 1, [
          { offset: 0, color: '#059669' },
          { offset: 1, color: '#34d399' }
        ])
      }
    }]
  })
}

function initDegreeChart(degreeDataList) {
  var myChart = echarts.init(document.getElementById('container2'))
  myChart.setOption({
    title: {
      text: '学员学历统计',
      textStyle: { fontSize: 18, fontWeight: 600 },
      left: 'center'
    },
    tooltip: { trigger: 'item' },
    legend: { top: '10%', left: 'center' },
    series: [{
      name: '学历',
      type: 'pie',
      radius: ['40%', '70%'],
      avoidLabelOverlap: false,
      top: '5%',
      itemStyle: { borderRadius: 5, borderColor: '#fff', borderWidth: 2 },
      label: { show: false, position: 'center' },
      emphasis: { label: { show: true, fontSize: 20, fontWeight: 'bold' } },
      data: degreeDataList
    }]
  })
}
</script>

<template>
  <div class="page-card">
    <div class="page-title">学员信息统计</div>
    <div class="charts-row">
      <div class="chart-box" id="container1"></div>
      <div class="chart-box" id="container2"></div>
    </div>
  </div>
</template>

<style scoped>
.charts-row {
  display: flex;
  gap: 24px;
}

.chart-box {
  flex: 1;
  height: 420px;
  min-width: 0;
}

@media (max-width: 900px) {
  .charts-row { flex-direction: column; }
  .chart-box { height: 350px; }
}
</style>

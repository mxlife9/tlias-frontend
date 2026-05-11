<script setup>
import { onMounted, ref } from 'vue'
import { queryPageApi} from '@/api/log'

let tableData = ref([])

onMounted(() => {
  queryPage()
})

const pagination = ref({currentPage: 1, pageSize: 15, total: 0})

const handleSizeChange = (pageSize) => {
  pagination.value.pageSize = pageSize
  queryPage()
}

const handleCurrentChange = (page) => {
  pagination.value.currentPage = page
  queryPage()
}

const queryPage = async () => {
  const result = await queryPageApi(pagination.value.currentPage, pagination.value.pageSize)
  if(result.code) {
    tableData.value = result.data.rows
    pagination.value.total = result.data.total
  }
}
</script>

<template>
  <div class="page-card">
    <div class="page-title">日志管理</div>

    <el-table :data="tableData" border style="width: 100%" fit size="small">
      <el-table-column prop="operateEmpName" label="操作人" align="center" width="100"/>
      <el-table-column prop="operateTime" label="操作时间" align="center" width="180"/>
      <el-table-column prop="className" label="类名" align="center" min-width="200" />
      <el-table-column prop="methodName" label="方法名" align="center" width="120" />
      <el-table-column prop="costTime" label="耗时(ms)" align="center" width="110"/>
      <el-table-column prop="methodParams" label="请求参数" align="center" min-width="200">
        <template #default="scope">
          <el-popover effect="light" trigger="hover" placement="top" width="auto" popper-style="font-size:12px">
            <template #default>
              <div style="max-width: 400px; word-break: break-all;">参数: {{ scope.row.methodParams }}</div>
            </template>
            <template #reference>
              <el-tag v-if="scope.row.methodParams && scope.row.methodParams.length <= 30" size="small">{{ scope.row.methodParams }}</el-tag>
              <el-tag v-else size="small">{{ scope.row.methodParams ? scope.row.methodParams.substring(0,30) + '...' : '' }}</el-tag>
            </template>
          </el-popover>
        </template>
      </el-table-column>
      <el-table-column prop="returnValue" label="返回值" align="center" min-width="150">
        <template #default="scope">
          <span class="return-value">{{ scope.row.returnValue }}</span>
        </template>
      </el-table-column>
    </el-table>
    <br>

    <el-pagination
      v-model:current-page="pagination.currentPage"
      v-model:page-size="pagination.pageSize"
      :page-sizes="[10, 20, 50, 100]"
      layout="total, sizes, prev, pager, next, jumper"
      :total="pagination.total"
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
    />
  </div>
</template>


<style scoped>
.return-value {
  display: inline-block;
  max-width: 180px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>

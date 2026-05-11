<script setup>
import { ref, onMounted } from 'vue'
import { queryAllApi as queryDeptApi } from '@/api/dept'
import { queryAllApi as queryEmpApi } from '@/api/emp'
import { queryAllApi as queryClazzApi } from '@/api/clazz'
import { queryPageApi as queryStuApi } from '@/api/stu'

const stats = ref([
  { label: '部门总数', value: 0, icon: 'OfficeBuilding', color: '#6366f1', bg: '#eef2ff' },
  { label: '员工总数', value: 0, icon: 'User', color: '#0891b2', bg: '#ecfeff' },
  { label: '班级总数', value: 0, icon: 'School', color: '#059669', bg: '#ecfdf5' },
  { label: '学员总数', value: 0, icon: 'UserFilled', color: '#d97706', bg: '#fffbeb' }
])

onMounted(async () => {
  const [deptRes, empRes, clazzRes, stuRes] = await Promise.all([
    queryDeptApi(),
    queryEmpApi(),
    queryClazzApi(),
    queryStuApi('', '', '', 1, 1)
  ])
  if (deptRes.code) stats.value[0].value = deptRes.data.length
  if (empRes.code) stats.value[1].value = empRes.data.length
  if (clazzRes.code) stats.value[2].value = clazzRes.data.length
  if (stuRes.code) stats.value[3].value = stuRes.data.total
})

const shortcuts = [
  { name: '员工管理', path: '/emp', desc: '管理员工信息、工作经历', color: '#6366f1' },
  { name: '部门管理', path: '/dept', desc: '管理部门组织架构', color: '#0891b2' },
  { name: '班级管理', path: '/clazz', desc: '管理班级和课程', color: '#059669' },
  { name: '学员管理', path: '/stu', desc: '管理学员档案信息', color: '#d97706' },
  { name: '数据统计', path: '/report/emp', desc: '查看统计报表', color: '#7c3aed' },
  { name: '操作日志', path: '/log', desc: '查看系统操作记录', color: '#dc2626' }
]
</script>

<template>
  <div class="dashboard">
    <div class="page-title">首页概览</div>

    <!-- Stats Cards -->
    <div class="stats-grid">
      <div v-for="s in stats" :key="s.label" class="stat-card">
        <div class="stat-icon" :style="{ background: s.bg, color: s.color }">
          <el-icon :size="24"><component :is="s.icon" /></el-icon>
        </div>
        <div class="stat-info">
          <span class="stat-value">{{ s.value }}</span>
          <span class="stat-label">{{ s.label }}</span>
        </div>
      </div>
    </div>

    <!-- Quick Links -->
    <div class="section-title">快捷入口</div>
    <div class="shortcuts-grid">
      <router-link
        v-for="s in shortcuts"
        :key="s.name"
        :to="s.path"
        class="shortcut-card"
        :style="{ '--accent': s.color }"
      >
        <span class="shortcut-name">{{ s.name }}</span>
        <span class="shortcut-desc">{{ s.desc }}</span>
      </router-link>
    </div>
  </div>
</template>

<style scoped>
.dashboard {
  max-width: 1200px;
}

/* Stats */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin-bottom: 32px;
}

.stat-card {
  background: #fff;
  border-radius: 12px;
  padding: 24px;
  display: flex;
  align-items: center;
  gap: 16px;
  border: 1px solid var(--border);
  box-shadow: var(--shadow-sm);
  transition: box-shadow 0.2s, transform 0.2s;
}

.stat-card:hover {
  box-shadow: var(--shadow-md);
  transform: translateY(-2px);
}

.stat-icon {
  width: 52px;
  height: 52px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.stat-info {
  display: flex;
  flex-direction: column;
}

.stat-value {
  font-size: 30px;
  font-weight: 700;
  color: var(--text-primary);
  line-height: 1.1;
}

.stat-label {
  font-size: 13px;
  color: var(--text-secondary);
  margin-top: 4px;
}

/* Section title */
.section-title {
  font-size: 17px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 16px;
}

/* Shortcuts */
.shortcuts-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.shortcut-card {
  background: #fff;
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 20px;
  text-decoration: none;
  display: flex;
  flex-direction: column;
  gap: 6px;
  position: relative;
  overflow: hidden;
  transition: box-shadow 0.2s, border-color 0.2s;
}

.shortcut-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 3px;
  background: var(--accent);
}

.shortcut-card:hover {
  border-color: var(--accent);
  box-shadow: var(--shadow-md);
}

.shortcut-name {
  font-size: 15px;
  font-weight: 600;
  color: var(--text-primary);
  margin-top: 4px;
}

.shortcut-desc {
  font-size: 12px;
  color: var(--text-secondary);
}

@media (max-width: 900px) {
  .stats-grid { grid-template-columns: repeat(2, 1fr); }
  .shortcuts-grid { grid-template-columns: repeat(2, 1fr); }
}
</style>

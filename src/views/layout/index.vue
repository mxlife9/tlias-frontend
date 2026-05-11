<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { useRouter } from 'vue-router'

let router = useRouter()

const loginName = ref('')
onMounted(() => {
  let loginUser = JSON.parse(localStorage.getItem('loginUser'))
  if (loginUser) {
    loginName.value = loginUser.name
  }
})

const logout = () => {
  ElMessageBox.confirm('确认退出登录吗?', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    ElMessage.success('退出登录成功')
    localStorage.removeItem('loginUser')
    router.push('/login')
  })
}
</script>

<template>
  <div class="app-layout">
    <!-- Sidebar -->
    <aside class="sidebar">
      <div class="sidebar-brand">
        <div class="brand-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M12 2L2 7l10 5 10-5-10-5z"/>
            <path d="M2 17l10 5 10-5"/>
            <path d="M2 12l10 5 10-5"/>
          </svg>
        </div>
        <div class="brand-text">
          <span class="brand-title">Tlias</span>
          <span class="brand-sub">管理系统</span>
        </div>
      </div>

      <el-menu
        router
        :default-active="$route.path"
        background-color="#1e293b"
        text-color="#94a3b8"
        active-text-color="#ffffff"
      >
        <el-menu-item index="/index">
          <template #title>
            <div class="menu-item-inner">
              <el-icon><DataBoard /></el-icon>
              <span>首页概览</span>
            </div>
          </template>
        </el-menu-item>

        <el-sub-menu index="/manage">
          <template #title>
            <div class="menu-item-inner">
              <el-icon><User /></el-icon>
              <span>班级学员管理</span>
            </div>
          </template>
          <el-menu-item index="/clazz">
            <el-icon><School /></el-icon> 班级管理
          </el-menu-item>
          <el-menu-item index="/stu">
            <el-icon><UserFilled /></el-icon> 学员管理
          </el-menu-item>
        </el-sub-menu>

        <el-sub-menu index="/system">
          <template #title>
            <div class="menu-item-inner">
              <el-icon><OfficeBuilding /></el-icon>
              <span>系统信息管理</span>
            </div>
          </template>
          <el-menu-item index="/dept">
            <el-icon><List /></el-icon> 部门管理
          </el-menu-item>
          <el-menu-item index="/emp">
            <el-icon><Avatar /></el-icon> 员工管理
          </el-menu-item>
        </el-sub-menu>

        <el-sub-menu index="/report">
          <template #title>
            <div class="menu-item-inner">
              <el-icon><PieChart /></el-icon>
              <span>数据统计管理</span>
            </div>
          </template>
          <el-menu-item index="/report/emp">
            <el-icon><TrendCharts /></el-icon> 员工信息统计
          </el-menu-item>
          <el-menu-item index="/report/stu">
            <el-icon><TrendCharts /></el-icon> 学员信息统计
          </el-menu-item>
          <el-menu-item index="/log">
            <el-icon><Notebook /></el-icon> 日志信息统计
          </el-menu-item>
        </el-sub-menu>
      </el-menu>

      <div class="sidebar-footer">
        <div class="user-info">
          <el-avatar :size="32" icon="UserFilled" />
          <span class="user-name">{{ loginName }}</span>
        </div>
        <el-button text class="logout-btn" @click="logout">
          <el-icon><SwitchButton /></el-icon>
        </el-button>
      </div>
    </aside>

    <!-- Main Area -->
    <div class="main-area">
      <header class="topbar">
        <div class="topbar-breadcrumb">
          <el-breadcrumb separator="/">
            <el-breadcrumb-item :to="{ path: '/index' }">首页</el-breadcrumb-item>
            <el-breadcrumb-item v-if="$route.meta.title">{{ $route.meta.title }}</el-breadcrumb-item>
          </el-breadcrumb>
        </div>
        <div class="topbar-actions">
          <el-tag size="small" effect="plain" round>在线</el-tag>
        </div>
      </header>
      <main class="main-content">
        <router-view />
      </main>
    </div>
  </div>
</template>

<style scoped>
.app-layout {
  display: flex;
  height: 100vh;
  overflow: hidden;
}

/* Sidebar */
.sidebar {
  width: 240px;
  min-width: 240px;
  background: #1e293b;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.sidebar-brand {
  padding: 20px 20px 16px;
  display: flex;
  align-items: center;
  gap: 12px;
  border-bottom: 1px solid rgba(255,255,255,0.06);
}

.brand-icon {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  background: linear-gradient(135deg, #6366f1, #818cf8);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  flex-shrink: 0;
}

.brand-icon svg {
  width: 22px;
  height: 22px;
}

.brand-text {
  display: flex;
  flex-direction: column;
  line-height: 1.2;
}

.brand-title {
  font-size: 18px;
  font-weight: 700;
  color: #f1f5f9;
}

.brand-sub {
  font-size: 11px;
  color: #64748b;
}

/* Override Element Plus menu dark theme */
.sidebar :deep(.el-menu) {
  border-right: none;
  flex: 1;
  overflow-y: auto;
  padding: 8px 0;
}

.sidebar :deep(.el-menu-item),
.sidebar :deep(.el-sub-menu__title) {
  height: 44px;
  line-height: 44px;
  margin: 2px 12px;
  border-radius: 8px;
  font-size: 14px;
}

.sidebar :deep(.el-menu-item.is-active) {
  background: linear-gradient(135deg, #6366f1, #4f46e5) !important;
  color: #fff !important;
}

.sidebar :deep(.el-menu-item:hover),
.sidebar :deep(.el-sub-menu__title:hover) {
  background: rgba(255,255,255,0.06) !important;
}

.sidebar :deep(.el-sub-menu .el-menu) {
  padding-left: 8px;
}

.sidebar :deep(.el-sub-menu .el-menu-item) {
  height: 38px;
  line-height: 38px;
  font-size: 13px;
  padding-left: 48px !important;
}

/* Sidebar footer */
.sidebar-footer {
  padding: 12px 20px;
  border-top: 1px solid rgba(255,255,255,0.06);
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 8px;
}

.user-name {
  font-size: 13px;
  color: #94a3b8;
}

.logout-btn {
  color: #64748b;
  padding: 4px;
}

/* Main Area */
.main-area {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.topbar {
  height: 56px;
  min-height: 56px;
  background: #fff;
  border-bottom: 1px solid var(--border);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
}

.main-content {
  flex: 1;
  overflow-y: auto;
  padding: 24px;
  background: var(--bg-page);
}
</style>

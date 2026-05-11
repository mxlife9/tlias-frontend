import { createRouter, createWebHistory } from 'vue-router'
import Index from '@/views/index/index.vue'
import Clazz from '@/views/clazz/index.vue'
import Stu from '@/views/stu/index.vue'
import Dept from '@/views/dept/index.vue'
import Emp from '@/views/emp/index.vue'
import EmpReport from '@/views/report/emp/index.vue'
import StuReport from '@/views/report/stu/index.vue'
import Log from '@/views/log/index.vue'
import Login from '@/views/login/index.vue'
import Layout from '@/views/layout/index.vue'

const routes = [
  {
    path: '/',
    component: Layout,
    redirect: '/index',
    children: [
      { path: '/index', component: Index, meta: { title: '首页概览' } },
      { path: '/clazz', component: Clazz, meta: { title: '班级管理' } },
      { path: '/stu', component: Stu, meta: { title: '学员管理' } },
      { path: '/dept', component: Dept, meta: { title: '部门管理' } },
      { path: '/emp', component: Emp, meta: { title: '员工管理' } },
      { path: '/report/emp', component: EmpReport, meta: { title: '员工信息统计' } },
      { path: '/report/stu', component: StuReport, meta: { title: '学员信息统计' } },
      { path: '/log', component: Log, meta: { title: '日志管理' } }
    ]
  },
  { path: '/login', component: Login }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router

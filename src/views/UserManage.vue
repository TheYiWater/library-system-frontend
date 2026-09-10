<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import request from '../utils/request'
import { useRouter } from 'vue-router'
const router = useRouter()
const users = ref([])
const loading = ref(false)

async function loadUsers() {
  loading.value = true
  try {
    const res = await request.get('/admin/users')
    users.value = res.data
  } catch (e) {
    if (e.response?.status === 403) {
      ElMessage.error('无权访问，仅管理员可用')
      router.push('/books')
    }
  } finally { loading.value = false }
}

async function handleToggleStatus(user) {
  const newStatus = user.status === 1 ? 0 : 1
  const action = newStatus === 0 ? '封禁' : '解封'
  await ElMessageBox.confirm(`确定${action}用户「${user.username}」吗？`, '提示', { type:'warning' })
  try {
    await request.put(`/admin/users/${user.id}/status`, null, { params: { status: newStatus } })
    ElMessage.success(`${action}成功`)
    loadUsers()
  } catch (e) { console.error(e) }
}
async function handleToggleRole(user) {
  if (user.id === currentUserId.value) {
    ElMessage.warning('不能修改自己的权限')
    return
  }
  const newRole = user.role === 1 ? 0 : 1
  const action = newRole === 1 ? '提升为管理员' : '降为普通用户'
  await ElMessageBox.confirm(`确定将「${user.username}」${action}吗？`, '提示', { type:'warning' })
  try {
    await request.put(`/admin/users/${user.id}/role`, null, { params: { role: newRole } })
    ElMessage.success('操作成功')
    loadUsers()
  } catch (e) { console.error(e) }
}

onMounted(loadUsers)

const currentUserId = ref(Number(JSON.parse(atob(localStorage.getItem('token').split('.')[1])).userId))
</script>

<template>
  <div>
    <h2 style="margin-bottom:16px;">👥 用户管理</h2>
    <el-table :data="users" v-loading="loading" stripe>
      <el-table-column prop="id" label="ID" width="70" />
      <el-table-column prop="username" label="用户名" width="140" />
      <el-table-column prop="realName" label="姓名" width="120" />
      <el-table-column prop="createTime" label="注册时间" width="180" />
      <el-table-column label="角色" width="110">
        <template #default="scope">
          <el-tag :type="scope.row.role === 1 ? 'danger' : 'success'">
            {{ scope.row.role === 1 ? '管理员' : '普通用户' }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作" width="180">
        <template #default="scope">
          <!-- 超级管理员隐藏操作按钮 -->
          <template v-if="scope.row.id !== 1">
            <el-button type="warning" size="small" @click="handleToggleRole(scope.row)">切换角色</el-button>
            <el-button :type="scope.row.status === 1 ? 'danger' : 'success'" size="small" @click="handleToggleStatus(scope.row)">
              {{ scope.row.status === 1 ? '封禁' : '解封' }}
            </el-button>
          </template>
          <el-tag v-else type="danger" size="small">🔒 超级管理员</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="状态" width="110">
        <template #default="scope">
          <el-tag :type="scope.row.status === 1 ? 'success' : 'info'">
            {{ scope.row.status === 1 ? '正常' : '已封禁' }}
          </el-tag>
        </template>
      </el-table-column>

    </el-table>
  </div>
</template>
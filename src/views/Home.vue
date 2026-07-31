<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessageBox, ElMessage } from 'element-plus'

const router = useRouter()
const username = ref(localStorage.getItem('username') || '')
const activeMenu = ref('books')

onMounted(() => {
  const path = router.currentRoute.value.path
  if (path.includes('borrow')) activeMenu.value = 'borrow'
})

function handleSelect(key) {
  activeMenu.value = key
  if (key === 'books') router.push('/books')
  if (key === 'borrow') router.push('/borrow')
}

function handleLogout() {
  ElMessageBox.confirm('确定要退出登录吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  }).then(() => {
    localStorage.clear()
    ElMessage.success('已退出')
    router.push('/login')
  }).catch(() => {})
}
</script>

<template>
  <el-container style="height: 100vh;">
    <el-header style="background: #409EFF; color: white; display: flex; align-items: center; justify-content: space-between;">
      <div style="font-size: 20px; font-weight: bold;">📚 图书管理系统</div>
      <div style="display: flex; align-items: center; gap: 20px;">
        <span>欢迎，{{ username }}</span>
        <el-button type="danger" plain size="small" @click="handleLogout">退出登录</el-button>
      </div>
    </el-header>
    <el-container>
      <el-aside width="200px" style="background: #2c3e50; padding-top: 20px;">
        <el-menu
          :default-active="activeMenu"
          background-color="#2c3e50"
          text-color="#bfcbd9"
          active-text-color="#409EFF"
          @select="handleSelect"
        >
          <el-menu-item index="books">
            📖 图书列表
          </el-menu-item>
          <el-menu-item index="borrow">
            📋 我的借阅
          </el-menu-item>
        </el-menu>
      </el-aside>
      <el-main style="background: #f5f7fa;">
        <RouterView />
      </el-main>
    </el-container>
  </el-container>
</template>
<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import request from '../utils/request'

const router = useRouter()
const form = ref({ username: '', password: '' })
const loading = ref(false)

async function handleLogin() {
  if (!form.value.username || !form.value.password) {
    ElMessage.warning('请输入用户名和密码')
    return
  }
  loading.value = true
  try {
    // request 拦截器已经 return response.data,所以 res 就是 {code,message,data:{...}}
    const res = await request.post('/users/login', form.value)
    // res.data 是后端传的 Map:{token,userId,username,role}
    localStorage.setItem('token', res.data.token)
    localStorage.setItem('userId', res.data.userId)
    localStorage.setItem('username', res.data.username)
    localStorage.setItem('role', res.data.role)
    ElMessage.success('登录成功')
    router.push('/')
  } catch (e) {
    console.error('登录失败:', e)
    // catch 里已经由 request 拦截器用 ElMessage 显示错误了,这里不用重复提示
  } finally {
    loading.value = false
  }
}

function goRegister() {
  ElMessage.info('注册功能请先用 Postman 调用 /api/users/register 接口')
}
</script>

<template>
  <div style="display:flex; align-items:center; justify-content:center; height:100vh; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
    <el-card style="width: 400px; padding: 20px; border-radius: 12px;">
      <h2 style="text-align:center; margin-bottom: 30px;">📚 图书管理系统</h2>
      <el-form :model="form" label-width="80px">
        <el-form-item label="用户名">
          <el-input v-model="form.username" placeholder="请输入用户名" />
        </el-form-item>
        <el-form-item label="密码">
          <el-input v-model="form.password" type="password" placeholder="请输入密码" />
        </el-form-item>
        <el-button type="primary" :loading="loading" style="width: 100%;" @click="handleLogin">
          登录
        </el-button>
        <div style="text-align:center; margin-top: 15px;">
          <span style="color:#909399; font-size: 14px;">没有账号？</span>
          <el-button link type="primary" @click="goRegister">立即注册(先用 Postman 注册)</el-button>
        </div>
      </el-form>
    </el-card>
  </div>
</template>
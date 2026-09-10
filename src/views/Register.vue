<script setup>
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import { useRouter } from 'vue-router'
import request from '../utils/request'

const router = useRouter()
const form = ref({ username: '', password: '', confirmPassword: '', realName: '' })
const loading = ref(false)
const formRef = ref()

const rules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 3, max: 20, message: '用户名长度 3-20 位', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, message: '密码至少 6 位', trigger: 'blur' }
  ],
  confirmPassword: [
    { required: true, message: '请再次输入密码', trigger: 'blur' },
    {
      validator: (rule, value, callback) => {
        if (value !== form.value.password) callback(new Error('两次密码不一致'))
        else callback()
      },
      trigger: 'blur'
    }
  ]
}

async function handleSubmit() {
  await formRef.value.validate(async (valid) => {
    if (!valid) return
    loading.value = true
    try {
      await request.post('/users/register', {
        username: form.value.username,
        password: form.value.password,
        nickname: form.value.realName || form.value.username
      })
      ElMessage.success('注册成功，请登录')
      setTimeout(() => router.push('/login'), 1500)
    } catch (e) { console.error(e) }
    finally { loading.value = false }
  })
}
</script>

<template>
  <div style="display:flex; justify-content:center; align-items:center; min-height:100vh; background: linear-gradient(135deg, #667eea, #764ba2);">
    <el-card style="width: 420px; border-radius: 12px;">
      <div style="text-align:center; margin-bottom: 24px;">
        <h2 style="margin: 0 0 8px;">📚 图书管理系统</h2>
        <p style="color: #909399; margin: 0;">用户注册</p>
      </div>
      <el-form ref="formRef" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="用户名" prop="username">
          <el-input v-model="form.username" placeholder="3-20 位" />
        </el-form-item>
        <el-form-item label="姓名" prop="realName">
          <el-input v-model="form.realName" placeholder="选填，默认同用户名" />
        </el-form-item>
        <el-form-item label="密码" prop="password">
          <el-input v-model="form.password" type="password" show-password placeholder="至少 6 位" />
        </el-form-item>
        <el-form-item label="确认密码" prop="confirmPassword">
          <el-input v-model="form.confirmPassword" type="password" show-password placeholder="再次输入密码" />
        </el-form-item>
        <el-form-item style="margin-bottom:0;">
          <el-button type="primary" :loading="loading" @click="handleSubmit" style="width:100%;">立即注册</el-button>
        </el-form-item>
      </el-form>
      <div style="text-align:center; margin-top:16px;">
        <span style="color:#909399;">已有账号？</span>
        <el-link type="primary" @click="router.push('/login')">返回登录</el-link>
      </div>
    </el-card>
  </div>
</template>
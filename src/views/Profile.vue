<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { useRouter } from 'vue-router'
import request from '../utils/request'

const router = useRouter()
const user = ref({})
const stats = ref({ total: 0, borrowing: 0, returned: 0 })
const pwdVisible = ref(false)
const form = ref({ oldPassword: '', newPassword: '', confirmPassword: '' })
const loading = ref(false)
const formRef = ref()

const rules = {
  oldPassword: [{ required: true, message: '请输入原密码', trigger: 'blur' }],
  newPassword: [
    { required: true, message: '请输入新密码', trigger: 'blur' },
    { min: 6, message: '密码长度不能少于6位', trigger: 'blur' }
  ],
  confirmPassword: [
    { required: true, message: '请再次输入新密码', trigger: 'blur' },
    {
      validator: (rule, value, callback) => {
        if (value !== form.value.newPassword) callback(new Error('两次输入的密码不一致'))
        else callback()
      },
      trigger: 'blur'
    }
  ]
}

async function loadProfile() {
  try {
    const res = await request.get('/users/profile')
    user.value = res.data
  } catch (e) { console.error(e) }
}

async function loadStats() {
  try {
    const res = await request.get('/borrow/stats')
    stats.value = res.data
  } catch (e) { console.error(e) }
}

async function handleSubmit() {
  await formRef.value.validate(async (valid) => {
    if (!valid) return
    loading.value = true
    try {
      await request.put('/users/password', {
        oldPassword: form.value.oldPassword,
        newPassword: form.value.newPassword
      })
      ElMessage.success('密码修改成功，请重新登录')
      pwdVisible.value = false
      localStorage.clear()
      setTimeout(() => router.push('/login'), 1500)
    } catch (e) { console.error(e) }
    finally { loading.value = false }
  })
}

onMounted(() => {
  loadProfile()
  loadStats()
})
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 20px;">
    <!-- 个人信息卡片 -->
    <el-card shadow="hover">
      <div style="display: flex; align-items: center; gap: 24px;">
        <el-avatar :size="88" style="background: linear-gradient(135deg, #409eff, #36cfc9); font-size: 36px; font-weight: bold; box-shadow: 0 4px 12px rgba(64,158,255,0.3);">
          {{ user.username ? user.username.charAt(0).toUpperCase() : 'U' }}
        </el-avatar>
        <div style="flex: 1;">
          <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 10px;">
            <span style="font-size: 24px; font-weight: 600; color: #303133;">{{ user.username }}</span>
            <el-tag type="success" effect="light" round>{{ Number(user.role) === 1 ? '管理员' : '普通用户' }}</el-tag>
          </div>
          <div style="display: flex; gap: 24px; color: #909399; font-size: 13px;">
            <span>📅 注册时间：{{ user.createTime }}</span>
            <span>🆔 用户ID：{{ user.id }}</span>
          </div>
        </div>
        <el-button type="primary" plain @click="pwdVisible=true">🔑 修改密码</el-button>
      </div>
    </el-card>

    <!-- 借阅统计卡片 -->
    <el-card shadow="hover">
      <template #header>
        <span style="font-weight: 600;">📊 借阅统计</span>
      </template>
      <el-row :gutter="20">
        <el-col :span="8">
          <div style="text-align: center; padding: 28px 16px; background: linear-gradient(135deg, #e6f7ff, #bae7ff); border-radius: 12px;">
            <div style="font-size: 40px; font-weight: bold; color: #1890ff;">{{ stats.total }}</div>
            <div style="color: #595959; margin-top: 8px; font-size: 14px;">📚 累计借阅</div>
          </div>
        </el-col>
        <el-col :span="8">
          <div style="text-align: center; padding: 28px 16px; background: linear-gradient(135deg, #fff7e6, #ffe7ba); border-radius: 12px;">
            <div style="font-size: 40px; font-weight: bold; color: #fa8c16;">{{ stats.borrowing }}</div>
            <div style="color: #595959; margin-top: 8px; font-size: 14px;">📖 当前在借</div>
          </div>
        </el-col>
        <el-col :span="8">
          <div style="text-align: center; padding: 28px 16px; background: linear-gradient(135deg, #f6ffed, #d9f7be); border-radius: 12px;">
            <div style="font-size: 40px; font-weight: bold; color: #52c41a;">{{ stats.returned }}</div>
            <div style="color: #595959; margin-top: 8px; font-size: 14px;">✅ 已归还</div>
          </div>
        </el-col>
      </el-row>
    </el-card>

    <!-- 修改密码弹窗 -->
    <el-dialog v-model="pwdVisible" title="修改密码" width="480px">
      <el-form ref="formRef" :model="form" :rules="rules" label-width="100px">
        <el-form-item label="原密码" prop="oldPassword">
          <el-input v-model="form.oldPassword" type="password" show-password placeholder="请输入原密码" />
        </el-form-item>
        <el-form-item label="新密码" prop="newPassword">
          <el-input v-model="form.newPassword" type="password" show-password placeholder="至少6位" />
        </el-form-item>
        <el-form-item label="确认新密码" prop="confirmPassword">
          <el-input v-model="form.confirmPassword" type="password" show-password placeholder="请再次输入新密码" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="pwdVisible=false">取消</el-button>
        <el-button type="primary" :loading="loading" @click="handleSubmit">确认修改</el-button>
      </template>
    </el-dialog>
  </div>
</template>
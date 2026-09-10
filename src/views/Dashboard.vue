<script setup>
import { ref, onMounted } from 'vue'
import request from '../utils/request'
const stats = ref({})
async function loadStats() {
  try {
    const res = await request.get('/admin/stats')
    stats.value = res.data
  } catch (e) { console.error(e) }
}
onMounted(loadStats)
</script>

<template>
  <div>
    <h2 style="margin-bottom: 20px;">📊 管理仪表盘</h2>
    <el-row :gutter="20">
      <el-col :span="6">
        <el-card shadow="hover" style="text-align:center;">
          <div style="font-size:36px; font-weight:bold; color:#409eff;">{{ stats.bookTotal || 0 }}</div>
          <div style="color:#909399; margin-top:6px;">📚 图书总数</div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="hover" style="text-align:center;">
          <div style="font-size:36px; font-weight:bold; color:#67c23a;">{{ stats.userTotal || 0 }}</div>
          <div style="color:#909399; margin-top:6px;">👥 注册用户</div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="hover" style="text-align:center;">
          <div style="font-size:36px; font-weight:bold; color:#e6a23c;">{{ stats.borrowTotal || 0 }}</div>
          <div style="color:#909399; margin-top:6px;">📖 累计借阅</div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="hover" style="text-align:center;">
          <div style="font-size:36px; font-weight:bold; color:#f56c6c;">{{ stats.overdue || 0 }}</div>
          <div style="color:#909399; margin-top:6px;">⚠️ 超期未还</div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>
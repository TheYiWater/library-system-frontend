<script setup>
import { ref, onMounted } from 'vue'
import request from '../utils/request'
const records = ref([])
const loading = ref(false)
const filterStatus = ref('')
async function loadRecords() {
  loading.value = true
  try {
    const res = await request.get('/admin/records')
    let list = res.data || []
    if (filterStatus.value !== '') {
      list = list.filter(r => String(r.status) === filterStatus.value)
    }
    records.value = list
  } catch (e) { console.error(e) }
  finally { loading.value = false }
}
onMounted(loadRecords)
</script>

<template>
  <el-card>
    <template #header>
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <span style="font-weight:600;">📋 全部借阅记录</span>
        <div style="display:flex; gap:8px;">
          <el-select v-model="filterStatus" placeholder="全部状态" clearable size="small" style="width:120px;">
            <el-option label="借阅中" :value="0" />
            <el-option label="已归还" :value="1" />
          </el-select>
          <el-button type="primary" size="small" @click="loadRecords">刷新</el-button>
        </div>
      </div>
    </template>
    <el-table :data="records" v-loading="loading" stripe>
      <el-table-column prop="id" label="记录ID" width="80" />
      <el-table-column prop="username" label="用户" width="120" />
      <el-table-column prop="title" label="书名" />
      <el-table-column prop="borrow_time" label="借阅时间" width="170" />
      <el-table-column prop="due_time" label="应还时间" width="170" />
      <el-table-column prop="return_time" label="归还时间" width="170">
        <template #default="s">
          <span>{{ s.row.return_time || '-' }}</span>
        </template>
      </el-table-column>
      <el-table-column label="状态" width="90">
        <template #default="s">
          <el-tag v-if="s.row.status === 0" type="warning">借阅中</el-tag>
          <el-tag v-else type="success">已归还</el-tag>
        </template>
      </el-table-column>
    </el-table>
    <div style="margin-top:12px; color:#909399; font-size:13px;">共 {{ records.length }} 条记录</div>
  </el-card>
</template>
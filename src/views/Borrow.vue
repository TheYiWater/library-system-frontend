<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import request from '../utils/request'
const records = ref([])
const loading = ref(false)
async function loadRecords() {
  loading.value = true
  try {
    const res = await request.get('/borrow/my')
    records.value = res.data || []
    console.log('借阅记录:', records.value)
  } catch (e) { console.error(e) }
  finally { loading.value = false }
}
async function handleReturn(record) {
  if (record.status === 1) { ElMessage.info('已归还'); return }
  try {
    await request.post(`/borrow/return/${record.id}`)
    ElMessage.success('归还成功！')
    loadRecords()
  } catch (e) { console.error(e) }
}
function formatStatus(s) { return s === 0 ? '借阅中' : '已归还' }
onMounted(loadRecords)
</script>

<template>
  <el-card>
    <template #header>
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <span>我的借阅记录 ({{ records.length }} 条)</span>
        <el-button type="primary" size="small" @click="loadRecords">刷新</el-button>
      </div>
    </template>
    <el-table :data="records" v-loading="loading" stripe>
      <el-table-column prop="id" label="记录ID" width="80" />
      <el-table-column prop="bookId" label="图书ID" width="80" />
      <el-table-column prop="bookTitle" label="书名" min-width="150" show-overflow-tooltip />
      <el-table-column prop="borrowTime" label="借阅时间" width="180" />
      <el-table-column prop="dueTime" label="应还时间" width="180" />
      <el-table-column label="归还时间" width="180">
        <template #default="s">{{ s.row.returnTime || '-' }}</template>
      </el-table-column>
      <el-table-column label="状态" width="90">
        <template #default="s">
          <el-tag :type="s.row.status===0 ? 'warning' : 'success'">{{ formatStatus(s.row.status) }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作" width="100">
        <template #default="s">
          <el-button type="success" size="small" @click="handleReturn(s.row)" :disabled="s.row.status===1">归还</el-button>
        </template>
      </el-table-column>
    </el-table>
  </el-card>
</template>
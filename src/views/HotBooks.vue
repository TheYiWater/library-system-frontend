<script setup>
import { ref, onMounted } from 'vue'
import request from '../utils/request'
const hotBooks = ref([])
const loading = ref(false)
async function loadHotBooks() {
  loading.value = true
  try {
    const res = await request.get('/books/hot')
    hotBooks.value = res.data || []
  } catch (e) { console.error(e) }
  finally { loading.value = false }
}
onMounted(loadHotBooks)
</script>

<template>
  <el-card>
    <template #header>
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <span>🔥 热门借阅图书 Top10</span>
        <el-button type="primary" size="small" @click="loadHotBooks">刷新</el-button>
      </div>
    </template>
    <el-table :data="hotBooks" v-loading="loading" stripe>
      <el-table-column type="index" label="排名" width="80" />
      <el-table-column prop="title" label="书名" />
      <el-table-column prop="author" label="作者" width="120" />
      <el-table-column prop="publisher" label="出版社" width="150" />
      <el-table-column prop="stock" label="库存" width="80" />
      <el-table-column prop="borrowCount" label="借阅次数" width="100">
        <template #default="s">
          <el-tag type="danger">{{ s.row.borrowCount }}</el-tag>
        </template>
      </el-table-column>
    </el-table>
    <el-alert title="数据每天凌晨 2 点自动更新,基于历史借阅记录统计" type="info" :closable="false" style="margin-top:15px;" />
  </el-card>
</template>
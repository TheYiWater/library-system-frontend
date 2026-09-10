<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import request from '../utils/request'
const books = ref([])
const total = ref(0)
const page = ref(1)
const size = ref(10)
const searchTitle = ref('')
const searchAuthor = ref('')
const loading = ref(false)
const detailVisible = ref(false)
const currentBook = ref({})
async function loadBooks() {
  loading.value = true
  try {
    const params = { page: page.value, size: size.value }
    if (searchTitle.value) params.title = searchTitle.value
    if (searchAuthor.value) params.author = searchAuthor.value
    const res = await request.get('/books', { params })
    books.value = res.data.list
    total.value = res.data.total
  } catch (e) { console.error(e) }
  finally { loading.value = false }
}
async function handleBorrow(book) {
  if (book.stock <= 0) { ElMessage.warning('库存不足'); return }
  try {
    await request.post(`/borrow/${book.id}`)
    ElMessage.success('借阅成功！')
    loadBooks()
  } catch (e) { console.error(e) }
}
function handleSearch() { page.value = 1; loadBooks() }
function handlePageChange(p) { page.value = p; loadBooks() }
function handleDetail(book) { currentBook.value = book; detailVisible.value = true }
onMounted(loadBooks)
</script>

<template>
  <div>
    <el-card style="margin-bottom: 20px;">
      <el-form inline>
        <el-form-item label="书名">
          <el-input v-model="searchTitle" placeholder="请输入书名" clearable />
        </el-form-item>
        <el-form-item label="作者">
          <el-input v-model="searchAuthor" placeholder="请输入作者" clearable />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">搜索</el-button>
          <el-button @click="searchTitle=''; searchAuthor=''; loadBooks()">重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>
    <el-card>
      <el-table :data="books" v-loading="loading" stripe>
        <el-table-column prop="id" label="ID" width="70" />
        <el-table-column prop="title" label="书名" />
        <el-table-column prop="author" label="作者" width="120" />
        <el-table-column prop="publisher" label="出版社" width="150" />
        <el-table-column prop="stock" label="库存" width="80" />
        <el-table-column prop="total" label="总量" width="80" />
        <el-table-column label="操作" width="180">
          <template #default="scope">
            <el-button type="info" size="small" @click="handleDetail(scope.row)">详情</el-button>
            <el-button type="primary" size="small" @click="handleBorrow(scope.row)" :disabled="scope.row.stock<=0">借阅</el-button>
          </template>
        </el-table-column>
      </el-table>
      <el-pagination
        style="margin-top:20px; display:flex; justify-content:flex-end;"
        v-model:current-page="page"
        v-model:page-size="size"
        :total="total"
        :page-sizes="[10, 20, 50]"
        layout="total, sizes, prev, pager, next"
        @size-change="loadBooks"
        @current-change="handlePageChange" />
    </el-card>
    <el-dialog v-model="detailVisible" title="图书详情" width="480px">
      <el-descriptions :column="1" border>
        <el-descriptions-item label="编号">{{ currentBook.id }}</el-descriptions-item>
        <el-descriptions-item label="书名">{{ currentBook.title }}</el-descriptions-item>
        <el-descriptions-item label="作者">{{ currentBook.author }}</el-descriptions-item>
        <el-descriptions-item label="ISBN">{{ currentBook.isbn }}</el-descriptions-item>
        <el-descriptions-item label="分类ID">{{ currentBook.categoryId }}</el-descriptions-item>
        <el-descriptions-item label="出版社">{{ currentBook.publisher }}</el-descriptions-item>
        <el-descriptions-item label="库存/总量">{{ currentBook.stock }} / {{ currentBook.total }}</el-descriptions-item>
        <el-descriptions-item label="创建时间">{{ currentBook.createTime }}</el-descriptions-item>
        <el-descriptions-item label="更新时间">{{ currentBook.updateTime }}</el-descriptions-item>
      </el-descriptions>
      <template #footer>
        <el-button @click="detailVisible=false">关 闭</el-button>
        <el-button type="primary" @click="handleBorrow(currentBook); detailVisible=false" :disabled="currentBook.stock<=0">借阅</el-button>
      </template>
    </el-dialog>
  </div>
</template>
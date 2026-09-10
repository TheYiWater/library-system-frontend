<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import request from '../utils/request'
const books = ref([])
const loading = ref(false)
const addVisible = ref(false)
const editVisible = ref(false)
const currentBook = ref({})
const form = ref({ title:'', author:'', isbn:'', categoryId:1, publisher:'', stock:0, total:0 })

async function loadBooks() {
  loading.value = true
  try {
    const res = await request.get('/books', { params: { page:1, size:100 } })
    books.value = res.data.list
  } catch (e) { console.error(e) }
  finally { loading.value = false }
}

async function handleDelete(book) {
  await ElMessageBox.confirm(`确定删除「${book.title}」吗？`, '提示', { type:'warning' })
  try {
    await request.delete(`/books/${book.id}`)
    ElMessage.success('删除成功')
    loadBooks()
  } catch (e) { console.error(e) }
}

function handleEdit(book) {
  currentBook.value = { ...book }
  editVisible.value = true
}

async function handleEditSubmit() {
  try {
    await request.put(`/books/${currentBook.value.id}`, currentBook.value)
    ElMessage.success('修改成功')
    editVisible.value = false
    loadBooks()
  } catch (e) { console.error(e) }
}

function handleAdd() {
  form.value = { title:'', author:'', isbn:'', categoryId:1, publisher:'', stock:0, total:0 }
  addVisible.value = true
}

async function handleAddSubmit() {
  try {
    await request.post('/books', form.value)
    ElMessage.success('新增成功')
    addVisible.value = false
    loadBooks()
  } catch (e) { console.error(e) }
}

onMounted(loadBooks)
</script>

<template>
  <div>
    <div style="display:flex; justify-content:space-between; margin-bottom:16px;">
      <h2>📖 图书管理</h2>
      <el-button type="primary" @click="handleAdd">+ 新增图书</el-button>
    </div>
    <el-table :data="books" v-loading="loading" stripe>
      <el-table-column prop="id" label="ID" width="70" />
      <el-table-column prop="title" label="书名" />
      <el-table-column prop="author" label="作者" width="120" />
      <el-table-column prop="publisher" label="出版社" width="150" />
      <el-table-column prop="stock" label="库存" width="80" />
      <el-table-column prop="total" label="总量" width="80" />
      <el-table-column label="操作" width="180">
        <template #default="scope">
          <el-button type="primary" size="small" @click="handleEdit(scope.row)">编辑</el-button>
          <el-button type="danger" size="small" @click="handleDelete(scope.row)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 编辑弹窗 -->
    <el-dialog v-model="editVisible" title="编辑图书" width="480px">
      <el-form :model="currentBook" label-width="80px">
        <el-form-item label="书名"><el-input v-model="currentBook.title" /></el-form-item>
        <el-form-item label="作者"><el-input v-model="currentBook.author" /></el-form-item>
        <el-form-item label="ISBN"><el-input v-model="currentBook.isbn" /></el-form-item>
        <el-form-item label="出版社"><el-input v-model="currentBook.publisher" /></el-form-item>
        <el-form-item label="库存"><el-input-number v-model="currentBook.stock" :min="0" /></el-form-item>
        <el-form-item label="总量"><el-input-number v-model="currentBook.total" :min="0" /></el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="editVisible=false">取消</el-button>
        <el-button type="primary" @click="handleEditSubmit">确认</el-button>
      </template>
    </el-dialog>

    <!-- 新增弹窗 -->
    <el-dialog v-model="addVisible" title="新增图书" width="480px">
      <el-form :model="form" label-width="80px">
        <el-form-item label="书名"><el-input v-model="form.title" /></el-form-item>
        <el-form-item label="作者"><el-input v-model="form.author" /></el-form-item>
        <el-form-item label="ISBN"><el-input v-model="form.isbn" /></el-form-item>
        <el-form-item label="出版社"><el-input v-model="form.publisher" /></el-form-item>
        <el-form-item label="库存"><el-input-number v-model="form.stock" :min="0" /></el-form-item>
        <el-form-item label="总量"><el-input-number v-model="form.total" :min="0" /></el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="addVisible=false">取消</el-button>
        <el-button type="primary" @click="handleAddSubmit">确认</el-button>
      </template>
    </el-dialog>
  </div>
</template>
import { createRouter, createWebHistory } from 'vue-router'
import Login from '../views/Login.vue'
import Home from '../views/Home.vue'
import BookList from '../views/BookList.vue'
import Borrow from '../views/Borrow.vue'
import Profile from '../views/Profile.vue'
import HotBooks from '../views/HotBooks.vue'
import BorrowManage from '../views/BorrowManage.vue'
const routes = [
  { path: '/login', component: Login, meta: { requiresAuth: false } },
  {
    path: '/',
    component: Home,
    meta: { requiresAuth: true },
    children: [
      { path: '', redirect: '/books' },
                  { path: 'books', component: BookList },
                  { path: 'borrow', component: Borrow },
                  { path: 'profile', component: Profile },
                  { path: 'hot', component: HotBooks },
                  // 管理员页面
                  { path: 'admin/dashboard', component: () => import('../views/Dashboard.vue') },
                  { path: 'admin/books', component: () => import('../views/BookManage.vue') },
                  { path: 'admin/users', component: () => import('../views/UserManage.vue') },
                  { path: 'admin/borrow', component: BorrowManage },

    ],
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token')
  if (to.meta.requiresAuth && !token) {
    next('/login')
  } else {
    next()
  }
})

export default router
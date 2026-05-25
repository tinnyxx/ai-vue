import { createRouter, createWebHistory } from 'vue-router'
import BackendLayout from '@/components/BackendLayout.vue'
import AuthLayout from '@/components/AuthLayout.vue'

//路由的配置
const backendRoutes = [
    {
        path: '/back',
        redirect: '/back/dashboard',
        component: BackendLayout,
        children: [
            {
                path: 'dashboard',
                component: () => import('@/views/Dashboard.vue'),
                name: 'dashboard',
                meta: {
                    title: '数据分析',
                    icon: 'PieChart'
                }
            },
            {
                path: 'knowledge',
                component: () => import('@/views/Knowledge.vue'),
                name: 'knowledge',
                meta: {
                    title: '知识文章',
                    icon: 'ChatLineSquare'
                }
            },
            {
                path: 'consultations',
                component: () => import('@/views/Consultations.vue'),
                name: 'consultations',
                meta: {
                    title: '咨询记录',
                    icon: 'Message'
                }
            },
            {
                path: 'emotional',
                component: () => import('@/views/Emotional.vue'),
                name: 'emotional',
                meta: {
                    title: '情绪日志',
                    icon: 'User'
                }
            }

        ]
    },
    {
        path: '/auth',
        component: AuthLayout,
        children: [
            {
                path: 'login',
                component: () => import('@/views/Login.vue'),
                meta: {
                    title: '登录',
                }
            },
            {
                path: 'register',
                component: () => import('@/views/Register.vue'),
                meta: {
                    title: '注册',
                }
            }
            
        ]
    }
]

//创建路由实例
const router = createRouter({
    history: createWebHistory(),//使用什么模式
    routes: backendRoutes//配置路由
})

// 路由前置守卫
router.beforeEach((to, from, next) => {
    const token = localStorage.getItem('token')
    // 当前用户是否登录
    if (token) {
        const userInfo = JSON.parse(localStorage.getItem('userInfo'))
        // 如果是后台用户
        if (userInfo.userType === 2) {
            if (to.path.startsWith('/back')) {
                next()
            } else {
                next('/back/dashboard')
            }
            
        } else if (userInfo.userType === 1) {
            
        }
    } else {
        if (to.path.startsWith('/back')) {
            // 如果是访问后台页面，那么跳转到登录页
            next('/auth/login')
        } else {
            next()
        }
    }
})

//导出路由实例
export default router
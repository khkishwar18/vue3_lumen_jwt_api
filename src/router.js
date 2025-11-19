// import Vue from 'vue'
// import Router from 'vue-router'
import {createRouter,createWebHistory} from 'vue-router'
import Home from './components/Home.vue'
import Login from './components/Login.vue'
import Register from './components/Register.vue'
import NotFound from './components/NotFound.vue'
import ChangePwd from './components/ChangePwd.vue'
import Forgot from './components/ForgotPwd.vue'
import AddResorts from './components/AddResort.vue'
import ResortsInfo from './components/ResortsInfo.vue'
import UpdateResort from './components/UpdateResort.vue'
import Test from './components/Test.vue'
import ResortsQuery from './components/ResortsQuery.vue'


const routes= [
    {
        name:'Home',
        path:'/',
        component: Home
    },
     {
        name:'Login',
        path:'/login',
        component: Login
    },
    {
        name:'Register',
        path:'/register',
        component: Register
    },
    {
        name:'ChangePwd',
        path:'/change_pwd',
        component: ChangePwd
    },
    {
        name:'Forgot',
        path:'/forgot',
        component: Forgot
    },
    {
        name:'AddResorts',
        path:'/add_resorts',
        component: AddResorts
    },
    {
        name:'ResortsInfo',
        path:'/resorts_info',
        component: ResortsInfo
    },
    {
        name:'ResortsQuery',
        path:'/resorts_query',
        component: ResortsQuery
    },
     {
        name:'UpdateResort',
        path:'/update_resort/:id',
        component: UpdateResort
    },
     {
        name:'Test',
        path:'/test',
        component: Test
    },
    {
        name:'',
        //path:'/:catchAll(.*)',
        path:'/:pathMatch(.*)*',
        component: NotFound
    }
];

const router = createRouter(
    {
        history: createWebHistory(),
        routes,
    }
)
export default router
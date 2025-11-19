<template>
    <div class="image">
        <img class="logo" src="../assets/TourismSangai.png"/>
    </div>
<form @submit.prevent="handleLogin">
    <error v-if="error" :error="error"/>
<h3>Login</h3>
<div class="form-group">
    <label>Email</label>
    <input type="text" class="form-control" v-model="email" placeholder="Enter Email" required>
</div>
<div class="form-group">
    <label>Password</label>
    <input type="password" class="form-control" v-model="password" placeholder="Enter Password" required>
</div>
<button class="btn btn-primary">Login</button>
<p class="forgot-password text-right"> 
    <router-link to="forgot">Forgot password?</router-link>
</p>
</form>
</template>
<script>
import axios from 'axios';
import Error from './Error.vue'

export default {
    name: 'LoginView',
    components:{
        Error
    },
    data(){
        return{
            email:'',
            password:'',
           error:''
        }
    },
methods:{
   async handleLogin(){
    try{
         const result = await axios.post('login',{
                email: this.email,
                password: this.password,
            });
           
            localStorage.setItem('access_token',result.data.access_token);
               this.$store.dispatch('user', result.data.user);
                this.$router.push('/').then(() => {
                this.$router.go(0);
                });
                
                console.log("Logged in clicked!",result);

    } catch(e){

        this.error = 'Uffs!Invalid Credentials!'
    }
               
                
         }
}
    
}
</script>

<style>
.image{
   text-align: center;
}

</style>
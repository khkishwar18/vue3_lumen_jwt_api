<template>
<form @submit.prevent="handleSubmit">
<h3>Forgot Password!</h3>

<div class="form-group">
    <label>Email</label>
    <input type="email" class="form-control" v-model="current_password" placeholder="Enter Email">
</div>
<button class="btn- btn-primary btn-block">Submit</button>
</form>
</template>

     
<script>
//import axios from 'axios'
export default {
    name: 'ForgotPwd',
    methods:{
        handleSubmit(){}
    }  
    
}
</script>
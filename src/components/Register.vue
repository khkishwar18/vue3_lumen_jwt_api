<template>
    <div class="image">
        <img class="logo" src="../assets/Sangai3.png"/>
    </div>
<form @submit.prevent="handleSubmit">
    <div v-if="message" class="alert alert-success" role="alert">
        {{ message }}
    </div>
  <error v-if="error" :error="error"/> 
<h3>Sign up</h3>
<div class="form-group">
    <label>Name</label>
    <input type="text" class="form-control" v-model="name" placeholder="Enter Name" required >
</div>

<div class="form-group">
    <label>Email</label>
    <input type="text" class="form-control" v-model="email" placeholder="Enter Email" required>
</div>

<div class="form-group">
    <label>Password</label>
    <input type="password" class="form-control" v-model="password" placeholder="Enter Password!" @keyup="validatePwd" required>
     <div v-if="passwordError" class="error">{{ passwordError }}</div>
</div>
<div class="form-group">
    <label>Confirm Password</label>
    <input type="password" class="form-control" v-model="password_confirmation" placeholder="Confirm Password" @keyup="validatePwdConfrm" required>
     <div v-if="pwdConfirm_error" style="color: red">{{ pwdConfirm_error }}</div>
</div>
  <div class="col-12">
    <button class="btn btn-primary" type="submit">Sign up</button>
  </div>

</form>
</template>
 
<script>
import axios from 'axios'
import Error from './Error.vue'

// import { Input, initMDB } from "mdb-ui-kit";
// initMDB({ Input });

export default {
    name: 'RegisterUser',
     components:{
        Error
    },

    data(){
        return  {
            name:'',
            email:'',
            password:'',
            password_confirmation: '',
            error:'',
            message:'',
            passwordError: '',
            pwdConfirm_error:''
        }
    },
    methods:{
         validatePwd(){
            //console.log("Signup button Hit")
            this.passwordError= this.password.length >5 ?      
          '' : 'Hint:Password must be atleast 6 Characters long!'
        },
        validatePwdConfrm(){
            this. pwdConfirm_error = this.password_confirmation == this.password ? '' : 'Confirm Password do not match!'
        },

        
        async handleSubmit(){
                   
           try{
            
            if(!(this.passwordError || this. pwdConfirm_error)){
                const result= await axios.post("register",{
                name: this.name,
                email: this.email,
                password: this.password,
                password_confirmation: this.password_confirmation
            });
              if(result.data.status == 'error'){
              this.error = result.data.message;
              this.message =''
            }
              
            if(result.data.status == 'Success'){
              this.message = 'Data submitted successfully';
              this.error = ''
               this.name = ''
                this.email = ''
                this.password =''
                this.password_confirmation = ''

            }
                   
            console.warn('Submitted',result)

            } else{
            this.error = 'Please correct the Fields!';
            this.message=''
        }
                                     
           }catch(e){
             this.error= 'Uffs!!Something went Wrong!';
             //this.error = this.status.message
             this.message = '';
             
           }     
            
        }
    }
}
</script>

<style>
.error{
    color: rgb(204, 33, 33);
    margin-top: 10px;
    font-size: 0.8em;
    font-weight: bold;
}
</style>
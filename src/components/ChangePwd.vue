<template>
    <div>
    <h5 style="color: green" v-if="user">Hi! [{{ user.name }}]</h5>
    <h5 style="color: red" v-if="!user">Sorry! You are not Logged in!</h5>
    </div>
<form @submit.prevent="handleSubmit">
    
    <div v-if="message" class="alert alert-success" role="alert">
        {{ message }}
    </div>
  <error v-if="error" :error="error"/> 

<h4>Change Password!</h4>

<div class="form-group">
    <label>Current Password</label>
    <input type="password" class="form-control" v-model="current_password" placeholder="Enter Current Password" required>
</div>
<div class="form-group">
    <label>New Password</label>
    <input type="password" class="form-control" v-model="new_password" placeholder="Enter New Password" required>
</div>
<div class="form-group">
    <label>Confirm New Password</label>
    <input type="password" class="form-control" v-model="confirm_new_password" placeholder="Confirm New Password" required>
</div>

<button class="btn btn-primary">Submit</button>
</form>
</template>

     
<script>
import axios from 'axios'
import Error from './Error.vue'
import {mapGetters} from 'vuex'

export default {
    name: 'ChangePwd',
     components:{
        Error
    },
       
    computed: {
    ...mapGetters(['user'])
  },

    data(){
        return  {
            current_password:'',
            new_password:'',
            confirm_new_password: ''
        }
    },
    methods:{
        async handleSubmit(){
           
            let result = await axios.post("reset",{
                current_password: this.current_password,
                new_password: this.new_password,
                confirm_new_password: this.confirm_new_password
            });
            console.warn('Submitted',result)
            if(result.status==200){
                alert("Reset Successful!")
                //localStorage.setItem("user-info",JSON.stringify(result.data))
                //this.$router.push({name:'Login'})
                this.$router.push('/');
                //e.preventDefault();
            }    
            
        }
    }
}
</script>
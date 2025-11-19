<template>
    <div>
    <h4 style="color: green" v-if="user">Hi!! [{{ user.name }}]</h4>
    <h4 style="color: red" v-if="!user">Sorry! You are not Logged in!</h4>
    </div>

<form @submit.prevent="handleSubmit">

    <div v-if="message" class="alert alert-success" role="alert">
        {{ message }}
    </div>
  <error v-if="error" :error="error"/> 
   
<h3>Add Resorts</h3>
<div class="form-group">
    <label>Resort Name</label>
    <input type="text" class="form-control" v-model="name" placeholder="Enter Resort Name" required>
</div>
<div class="form-group">
    <label>Location</label>
    <input type="text" class="form-control" v-model="address" placeholder="Enter Location" required>
</div>
<div class="form-group">
    <label>District</label>
    <select class="form-control" v-model="district" required>
      <option disabled value="">Please select District</option>
      <option value="Bishnupur">Bishnupur</option>
      <option value="Chandel">Chandel</option>
      <option value="Churachandpur">Churachandpur</option>
      <option value="Imphal-East">Imphal-East</option>
      <option value="Imphal-West">Imphal-West</option>
      <option value="Kakching">Kakching</option>
      <option value="Thoubal">Thoubal</option>
      <option value="Tamenglong">Tamenglong</option>
      <option value="Tengnoupal">Tengnoupal</option>
      <option value="Senapati">Senapati</option>
      <option value="Ukhrul">Ukhrul</option>
      <option value="Kangpokpi">Kangpokpi</option>
      <option value="Kamjong">Kamjong</option>
      <option value="Noney">Noney</option>
      <option value="Pherzawl">Pherzawl</option>
      <option value="Jiribam">Jiribam</option>
    </select>
</div>
<div class="form-group">
    <label>Contact</label>
    <input type="text" class="form-control" v-model="contact" placeholder="Enter Contact" required @keyup="validateContact" >
     <div v-if="contactError" class="error">{{ contactError }}</div>
</div>

<button class="btn btn-primary">Add Resort</button>
</form>
</template>

     
<script>
import axios from 'axios'
import Error from './Error.vue'
import {mapGetters} from 'vuex'

export default {
    name: 'AddResort',
     components:{
        Error
    },
       
    computed: {
    ...mapGetters(['user'])
  },

    data(){
        return  {
            name:'',
            address:'',
            district:'',
            contact: '',
            error:'',
            message:'',
            contactError:''
        }
    },
    methods:{
        validateContact(){
      this.contactError= this.contact.length == 10 ?      
          '' : 'Hint:Contact Number should be exactly 10 digits only!'
    },
        async handleSubmit(){
           try{
             if(!(this.contactError)){       
            const result= await axios.post("addresorts",{
                name: this.name,
                address:this.address,
                district:this.district,
                contact: this.contact
            });

        if(result.data.status == 'success'){
              this.message = 'Data submitted successfully';
              this.error = ''
               this.name = ''
                this.address = ''
                this.district =''
                this.contact= ''
            }

            console.warn('Submitted',result)
        } else{
            this.error = 'Please correct the Fields!';
            this.message=''
        }
             
            // if(!(result.data.status == 'error')){
            //       alert("Sign Up fail!")
            // }
               //this.$router.push('/login');
                //e.preventDefault();
               
           }catch(e){
            this.error= 'Uffs!!Something went Wrong!';
            this.message = '';
           }  
        },
        mounted(){
           if(!this.user){
            this.$router.push('/');
           }
            
        }
    }
}
</script>
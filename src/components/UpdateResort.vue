<template>
    <div>
    <h4 style="color: green" v-if="user">Hi!! [{{ user.name }}]</h4>
    <h4 style="color: red" v-if="!user">Sorry! You are not Logged in!</h4>
    </div>
     <div v-if="message" class="alert alert-success" role="alert">
        {{ message }}
    </div>
        <error v-if="error" :error="error"/> 
    <h4>Update Tourist Resorts!</h4> 
    <form @submit.prevent="updateResort">
        <label>ID:{{this.$route.params.id }}</label><br>
       <div class="form-group">
    <label>Resort Name</label>
    <input type="text" class="form-control" v-model="resort.name" required>
</div>
<div class="form-group">
    <label>Location</label>
    <input type="text" class="form-control" v-model="resort.address" placeholder="Enter Location" required>
</div>
<div class="form-group">
    <label>District</label>
    <select  class="form-control" v-model="resort.district" required>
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
    <input type="text" class="form-control" v-model="resort.contact" placeholder="Enter Contact" required @keyup="validateContact" >
     <div v-if="resort.contactError" class="error">{{ resort.contactError }}</div>
</div>
    <div>
      <button class="btn- btn-primary btn-block">Update Resort</button>
    </div> 
    </form> 
</template>
<script>
import axios from 'axios'
import Error from './Error.vue'
import {mapGetters} from 'vuex'

export default {
    name:'UpDate',
    components: {
        Error
    },
     computed: {
    ...mapGetters(['user'])
  },
    data(){
        return{
            resort:{
            name:'',
            address:'',
            district:'',
            contact: '',
            error:'',
            message:'',
            contactError:'',
            //resorts:[]
            }
          }
    },

    methods:{
      validateContact(){
      this.resort.contactError= this.resort.contact.length == 10 ?      
          '' : 'Hint:Contact Number should be exactly 10 digits only!'
    },
       async updateResort(){
             
        try{
            if(!this.resort.contactError){
            const result= await axios.put("updateresort/"+this.$route.params.id,{
              name:this.resort.name, 
              address:this.resort.address,
              district:this.resort.district,
              contact:this.resort.contact, 
            });
            if(result.status==200)
            {
                alert("Data Updated Successfully!")
              this.$router.push({name:'ResortsInfo'})
            }
            console.warn("Result API Data",result)
          }
        }catch(e){
            this.error= 'Uffs!!Something went Wrong!';
            this.message = '';
        }
           
        }
    },
    async mounted()
    {

try{
        let result = await axios.get("resortbyid/" +this.$route.params.id);
        this.resort=result.data
        console.warn(result)
            } catch(e){
                this.error= 'Uffs!!Something went Wrong!';
             //this.error = this.status.message
             this.message = ''; 
            }    
      }  
}
</script>
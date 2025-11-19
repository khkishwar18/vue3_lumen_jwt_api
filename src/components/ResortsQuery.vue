<template>
   <div>
    <h4 style="color: green" v-if="user">Hi!! [{{ user.name }}]</h4>
    <h4 style="color: red" v-if="!user">Sorry! You are not Logged in!</h4>
    </div>
    <div class="image">
        <img class="logo" src="../assets/TourismSangai.png"/>
    </div>
 
  <div v-if="message" class="alert alert-success" role="alert">
        {{ message }}
    </div>
  <error v-if="error" :error="error"/> 
<form @submit.prevent="handleSubmit">
 <h4>Tourist Resorts Query</h4>
 <SearchForm  @search="handleSearch"/>
 <table class="table table-hover">
    <thead>
    <tr class="table-active">
        <th scope="col">ID</th>
        <th scope="col">Resort Name</th>
        <th scope="col">Location</th>
        <th scope="col">District</th>
        <th scope="col">Contact</th>
        <th scope="col">Actions</th>
    </tr>
    </thead> 
    <tbody>
        
 <tr v-for="(item,index) in resort" :key="index">
        <td>{{ item.id }}</td>
        <td>{{ item.name }}</td>
        <td>{{ item.address }}</td>
        <td>{{ item.district }}</td>
        <td>{{ item.contact }}</td>
        <td>
            <router-link :to="'update_resort/'+item.id">Update</router-link>
            <button @click="deleteResort(item.id)">Delete</button>
        </td>
    </tr>
    </tbody>
</table>
</form>   
 <!--div>
<p>ID: {{ resort.id }}</p>
<p>Resort Name:{{ resort.name }}</p>
<p>Resort Location: {{ resort.address }}</p>
<p>District: {{ resort.district }}</p>
<p>Contact Info: {{ resort.contact }}</p>
 </div-->

<!--div class="d-flex justify-content-center">
          <div class="spinner-border" role="status">
            <span class="visually-hidden">Loading...</span>
          </div>
     </div-->
      
 
</template>
<script>
import axios from 'axios';
import {mapGetters} from 'vuex'
import Error from './Error.vue'
import SearchForm from './SearchForm.vue'

export default {
    name:'ResortsQuery',
 components:{
        Error,
        SearchForm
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
            query:''
            //resorts:[]
            }
            // name:'',
            // resorts:[],
            // query:[],
            // error:'',
            // message:''
        }
    },
    methods:{
        //  async handleSubmit()
        //   {
        //     try{
        //         this.loadData();
        //     }catch(e){
        //         this.error= 'Uffs!!Something went Wrong!';
        //      //this.error = this.status.message
        //         this.message = ''; 
        //     }
           
        //   },
    
        async deleteResort(id)
        {
         if (confirm("Are you sure you want to delete?")) {
        // Perform delete action if user clicks "OK"
            let result = await axios.delete("deleteresorts/"+id);  
            console.warn(result)
            if(result.status==200){
                //alert("Delete Successful!")
                this.message = 'Deleted Successfully!'
                this.error =''
                this.loadData();
            }

        console.log("Delete confirmed");
           } else {
        // Handle cancel action if user clicks "Cancel"
               // this.message = 'Delete Cancelled!'
                this.error =''
                this.message =''
           console.log("Delete cancelled");
        }   
           
        },
       async loadData()
        {
            try{
        let result = await axios.get("resorts");
        this.resort=result.data
        console.warn(result.data)
            } catch(e){
                this.error= 'Uffs!!Something went Wrong!';
             //this.error = this.status.message
             this.message = ''; 
            }
       
        }
       
    },
   
     async mounted()
    {
      
        this.loadData();
    }
}
</script>
<style>
/* td{
    width: 100px;
    height: 40px;
} */
tr{ 
    text-decoration-color: darkblue;
    width: 200px;
     white-space: normal !important; 
     word-wrap: break-word;  
}

td {
  white-space: normal !important; 
  word-wrap: break-word;  
  width: 100px;
}
table{
    max-width: 100%;
    margin:20px auto;
    background: white;
    text-align: left;
    padding: 10px;
    border-radius: 10px;
}

</style>


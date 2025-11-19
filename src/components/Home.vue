<template>
   
<h4 style="color: green" v-if="user">Hi!! [{{ user.name }}] [{{ user.email }}]</h4>
<h4 style="color: red" v-if="!user">Sorry! You are not Logged in!</h4>
<div v-if="user">
  <div class="image">
        <img class="logo" src="../assets/TourismSangai.png"/>
    </div>
  <h4 style="text-align: center;">Tourist Information System!</h4>
</div>
  
</template>

<script>
import {mapGetters} from 'vuex'

export default {
    name:'HomeView',   
   
      
    computed: {
    ...mapGetters(['user'])
  }  
    
}
</script>
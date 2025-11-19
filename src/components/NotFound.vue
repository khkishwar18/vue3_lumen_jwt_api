<template>
    <h1>404!!!! Not Found!</h1>
</template>
<script>
import {mapGetters} from 'vuex'
export default {
   name:'NotFound',

    computed: {
    ...mapGetters(['user'])

  },
    
        mounted(){

               localStorage.removeItem('access_token');
               this.$store.dispatch('user', null);

           // this.$router.push({name:'Login'})
            console.warn("Not Found and Logged Out")
        }

  
}
</script>
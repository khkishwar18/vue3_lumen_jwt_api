<template>
<nav class="navbar navbar-expand navbar-light fixed-top">
  <div class="container">
    <router-link to="/" class="navbar-brand">Tourist Information System</router-link>
     <div class="collapse navbar-collapse">
      <ul class="navbar-nav ml-auto" v-if="!user">
        <li class="nav-item">
          <router-link to="/login" class="nav-link">Login</router-link>
        </li>
        <li class="nav-item">
          <router-link to="/register" class="nav-link">Sign up</router-link>
        </li>
        <li class="nav-item">
          <router-link to="/test" class="nav-link">Test</router-link>
        </li>
      </ul>
      <ul class="navbar-nav ml-auto" v-if="user">
        <li class="nav-item">
          <router-link to="/resorts_info" class="nav-link">Resorts Info</router-link>
        </li>
        <li class="nav-item">
          <router-link to="/add_resorts" class="nav-link">Add Resorts</router-link>
        </li>
        <li class="nav-item">
          <router-link to="/resorts_query" class="nav-link">Resorts Query</router-link>
        </li>
        <li class="nav-item">
          <router-link to="/change_pwd" class="nav-link">Change Password</router-link>
        </li>
        <li class="nav-item">
          <a href="javascript:void(0)" @click="handleLogout" class="nav-link">Logout</a>
        </li>
      </ul>
     </div>
  </div>
  </nav>
</template>
<script>
import {mapGetters} from 'vuex'

export default {
  name:'NavView',
  methods:{
 handleLogout(){
    localStorage.removeItem('access_token');
    this.$store.dispatch('user', null);
    this.$router.push('/');
  }
  },
  computed: {
    ...mapGetters(['user'])

  }
 
}
</script>
<style>

</style>
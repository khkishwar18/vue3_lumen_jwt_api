<template>
  <NavView />
  <div id="app">
<error v-if="error" :error="error"/>
<div class="auth-wrapper">  
  <div class="auth-inner">
      <RouterView />
  </div>
</div>
  </div>
</template>

<script>
import NavView from './components/Nav.vue'
import axios from 'axios';

export default {
  name: 'App',
  components:{
    NavView
  },
  async created(){
    try{
  
      const result =  await axios.get('me');
      this.$store.dispatch('user', result.data)
      
      console.log(result);
    }catch(e){
      this.error= 'Error Occured!'
      e.error='Errors found'

    }
    },
 
}
</script>

<style>
h1,h2,h3,h4,h5,h6,label,span {
  font-weight: 500;
  font-family: 'Fira Sans', sans-serif;
}
body,html,#app, #root, .auth-wrapper {
  width: 100%;
  height: 100%;
}
#app {
  text-align: center;
  background: #79d8f0;
  align-content: center;
}
.navbar-light {
background-color: whitesmoke;
box-shadow: 0px 14px 80px rgba(34,35, 58, 0.2);
}
.auth-wrapper {
  display:flexbox ;
  justify-content: center;
  flex-direction: column;
  text-align: left;
}
.auth-inner {
width: 600px;
margin: auto;
background: #ffffff;
box-shadow: 0px 14px 80px rgba(34,35, 58, 0.2);
padding: 50px 20px 30px 40px;
border-radius: 15px;
transition: all .3s;
}
.auth-wrapper .form-control:focus {
border-color: #167bff;
}
.auth-wrapper h3{
text-align: center;
margin: 0;
line-height: 1;
padding-bottom: 20px;

}
.custom-control-label{
  font-weight: 400;
}
.forgot-password a {
  text-align: right;
  font-size: 13px;
  padding-top: 10px;
  color: #7f7d7d;
  margin: 0;
}
.forgot-password a{
  color: #167bff;
}
.logo{
    width: 130px;
}
</style>


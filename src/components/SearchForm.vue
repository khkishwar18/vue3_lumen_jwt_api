<template>
<div class="form-group">
    <label>Search</label>
    <input type="search" @input="search" class="form-control" v-model="query" placeholder="Type to search">
</div>
</template>
<script setup>
//const emit = defineEmits(['search']);
// const search = (e) => {
//   emit('search', e.target.value);
//     //console.log(e.target.value);
//     };
</script>

<script>
export default {
    name:'SearchForm',

    
}
</script>
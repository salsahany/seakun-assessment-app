<template>
  <div class="sidebar">
    <div class="logo">Logo</div>
    <div class="nav-item">Order List</div>
  </div>
  <div class="main-content">
    <h1 class="header">Order List</h1>
    <OrderList />
  </div>
</template>

<script setup>
import OrderList from './components/OrderList.vue';
</script>

<style scoped>
/* Scoped styles specific to App.vue if any */
</style>
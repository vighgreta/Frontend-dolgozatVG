<template>
  <div id="app">
    <Navigation />
    <Navbar/>   <!-- navbar -->
  <RouterView />   <!-- oldalak -->
  </div>
</template>

<script setup>
import Navbar from './components/Navbar.vue';
import Navigation from './pages/Navigation.vue';
import { RouterView } from 'vue-router';
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}
</style>
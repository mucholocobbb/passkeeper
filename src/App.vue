<template>
  <header>
    <h1>PassKeeper v0.0.1</h1>
    <nav>
      <router-link to="/passmenager">Password Menaager</router-link>
      <router-link to="/samplepage">Tab2</router-link>
    </nav>
  </header>
  <main>
    <h2>{{ pageTitle }}</h2>

    <router-view></router-view>
  </main>
</template>
<script lang="ts" setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const pageTitle = computed(() => route.meta.title || 'Стандартный заголовок')
</script>
<style scoped>
header {
  background-color: #3b3939;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1em;
  color: #ffffff;
}
nav a {
  margin: 0 1em;
  text-decoration: none;
  color: #838383;
}
nav a.router-link-active {
  font-weight: bold;
  color: #e0e0e0;
}
main {
  max-width: 800px;
  margin: 32px auto 0;
  box-shadow: 0px 5px 10px 2px rgba(34, 60, 80, 0.2);
  min-height: 640px;
  display: flex;
  flex-direction: column;
  align-items: center;
  & h2 {
    width: 80%;
    padding: 16px;
    border-bottom: 1px solid #ddd;
  }
}
</style>

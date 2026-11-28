<script setup>
import { ref } from 'vue'
import Siderbar from './components/Siderbar.vue'
import Topbar from './components/Topbar.vue'
import leftindex from  './components/Leftindex.vue'

const ipcHandle = () => window.electron.ipcRenderer.send('ping')

const page = ref('home')

</script>

<template>
  
  <div class="layout">
    <Siderbar v-model="page" />
    <div class="content">
      <Topbar></Topbar>
      <div class="maincontent">
        <leftindex></leftindex>
        <div class="routerpage">
          <RouterView />
        </div>
      </div>
    </div>
    
  </div>

</template>

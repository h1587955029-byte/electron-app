<script setup>
import { ref } from 'vue'
const active = defineModel()
const menus = [
    {key: 'home', label: '首页',to:'/home'},
    {key: 'profile', label: '个人',to:'/profile'},
]
</script>
<template>
    <aside class="sidebar">
        <img class="menu-icon" src="../assets/icon.png" alt="">
        <RouterLink
            v-for="item in menus"
            :key="item.key"
            :to="item.to"
            class="sidebar-item"
            :class="{active:active === item.key}"
            @click="active = item.key"
        >
           <div class="words">{{ item.label }}</div>
        </RouterLink>

    </aside>

</template>

<script setup>
import { Bottom, Key } from '@element-plus/icons-vue'
import { onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { useCourses } from './composables.js'

const { deletecourse } = useCourses()
const activeNames = ref(['1'])
const handleChange = (val) => {
  console.log(val)
}
const active = ref('0')
const courses=ref([
    /* {key: 'AdvancedMathematics',label: '高等数学',to:'/home/advancedmathematics'},
    {key: 'AppliedStatistics',label: '应用统计',to:'/home/appliedstatistics'}, */
])
onMounted(()=>{
  window.Electron.courses.list().then((res)=>{
    courses.value=res
  })
})


</script>
<template>
    <div class="left-index">
        <div class="demo-collapse">
    <el-collapse v-model="activeNames" @change="handleChange">
      <el-collapse-item title="最近课程" name="1">
             
      </el-collapse-item>
      <el-collapse-item title="全部课程" name="2">
        <RouterLink
          v-for="item in courses"
          :key="item.id"
          @click="active=item.key"
          class="indexname":class="{active:active===item.key}"
          :to="`/courses/${item.id}`">
          <dev class="indexnameword">{{ item.label }}</dev>
          
        </RouterLink>
      </el-collapse-item>
      
    </el-collapse>
  </div>
    </div>
</template>
<style lang="css">

.left-index{
    height: 100%;
    width: 200px;
    border-right: 1px solid #14aadc;
}
.indexname{
    padding: 10px 0px;
    margin-bottom: 6px;
    border-radius: 6px;
    color: #aaa;
    cursor: pointer;
    display: block;
    text-align: center;
    text-decoration: none;
}

</style>

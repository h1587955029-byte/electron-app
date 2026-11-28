<script setup>
// 第 2 行
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import {  Upload } from '@element-plus/icons-vue'
import { useCourses } from './composables.js'
const { courses,loadCourses,addFile,deletefile,deletecourse } = useCourses()
const route = useRoute()
const selectedFiles = ref([])
const handlecheck = (selection) =>{
   selectedFiles.value = selection
}//删除按钮触发条件
const deleteFile = async (rows)=>{
  for (const row of rows) {
    await deletefile(row.name,row.address)
  }
}
// 获取当前课程
const currentCourse = computed(() =>
  courses.value.find(
    (course) => String(course.id) === String(route.params.id)
  )
)
// 获取当前课程的文件
const tableData = computed(() =>
  (currentCourse.value?.files ?? []).map((file, index) => ({
    date: '未知',
    name: file.name,
    address: file.path,
  }))
)

const name = ref('')
const openFile = async () => {

  // 打开系统文件选择窗口
  const file = await window.Electron.files.select()
  const filename = file.map(file => file.name)
  const filepath = file.map(file => file.path)

  // 没有选择文件就结束
  if (!filename || filename.length === 0) return

  // 获取当前课程
  const currentCourse = courses.value.find(
    (course) => String(course.id) === String(route.params.id)
  )

  if (!currentCourse) return

  // 将文件保存到当前课程
  await addFile(currentCourse.id, filename,filepath)

}
watch(
  () => route.params.id,
  (id) => {
    window.Electron.courses.list().then((courses) => {
      const course = courses.find((item) => item.id === id)
      name.value = course?.label ?? '未找到课程'
    })
  },
  { immediate: true }
)
onMounted(loadCourses)
//打开保存好的文件
const openpath = async (row) => {
  await window.Electron.files.open(row.address)
}
</script>
<template>
<div class="course-header">
  <div class="class">{{ name }}</div>
      <el-dropdown placement="top-start">
      <el-button class="set-btn"> <img class="set" src="../assets/设置.png" alt="设置"> </el-button>
      <template #dropdown>
        <el-dropdown-menu>
          <el-dropdown-item @click="deletecourse(currentCourse?.id)">删除课程</el-dropdown-item>
        </el-dropdown-menu>
      </template>
    </el-dropdown>
</div>
    <el-button type="primary" @click = "openFile">
      Upload<el-icon class="el-icon--right"><Upload /></el-icon>
    </el-button>
  <el-button 
  v-if = "selectedFiles.length > 0"
  type="primary" 
  @click = "deleteFile(selectedFiles)">删除</el-button>
  <el-table :data="tableData" style="width: 100%" @row-click = "openpath" @selection-change = "handlecheck">
    <el-table-column type="selection" width="55" />
    <el-table-column prop="date" label="Date" width="180" />
    <el-table-column prop="name" label="Name" width="180" />
    <el-table-column prop="address" label="Address" />
  </el-table>
 
</template>
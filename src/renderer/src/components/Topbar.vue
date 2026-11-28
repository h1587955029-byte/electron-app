<script setup>
import { ElMessageBox } from 'element-plus';
import { ref } from 'vue' 
import { useCourses } from './composables.js'
const { addCourses } = useCourses()

const newCourse = ref('')
const dialogVisible = ref(false)
const submitCourse = async () => {
  const course = await addCourses(newCourse.value)
  if (course) {
    newCourse.value = ''
  }
}
</script>
<template>
    
    <el-dialog
        v-model="dialogVisible"
        title="添加课程"
        width="500"
        :before-close="handleClose"
        >
        <input
        v-model="newCourse" 
        placeholder="请输入课程名" 
        />
        <template #footer>
        <div class="dialog-footer">
            <el-button @click="dialogVisible = false">Cancel</el-button>
            <el-button type="primary" @click="submitCourse();dialogVisible = false">
            Confirm
        </el-button>
        </div>
        </template>
    </el-dialog>

    <div class="topbar">
        <input type="text" class="my-input" placeholder="搜索">
        <div @click="dialogVisible = true">
            <img class="add" src="../assets/加.png">
        </div>
        
    </div>
    
</template>
<style lang="css">

.my-input{
  align-items: center;
  height: 30px;
  
}

</style>
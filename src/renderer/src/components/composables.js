import { ref } from 'vue'

// 共享课程数据
const courses = ref([])

export function useCourses() {

  // 获取所有课程
  const loadCourses = async () => {
    courses.value = await window.Electron.courses.list()
  }

  // 添加课程
  const addCourses = async (value) => {
    const label = String(value ?? '').trim()

    if (!label) return null

    const course = await window.Electron.courses.add(label)

    courses.value.push(course)

    return course
  }

  // 给指定课程添加文件
  const addFile = async (courseId, filename,filepath) => {
    await window.Electron.courses.addFile(courseId, filename,filepath)

    // 添加完成后重新获取课程数据
    await loadCourses()
  }
  //删除文件
  const deletefile = async(filename,filepath)=>{
    await window.Electron.files.deletefile(filename,filepath)
    await loadCourses()
  }
  //删除课程
  const deletecourse = async(courseId)=>{
    await window.Electron.courses.deletecourse(courseId)
    await loadCourses()
  }
  return {
    courses,
    loadCourses,
    addCourses,
    addFile,
    deletefile,
    deletecourse
  }
}

// export function useFiles(){
//     const usefiles = window.Electron.courses.
// }


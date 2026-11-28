import { app, shell, BrowserWindow, ipcMain } from 'electron'
import { basename, extname, join } from 'node:path'
import { electronApp, optimizer, is } from '@electron-toolkit/utils'
import icon from '../../resources/icon.png?asset'
import ElectronStore from 'electron-store'

const fs = require('fs')
const { dialog } = require('electron')
const path = require('path')
const Store = ElectronStore.default 
const store = new Store({ name: 'config' })
console.log('The store path is: ', store.path)

function readCourses() {
  const value = store.get('courses', [])
  return value
}
// 得到课程文件
function readfiles(courseId){
  const courses = store.get('courses',[])
  const course = courses.findIndex((c)=>c.id === courseId)
  return course?.files ?? []
}

function createWindow() {
  // Create the browser window.
  const mainWindow = new BrowserWindow({
    width: 1400,
    height: 1000,
    show: false,
    autoHideMenuBar: true,
    ...(process.platform === 'linux' ? { icon } : {}),
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      sandbox: false
    }
  })

  mainWindow.on('ready-to-show', () => {
    mainWindow.show()
  })

  mainWindow.webContents.setWindowOpenHandler((details) => {
    shell.openExternal(details.url)
    return { action: 'deny' }
  })

  // HMR for renderer base on electron-vite cli.
  // Load the remote URL for development or the local html file for production.
  if (is.dev && process.env['ELECTRON_RENDERER_URL']) {
    mainWindow.loadURL(process.env['ELECTRON_RENDERER_URL'])
  } else {
    mainWindow.loadFile(join(__dirname, '../renderer/index.html'))
  }
}

// This method will be called when Electron has finished
// initialization and is ready to create browser windows.
// Some APIs can only be used after this event occurs.
app.whenReady().then(() => {
  // Set app user model id for windows
  electronApp.setAppUserModelId('com.electron')

  // Default open or close DevTools by F12 in development
  // and ignore CommandOrControl + R in production.
  // see https://github.com/alex8088/electron-toolkit/tree/master/packages/utils
  app.on('browser-window-created', (_, window) => {
    optimizer.watchWindowShortcuts(window)
  })

  // IPC 
  ipcMain.handle('courses:list', () => {
  return readCourses()
})
   ipcMain.handle('courses:listfiles', () => {
  return readfiles()
})
  ipcMain.handle('courses:add', (_event, label) => {
  const course={
    id:crypto.randomUUID(),
    label:String(label)
  }
    store.set('courses', [...readCourses(), course])
    return course
  })
ipcMain.handle('courses:add-files', (_event, courseId, filename, filepath) => {
    const courses = readCourses()
    const index = courses.findIndex((course) => course.id === courseId)

    const names = filename
    const paths = filepath

    const newFiles = names
        .map((name, i) => ({
            name: String(name).trim(),
            path: String(paths[i]).trim()
        }))
        .filter((file) => file.name && file.path)

    const course = {
        ...courses[index],
        files: [...(courses[index].files ?? []), ...newFiles]
    }

    const nextCourses = [...courses]
    nextCourses[index] = course

    store.set('courses', nextCourses)
    return course.files
})
ipcMain.handle('courses:delete', (_event, courseId) => {
  const courses = readCourses()
  const index = courses.findIndex((course) => String(course.id) === String(courseId))
  if (index === -1) return false
  courses.splice(index, 1)
  store.set('courses', courses)
  return true
})
  ipcMain.handle('files:select', async () => {
  const result = await dialog.showOpenDialog({
    properties: ['openFile', 'multiSelections'],
    filters: [
      {
        name: '所有文件',
        extensions: ['*']
      }
    ]
  })

  if (result.canceled) {
    return []
  }

  return result.filePaths.map(filePath => ({
    name:path.basename(filePath),
    path:filePath
  })
    )
})
  ipcMain.handle('files:open', async (_event, filepath) => {

    // 判断文件是否存在
    if (!fs.existsSync(filepath)) {
        throw new Error('文件不存在')
    }

    // 使用系统默认程序打开文件
    const error = await shell.openPath(filepath)

    if (error) {
        throw new Error(error)
    }

    return true
})
ipcMain.handle('files:delete', (_event, filename, filepath) => {
    const courses = readCourses()

    courses.forEach(course => {
        if (!course.files) return

        for (let i = course.files.length - 1; i >= 0; i--) {
            if (
                course.files[i].name === filename &&
                course.files[i].path === filepath
            ) {
                course.files.splice(i, 1)
            }
        }
    })
    store.set('courses', courses)
    return true
})


  createWindow()

  app.on('activate', function () {
    // On macOS it's common to re-create a window in the app when the
    // dock icon is clicked and there are no other windows open.
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

// Quit when all windows are closed, except on macOS. There, it's common
// for applications and their menu bar to stay active until the user quits
// explicitly with Cmd + Q.
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

// In this file you can include the rest of your app's specific main process
// code. You can also put them in separate files and require them here.


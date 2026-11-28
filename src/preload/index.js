import { contextBridge,ipcRenderer } from 'electron'
import { electronAPI } from '@electron-toolkit/preload'

// Custom APIs for renderer
const api = {}

if (process.contextIsolated) {
  try {
    contextBridge.exposeInMainWorld('electron', electronAPI)
    contextBridge.exposeInMainWorld('api', api)
  } catch (error) {
    console.error(error)
  }
} else {
  window.electron = electronAPI
  window.api = api
}

contextBridge.exposeInMainWorld('Electron', {
  courses: {
    list:() => ipcRenderer.invoke('courses:list'),
    listfiles:() =>ipcRenderer.invoke('courses:listfiles'),
    add: (label) => ipcRenderer.invoke('courses:add', label),
    addFile:(courseId,filename,filepath)=> ipcRenderer.invoke('courses:add-files',courseId,filename,filepath),
    deletecourse:(courseId)=> ipcRenderer.invoke('courses:delete',courseId)
  },
    files: {
    select: () => ipcRenderer.invoke('files:select'),
    open:(filepath)=> ipcRenderer.invoke('files:open',filepath),
    deletefile:(filename,filepath)=>ipcRenderer.invoke('files:delete',filename,filepath)
  }
})

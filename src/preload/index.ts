import { contextBridge, ipcRenderer } from 'electron'
import { electronAPI } from '@electron-toolkit/preload'
import { FileContentItem } from '../main/fileUtils/type';

// Custom APIs for renderer
const api = {
  fetch: async (url: string, opts?: RequestInit) => {
    return ipcRenderer.invoke('net:fetch', url, opts)
  },
  fileUploadbyDirectory: async(): Promise<FileContentItem[] | boolean> => {
    return ipcRenderer.invoke('fileUpload: directory');
  },
  errorMsg: (title: string, message: string) => {
    return ipcRenderer.invoke('dialog:errorMsg', title, message);
  },
  localAgentSendMsg: (message: string) => {
    return ipcRenderer.invoke('localAgent:sendMsg', message);
  }
}

export type ApiType = typeof api;

// Use `contextBridge` APIs to expose Electron APIs to
// renderer only if context isolation is enabled, otherwise
// just add to the DOM global.
if (process.contextIsolated) {
  try {
    contextBridge.exposeInMainWorld('electron', electronAPI)
    contextBridge.exposeInMainWorld('api', api)
  } catch (error) {
    console.error(error)
  }
} else {
  // @ts-ignore (define in dts)
  window.electron = electronAPI
  // @ts-ignore (define in dts)
  window.api = api
}

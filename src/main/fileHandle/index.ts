import { dialog, ipcMain } from 'electron'
import fs from 'fs/promises'
import { readFolderContents } from '../fileUtils'
import { FileContentItem } from '../fileUtils/type'
import PublicHandleInterface from '../publicHandleInterface'

class FileHandle implements PublicHandleInterface {
  public batchRegisterHandler() {
    this.ensureDir()
    this.fileDirectoryUpload()
    this.deleteFile()
  }

  private ensureDir() {
    ipcMain.handle('file:insureDir', async (_e, path: string) => {
      try {
        await fs.access(path)
      } catch {
        await fs.mkdir(path, { recursive: true })
      }
    })
  }

  private fileDirectoryUpload() {
    ipcMain.handle('fileUpload: directory', async (): Promise<FileContentItem[] | boolean> => {
      const result = await dialog.showOpenDialog({
        properties: ['openDirectory']
      })
      if (result.canceled) return false
      const path = result.filePaths[0]
      if (path) {
        return readFolderContents(path)
      }
      return []
    })
  }

  private deleteFile() {
    ipcMain.handle('file: deleteFile', async (event, filePath: string): Promise<boolean> => {
      try {
        await fs.rm(filePath);
        return true;
      } catch {
        // 其实要写日志的，没写日志
        return false;
      }
    })
  }
}

export default FileHandle

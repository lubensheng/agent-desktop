import { ipcMain, type BrowserWindow } from 'electron'
import PublicHandleInterface from '../publicHandleInterface'

class EventHandle implements PublicHandleInterface {
  private mainWindow: BrowserWindow

  constructor(mainWindow: BrowserWindow) {
    this.mainWindow = mainWindow
  }

  batchRegisterHandler() {
    this.updateTitleBarTheme();
  }

  private updateTitleBarTheme() {
    ipcMain.on('update-title-bar-theme', (_event, newConfig) => {
      if (this.mainWindow && !this.mainWindow.isDestroyed()) {
        this.mainWindow.setTitleBarOverlay(newConfig)
      }
    })
  }
}

export default EventHandle

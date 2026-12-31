import { dialog, ipcMain } from 'electron'
import PublicHandleInterface from '../publicHandleInterface'

class DialogHandle implements PublicHandleInterface {
  batchRegisterHandler() {
    this.errorDialog()
  }

  private errorDialog() {
    ipcMain.handle('dialog:errorMsg', (_event, title: string, message: string) => {
      dialog.showErrorBox(title || '', message)
    })
  }
}

export default DialogHandle

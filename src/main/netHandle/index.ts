import { ipcMain, net } from 'electron'
import PublicHandleInterface from '../publicHandleInterface';

class NetHandle implements PublicHandleInterface {

  public batchRegisterHandler() {
    this.httpRequestHandle();
  }

  private httpRequestHandle() {
    ipcMain.handle('net:fetch', async (_event, url: string, opts?: RequestInit) => {
      const res = await net.fetch(url, opts)
      const text = await res.text()
      return {
        statusCode: res.status,
        headers: Object.fromEntries(res.headers.entries()),
        body: JSON.parse(text)
      }
    })
  }
}

export default NetHandle

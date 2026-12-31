import { ipcMain } from "electron";
import PublicHandleInterface from "../publicHandleInterface";
import { startAgent } from "../dataProcessAgent";

class LocalAgentHandle implements PublicHandleInterface {
  batchRegisterHandler() {
    this.sendMsg();
  }
  
  private sendMsg() {
    ipcMain.handle('localAgent:sendMsg', (_e, message) => {
      startAgent(message)
    })
  }
}

export default LocalAgentHandle;
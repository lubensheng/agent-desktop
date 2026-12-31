import { ipcMain } from 'electron'
import { FileContentItem } from '../fileUtils/type'
import PublicHandleInterface from '../publicHandleInterface';

class SkillHandle implements PublicHandleInterface {

  public batchRegisterHandler() {
    this.saveSkill();
    this.paraserSkill();
  }

  // 将skill 存在本地
  private saveSkill() {
    ipcMain.handle('skill-handle:saveSkill', (_event, fileContent: FileContentItem) => {})
  }

  // 解析skill 内容
  private paraserSkill() {
    ipcMain.handle('skill-handle:paraserSkill', (_event, skillPath: string) => {})
  }
}

export default SkillHandle

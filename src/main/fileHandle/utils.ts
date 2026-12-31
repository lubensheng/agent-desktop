import { app } from 'electron'
import path from 'path'
import fs from 'fs/promises'

export function isDev() {
  return process.env.NODE_ENV === 'development' || !app.isPackaged
}

export async function getAppDataDir(): Promise<string> {
  let targetDir: string

  if (isDev()) {
    const projectRoot = path.resolve(__dirname, '../../')
    targetDir = path.join(projectRoot, 'app-data')
  } else {
    const exePath = app.getPath('exe')
    const installDir = path.dirname(exePath)
    targetDir = path.join(installDir, 'app-data')
  }

  try {
    await fs.mkdir(targetDir, { recursive: true })
    const testFile = path.join(targetDir, '.write.test')
    await fs.writeFile(testFile, 'ok')
    await fs.unlink(testFile)
    return targetDir
  } catch {
    const fallback = path.join(app.getPath('userData'), 'app-data')
    await fs.mkdir(fallback, { recursive: true })
    return fallback
  }
}
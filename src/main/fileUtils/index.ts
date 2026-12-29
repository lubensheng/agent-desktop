import path from "path";
import fs from 'fs/promises';
import { FileContentItem, FileExtension } from "./type";

async function readFolderContents(dir: string, { recursive = true } = {}) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const result: FileContentItem[] = [];

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (recursive) {
        const subFiles = await readFolderContents(fullPath, { recursive });
        result.push(...subFiles);
      }
    } else {
      try {
        // 文本文件用 utf8；图片/PDF 等二进制文件不要用 utf8
        const content = await fs.readFile(fullPath, 'utf8');
        result.push({
          fileType: getFileType(entry.name),
          name: entry.name,
          path: fullPath,
          content,
        });
      } catch (err) {
        result.push({
          fileType: getFileType(entry.name),
          name: entry.name,
          path: fullPath,
          error: '读文件失败了',
        });
      }
    }
  }

  return result;
}

function getFileType(path: string): FileExtension {
  return path.slice(path.lastIndexOf('.')).toLocaleLowerCase() as FileExtension;
}

export {
  readFolderContents,
  getFileType
}
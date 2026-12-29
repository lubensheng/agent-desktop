export type TextExtension = '.txt' | '.md' | '.doc' | '.docx' | '.pdf' | '.rtf' | '.odt' | '.wps'

export type SpreadsheetExtension = '.xls' | '.xlsx' | '.csv' | '.ods' | '.et'

export type PresentationExtension = '.ppt' | '.pptx' | '.odp' | '.dps'

export type ImageExtension =
  | '.jpg'
  | '.jpeg'
  | '.png'
  | '.gif'
  | '.bmp'
  | '.webp'
  | '.svg'
  | '.tif'
  | '.tiff'
  | '.ico'
  | '.heic'
  | '.psd'
  | '.ai'

export type AudioExtension = '.mp3' | '.wav' | '.flac' | '.aac' | '.ogg' | '.m4a' | '.wma'

export type VideoExtension =
  '.mp4' | '.avi' | '.mov' | '.mkv' | '.wmv' | '.flv' | '.webm' | '.m4v' | '.mpg' | '.mpeg'

export type ArchiveExtension = '.zip' | '.rar' | '.7z' | '.tar' | '.gz' | '.bz2' | '.iso'

export type CodeExtension =
  | '.html'
  | '.htm'
  | '.css'
  | '.js'
  | '.json'
  | '.xml'
  | '.yaml'
  | '.yml'
  | '.py'
  | '.java'
  | '.c'
  | '.cpp'
  | '.cs'
  | '.php'
  | '.sql'
  | '.sh'
  | '.bat'
  | '.cmd'

export type ExecutableExtension =
  '.exe' | '.msi' | '.dll' | '.so' | '.apk' | '.ipa' | '.deb' | '.rpm' | '.app'

export type FontExtension = '.ttf' | '.otf' | '.woff' | '.woff2'

export type EbookExtension = '.epub' | '.mobi' | '.azw3' | '.pdf'

export type Design3DExtension =
  '.psd' | '.ai' | '.sketch' | '.fig' | '.dwg' | '.dxf' | '.obj' | '.stl' | '.fbx' | '.blend'

export type DatabaseExtension = '.db' | '.sqlite' | '.mdb' | '.accdb' | '.dat' | '.bin'

export type ConfigLogExtension = '.ini' | '.cfg' | '.conf' | '.log' | '.bak' | '.tmp'

export type DiskImageExtension = '.iso' | '.img' | '.dmg' | '.vhd' | '.vhdx'

export type UnknownExtension = 'unknown'

export type FileExtension =
  | TextExtension
  | SpreadsheetExtension
  | PresentationExtension
  | ImageExtension
  | AudioExtension
  | VideoExtension
  | ArchiveExtension
  | CodeExtension
  | ExecutableExtension
  | FontExtension
  | EbookExtension
  | Design3DExtension
  | DatabaseExtension
  | ConfigLogExtension
  | DiskImageExtension
  | UnknownExtension

export type FileContentItem = {
  name: string
  path: string
  fileType: FileExtension
  content?: string
  error?: string
}


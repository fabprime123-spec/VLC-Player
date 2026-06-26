function getExtension(file: string) {
  return file.slice(file.lastIndexOf(".") + 1).toLowerCase()
}
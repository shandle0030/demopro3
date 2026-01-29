import * as XLSX from 'xlsx'

/**
 * Excel导出工具函数（单独调用版）
 * @param {Array} data - 导出数据
 * @param {Object} headers - 表头映射
 * @param {String} fileName - 文件名
 */
export const exportExcel = (data, headers, fileName = '导出数据') => {
  try {
    const exportData = data.map(item => {
      const row = {}
      Object.keys(headers).forEach(key => {
        row[headers[key]] = item[key] === true ? '是' : item[key] === false ? '否' : (item[key] || '--')
      })
      return row
    })
    const ws = XLSX.utils.json_to_sheet(exportData)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, 'Sheet1')
    XLSX.writeFile(wb, `${fileName}_${new Date().getTime()}.xlsx`)
    return true
  } catch (error) {
    console.error('Excel导出失败：', error)
    return false
  }
}

/**
 * Excel导入工具函数
 * @param {File} file - Excel文件
 * @returns {Promise<Array>} 导入的数据
 */
export const importExcel = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const data = e.target.result
        const wb = XLSX.read(data, { type: 'array' })
        const wsname = wb.SheetNames[0]
        const ws = wb.Sheets[wsname]
        const result = XLSX.utils.sheet_to_json(ws)
        resolve(result)
      } catch (error) {
        reject(error)
      }
    }
    reader.readAsArrayBuffer(file)
  })
}
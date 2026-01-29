import request from './index'

/**
 * 获取演示数据列表（模拟）
 * @param {Object} params - 分页/搜索参数
 * @returns {Promise}
 */
export const getDemoList = (params) => {
  // 模拟接口，实际项目替换为 request.get('/demo/list', { params })
  return new Promise((resolve) => {
    const { current, pageSize, name, type } = params
    // 生成模拟数据
    const list = Array.from({ length: 26 }, (_, i) => ({
      id: i + 1,
      name: `演示数据${i + 1}${name ? '-' + name : ''}`,
      type: `type${(i % 3) + 1}`,
      desc: `这是演示数据${i + 1}的描述信息，类型为type${(i % 3) + 1}`,
      createTime: new Date(new Date().getTime() - i * 24 * 60 * 60 * 1000).toLocaleString()
    }))
    // 模拟搜索
    let filteredList = list
    if (name) filteredList = filteredList.filter(item => item.name.includes(name))
    if (type) filteredList = filteredList.filter(item => item.type === type)
    // 模拟分页
    const start = (current - 1) * pageSize
    const end = current * pageSize
    resolve({
      list: filteredList.slice(start, end),
      total: filteredList.length
    })
  })
}

/**
 * 删除演示数据（模拟）
 * @param {Number} id - 数据ID
 * @returns {Promise}
 */
export const deleteDemoData = (id) => {
  // 模拟接口，实际项目替换为 request.delete(`/demo/${id}`)
  return new Promise((resolve) => {
    resolve({ code: 200, message: '删除成功' })
  })
}

/**
 * 保存演示数据（新增/编辑）（模拟）
 * @param {Object} data - 数据对象
 * @returns {Promise}
 */
export const saveDemoData = (data) => {
  // 模拟接口，实际项目替换为 data.id ? request.put(`/demo/${data.id}`, data) : request.post('/demo', data)
  return new Promise((resolve) => {
    resolve({ code: 200, message: data.id ? '编辑成功' : '新增成功', data })
  })
}

// src/api/demo.js 原有代码基础上，新增以下接口
/**
 * 根据ID获取演示数据详情（模拟）
 * @param {Number|String} id - 数据ID
 * @returns {Promise}
 */
 export const getDemoDetail = (id) => {
  // 模拟接口，实际项目替换为 request.get(`/demo/${id}`)
  return new Promise((resolve) => {
    resolve({
      id,
      name: `演示数据${id}`,
      type: `type${(id % 3) + 1}`,
      desc: `这是演示数据${id}的详细描述信息，类型为${(id % 3) + 1}类`
    })
  })
}

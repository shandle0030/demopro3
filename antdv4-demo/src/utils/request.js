import dayjs from 'dayjs'
import { message } from 'ant-design-vue'

/**
 * 请求参数格式化：过滤空值（null/undefined/''），避免传递无效参数给后端
 * @param {object} params - 原始请求参数
 * @returns {object} 格式化后的参数
 */
export const formatRequestParams = (params) => {
  if (typeof params !== 'object' || params === null) return {}
  const formattedParams = {}
  Object.keys(params).forEach((key) => {
    const value = params[key]
    // 过滤null/undefined/空字符串/空数组
    if (
      value !== null &&
      value !== undefined &&
      value !== '' &&
      !((Array.isArray(value) && value.length === 0))
    ) {
      formattedParams[key] = value
    }
  })
  return formattedParams
}

/**
 * 响应数据格式化：统一处理后端返回的列表数据（适配分页）
 * @param {object} res - 原始响应数据
 * @returns {object} 格式化后的数据 { list: [], total: 0 }
 */
export const formatResponseList = (res) => {
  if (!res) return { list: [], total: 0 }
  return {
    list: res.list || res.data || [],
    total: res.total || res.count || 0
  }
}

/**
 * 时间格式化：将时间戳/Date对象转为指定格式的字符串
 * @param {number|string|Date} time - 原始时间
 * @param {string} format - 格式化模板（默认：YYYY-MM-DD HH:mm:ss）
 * @returns {string} 格式化后的时间字符串（无效时间返回'--'）
 */
export const formatTime = (time, format = 'YYYY-MM-DD HH:mm:ss') => {
  if (!time) return '--'
  try {
    return dayjs(time).format(format)
  } catch (e) {
    console.error('时间格式化失败：', e)
    return '--'
  }
}

/**
 * 空值处理：将null/undefined转为指定默认值
 * @param {any} value - 原始值
 * @param {any} defaultValue - 默认值（默认：'--'）
 * @returns {any} 处理后的值
 */
export const formatNullValue = (value, defaultValue = '--') => {
  if (value === null || value === undefined) return defaultValue
  return value
}

/**
 * 批量请求：处理多个异步请求，全部完成后返回结果
 * @param {array} requests - 请求数组（如[axios.get('/api/1'), axios.get('/api/2')]）
 * @returns {Promise<array>} 所有请求的结果数组
 */
export const batchRequest = async (requests) => {
  if (!Array.isArray(requests) || requests.length === 0) return []
  try {
    return await Promise.all(requests)
  } catch (e) {
    message.error('批量请求失败：' + (e.message || '系统异常'))
    console.error('批量请求错误：', e)
    return []
  }
}

/**
 * 防抖函数：防止高频触发请求（如搜索框输入）
 * @param {function} fn - 执行函数
 * @param {number} delay - 延迟时间（ms，默认：500）
 * @returns {function} 防抖后的函数
 */
export const debounce = (fn, delay = 500) => {
  let timer = null
  return (...args) => {
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => {
      fn.apply(this, args)
    }, delay)
  }
}

/**
 * 节流函数：限制函数执行频率（如滚动加载）
 * @param {function} fn - 执行函数
 * @param {number} interval - 间隔时间（ms，默认：1000）
 * @returns {function} 节流后的函数
 */
export const throttle = (fn, interval = 1000) => {
  let lastTime = 0
  return (...args) => {
    const nowTime = Date.now()
    if (nowTime - lastTime >= interval) {
      fn.apply(this, args)
      lastTime = nowTime
    }
  }
}
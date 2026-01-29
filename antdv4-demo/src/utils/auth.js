/**
 * 权限管理工具类
 * 负责token/用户信息的本地存储、权限判断、角色校验
 */

// 存储KEY前缀（避免与其他项目冲突）
const STORAGE_PREFIX = 'antdv4_demo_'
// Token存储KEY
const TOKEN_KEY = `${STORAGE_PREFIX}token`
// 用户信息存储KEY
const USER_INFO_KEY = `${STORAGE_PREFIX}userInfo`
// 权限列表存储KEY
const PERMISSIONS_KEY = `${STORAGE_PREFIX}permissions`

/**
 * 存储Token到localStorage
 * @param {string} token - 登录令牌
 */
export const setToken = (token) => {
  localStorage.setItem(TOKEN_KEY, token)
}

/**
 * 从localStorage获取Token
 * @returns {string} 登录令牌（空字符串表示无）
 */
export const getToken = () => {
  return localStorage.getItem(TOKEN_KEY) || ''
}

/**
 * 从localStorage删除Token
 */
export const removeToken = () => {
  localStorage.removeItem(TOKEN_KEY)
}

/**
 * 存储用户信息到localStorage
 * @param {object} userInfo - 用户信息对象（username/role/nickname等）
 */
export const setUserInfo = (userInfo) => {
  localStorage.setItem(USER_INFO_KEY, JSON.stringify(userInfo || {}))
}

/**
 * 从localStorage获取用户信息
 * @returns {object} 用户信息对象
 */
export const getUserInfo = () => {
  try {
    return JSON.parse(localStorage.getItem(USER_INFO_KEY) || '{}')
  } catch (e) {
    removeUserInfo()
    return {}
  }
}

/**
 * 从localStorage删除用户信息
 */
export const removeUserInfo = () => {
  localStorage.removeItem(USER_INFO_KEY)
}

/**
 * 存储权限列表到localStorage
 * @param {array} permissions - 权限列表（如['user:add', 'user:delete']）
 */
export const setPermissions = (permissions) => {
  localStorage.setItem(PERMISSIONS_KEY, JSON.stringify(permissions || []))
}

/**
 * 从localStorage获取权限列表
 * @returns {array} 权限列表
 */
export const getPermissions = () => {
  try {
    return JSON.parse(localStorage.getItem(PERMISSIONS_KEY) || '[]')
  } catch (e) {
    removePermissions()
    return []
  }
}

/**
 * 从localStorage删除权限列表
 */
export const removePermissions = () => {
  localStorage.removeItem(PERMISSIONS_KEY)
}

/**
 * 清空所有登录相关存储（退出登录时使用）
 */
export const clearAuthStorage = () => {
  removeToken()
  removeUserInfo()
  removePermissions()
}

/**
 * 判断是否登录（存在Token即为登录）
 * @returns {boolean} 是否登录
 */
export const isLogin = () => {
  return !!getToken()
}

/**
 * 判断是否拥有指定角色
 * @param {string|array} role - 角色标识（如'admin'或['admin', 'editor']）
 * @returns {boolean} 是否拥有该角色
 */
export const hasRole = (role) => {
  const userInfo = getUserInfo()
  if (!userInfo?.role) return false
  if (typeof role === 'string') {
    return userInfo.role === role
  }
  if (Array.isArray(role)) {
    return role.includes(userInfo.role)
  }
  return false
}

/**
 * 判断是否拥有指定权限
 * @param {string} permission - 权限标识（如'user:add'）
 * @returns {boolean} 是否拥有该权限
 */
export const hasPermission = (permission) => {
  const permissions = getPermissions()
  if (!permission || !permissions.length) return false
  return permissions.includes(permission)
}

/**
 * 判断是否为超级管理员（admin角色）
 * @returns {boolean} 是否为超级管理员
 */
export const isAdmin = () => {
  return hasRole('admin')
}
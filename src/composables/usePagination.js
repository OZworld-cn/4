/**
 * usePagination - 分页逻辑封装组合式函数
 * 功能：统一管理分页状态和逻辑
 */
import { reactive, computed } from 'vue'

export function usePagination(options = {}) {
  const {
    defaultPage = 1,
    defaultSize = 10,
    defaultTotal = 0
  } = options

  const pagination = reactive({
    page: defaultPage,
    size: defaultSize,
    total: defaultTotal
  })

  // 计算当前页的起始索引
  const startIndex = computed(() => (pagination.page - 1) * pagination.size)

  // 计算当前页的结束索引
  const endIndex = computed(() => Math.min(startIndex.value + pagination.size, pagination.total))

  // 重置分页
  const resetPagination = () => {
    pagination.page = defaultPage
    pagination.size = defaultSize
    pagination.total = defaultTotal
  }

  // 设置总数
  const setTotal = (total) => {
    pagination.total = total
  }

  // 改变页码
  const changePage = (page) => {
    pagination.page = page
  }

  // 改变每页条数
  const changeSize = (size) => {
    pagination.size = size
    pagination.page = 1 // 重置到第一页
  }

  return {
    pagination,
    startIndex,
    endIndex,
    resetPagination,
    setTotal,
    changePage,
    changeSize
  }
}

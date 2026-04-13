/**
 * useTable - 表格逻辑封装组合式函数
 * 功能：统一管理表格数据、选择、排序等
 */
import { ref, reactive } from 'vue'
import { useLoading } from './useLoading'
import { usePagination } from './usePagination'

export function useTable(fetchFn, options = {}) {
  const { immediate = true } = options

  const { loading, withLoading } = useLoading()
  const { pagination, setTotal, resetPagination } = usePagination()

  const tableData = ref([])
  const selectedRows = ref([])
  const searchForm = reactive({})

  // 获取数据
  const fetchData = async (params = {}) => {
    return withLoading(async () => {
      try {
        const res = await fetchFn({
          page: pagination.page,
          size: pagination.size,
          ...searchForm,
          ...params
        })

        tableData.value = res.records || []
        setTotal(res.total || 0)

        return res
      } catch (error) {
        console.error('获取表格数据失败:', error)
        throw error
      }
    })
  }

  // 搜索
  const handleSearch = () => {
    pagination.page = 1
    return fetchData()
  }

  // 重置搜索
  const handleReset = () => {
    Object.keys(searchForm).forEach(key => {
      searchForm[key] = ''
    })
    resetPagination()
    return fetchData()
  }

  // 选择变化
  const handleSelectionChange = (rows) => {
    selectedRows.value = rows
  }

  // 刷新当前页
  const refresh = () => {
    return fetchData()
  }

  // 立即执行
  if (immediate) {
    fetchData()
  }

  return {
    loading,
    tableData,
    selectedRows,
    searchForm,
    pagination,
    fetchData,
    handleSearch,
    handleReset,
    handleSelectionChange,
    refresh
  }
}

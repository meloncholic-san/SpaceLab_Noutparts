export interface SearchProduct {
  id: number
  title: string
  slug: string
  price: number
  image_url: string
}

export interface SearchCategory {
  id: number
  title: string
  slug: string
}

export interface SearchBrand {
  id: number
  title: string
  slug: string
}

export interface SearchHistoryItem {
  title: string
  slug: string
  type: 'product' | 'category' | 'brand'
}

export const useHeaderSearch = () => {
  const search = ref('')
  const loading = ref(false)
  const history = ref<SearchHistoryItem[]>([])

  const products = ref<SearchProduct[]>([])
  const categories = ref<SearchCategory[]>([])
  const brands = ref<SearchBrand[]>([])

  let timeout: NodeJS.Timeout


    onMounted(() => {
    const saved = localStorage.getItem('header-search-history')

        if (saved) {
            history.value = JSON.parse(saved)
        }
    })


    const saveToHistory = (item: SearchHistoryItem) => {
        const filtered = history.value.filter(
            historyItem =>
            !(
                historyItem.slug === item.slug &&
                historyItem.type === item.type
            )
        )

        history.value = [
            item,
            ...filtered,
        ].slice(0, 5)

        localStorage.setItem(
            'header-search-history',
            JSON.stringify(history.value)
        )
    }

    const clearHistory = () => {
        history.value = []

        localStorage.removeItem('header-search-history')
    }

  const fetchSearch = async () => {
    if (search.value.length < 2) {
      products.value = []
      categories.value = []
      brands.value = []
      return
    }

    loading.value = true

    try {
      const data = await $fetch('/api/search/header', {
        params: { q: search.value },
      }) as {
        products: SearchProduct[]
        categories: SearchCategory[]
        brands: SearchBrand[]
      }

      products.value = data.products
      categories.value = data.categories
      brands.value = data.brands
    } catch (error) {
      console.error('Search error:', error)
    } finally {
      loading.value = false
    }
  }

  watch(search, () => {
    clearTimeout(timeout)

    timeout = setTimeout(() => {
      fetchSearch()
    }, 300)
  })

    return {
    search,
    loading,
    products,
    categories,
    brands,

    history,
    saveToHistory,
    clearHistory,
    }   
}
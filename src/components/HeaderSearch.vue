<script setup lang="ts">
const {
  search,
  loading,
  products,
  categories,
  brands,

  history,
  saveToHistory,
  clearHistory,
} = useHeaderSearch()
const isFocused = ref(false)

const searchRef = ref<HTMLElement | null>(null)

const handleOutside = (event: MouseEvent) => {
  const target = event.target as Node

  if (
    searchRef.value &&
    !searchRef.value.contains(target)
  ) {
    isFocused.value = false
  }
}

onMounted(() => {
  window.addEventListener('click', handleOutside)
})

onBeforeUnmount(() => {
  window.removeEventListener('click', handleOutside)
})

const hasResults = computed(() => {
  return (
    products.value.length ||
    categories.value.length ||
    brands.value.length
  )
})

const clearSearch = () => {
  search.value = ''
}
</script>

<template>
  <div
    ref="searchRef"
    class="header-search"
  >
    <form
      class="header__search-form"
      @submit.prevent
    >
      <input
        v-model="search"
        type="text"
        placeholder="Поиск по каталогу..."
        class="header__search-input"
        @focus="isFocused = true"
      >

      <button
        v-if="search.length"
        type="button"
        class="header-search__clear"
        @click="clearSearch"
      >
        ✕
      </button>

      <button
        type="submit"
        class="header__search-btn"
      >
        <SpriteSymbol name="noutparts_header-search" />
      </button>
    </form>

    <!-- DROPDOWN -->
    <Transition name="search-dropdown">
      <div
        v-if="
          isFocused &&
          (
            loading ||
            hasResults
          )
        "
        class="header-search__dropdown"
      >
        <!-- LOADING -->
        <div
          v-if="loading"
          class="header-search__loading"
        >
          <AppLoader size="small" />
        </div>

        <template v-else>
          <!-- CATEGORIES -->
          <div
            v-if="categories.length"
            class="header-search__group header-search__group--categories"
          >
            <!-- <div class="header-search__group-title">
              Категории
            </div> -->

            <NuxtLink
              v-for="category in categories"
              :key="category.id"
              :to="`/catalog/${category.slug}`"
              class="header-search__item"
              @click="saveToHistory({
              title: category.title,
              slug: category.slug,
              type: 'category',
            })"
            >
              <!-- <SpriteSymbol
                name="noutparts_header-dropdown-search"
                class="header-search__item-icon"
              /> -->

              <span>
                {{ category.title }}
              </span>
              <span class="header-search__icon-decoration">

              </span>
            </NuxtLink>
          </div>

          <!-- BRANDS -->
          <div
            v-if="brands.length"
            class="header-search__group header-search__group--brands"
          >
            <!-- <div class="header-search__group-title">
              Бренды
            </div> -->

            <NuxtLink
              v-for="brand in brands"
              :key="brand.id"
              :to="`/catalog/brand/${brand.slug}`"
              class="header-search__item"
              @click="saveToHistory({
              title: brand.title,
              slug: brand.slug,
              type: 'brand',
            })"
            >
              <!-- <SpriteSymbol
                name="noutparts_header-dropdown-search"
                class="header-search__item-icon"
              /> -->

              <span>
                {{ brand.title }}
              </span>
              <span class="header-search__icon-decoration">

              </span>
            </NuxtLink>
          </div>

          <!-- PRODUCTS -->
          <div
            v-if="products.length"
            class="header-search__group  header-search__group--products"
          >
            <div class="header-search__group-title">
              Предложенные варианты
            </div>

            <NuxtLink
              v-for="product in products"
              :key="product.id"
              :to="`/product/${product.slug}`"
              class="header-search__item"
              @click="saveToHistory({
                title: product.title,
                slug: product.slug,
                type: 'product',
              })"
            >
              <SpriteSymbol
                name="noutparts_header-dropdown-search"
                class="header-search__item-icon"
              />

              <span>
                {{ product.title }}
              </span>
            </NuxtLink>
          </div>

          <!-- EMPTY -->
          <div
            v-if="
              !products.length &&
              !categories.length &&
              !brands.length &&
              search.length >= 2
            "
            class="header-search__empty"
          >
            Ничего не найдено
          </div>
          <!-- HISTORY -->
          <div
            v-if="history.length"
            class="header-search__history"
          >
            <div class="header-search__history-top">
              <div class="header-search__group-title">
                История поиска
              </div>

              <button
                class="header-search__history-clear"
                @click="clearHistory"
              >
                Очистить список
              </button>
            </div>

            <NuxtLink
              v-for="item in history"
              :key="`${item.type}-${item.slug}`"
              :to="
                item.type === 'product'
                  ? `/product/${item.slug}`
                  : item.type === 'brand'
                    ? `/catalog/brand/${item.slug}`
                    : `/catalog/${item.slug}`
              "
              class="header-search__item header-search__item--history"
            >
              <SpriteSymbol
                name="noutparts_header-dropdown-refresh"
                class="header-search__item-icon"
              />

              <span>
                {{ item.title }}
              </span>
            </NuxtLink>
          </div>
        </template>
      </div>
    </Transition>
  </div>
</template>
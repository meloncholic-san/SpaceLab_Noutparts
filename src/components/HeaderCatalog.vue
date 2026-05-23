<script setup lang="ts">
import { computed, watch, ref } from 'vue'
import type { CatalogMenuItem } from '~/stores/catalog'

const store = useCatalogMenuStore()
const activeCategory = ref<CatalogMenuItem | null>(null)

watch(
  () => store.menu,
  (menu) => {
    if (menu.length > 0 && !activeCategory.value) {
      const firstItem = menu[0]
      if (firstItem) {
        activeCategory.value = firstItem
      }
    }
  },
  {
    immediate: true
  }
)


const filtersGridClass = computed(() => {
  if (!activeCategory.value) return 'grid-cols-1'

  const count = activeCategory.value.filters.length

  if (count <= 2) return 'grid-cols-2'
  if (count <= 3) return 'grid-cols-3'
  if (count <= 4) return 'grid-cols-4'
  if (count <= 4) return 'grid-cols-5'
  return 'grid-cols-6'
})

const brands = [
 {
    name: "Asus",
    image: "/images/common/noutparts_asus.png",
    href: "/catalog/brand/asus",
  },
  {
    name: "Apple",
    image: "/images/common/noutparts_apple.png",
    href: "/catalog/brand/apple",
  },
  {
    name: "HP",
    image: "/images/common/noutparts_hp.png",
    href: "/catalog/brand/hp",
  },
  {
    name: "Dell",
    image: "/images/common/noutparts_dell.png",
    href: "/catalog/brand/dell",
  },
  {
    name: "Gigabyte",
    image: "/images/common/noutparts_gigabyte.png", 
    href: "/catalog/brand/gigabyte",
  },
  {
    name: "Sony",
    image: "/images/common/noutparts_sony.png",
    href: "/catalog/brand/sony",
  },
  {
    name: "Acer",
    image: "/images/common/noutparts_acer.png",
    href: "/catalog/brand/acer",
  },
  {
    name: "Bell",
    image: "/images/common/noutparts_bell.png",
    href: "/catalog/brand/bell",
  },
  {
    name: "Fujitsu",
    image: "/images/common/noutparts_fujitsu.png",  
    href: "/catalog/brand/fujitsu",
  },
  {
    name: "Lenovo",
    image: "/images/common/noutparts_lenovo.png",
    href: "/catalog/brand/lenovo",
  },
]
</script>

<template>
  <div class="catalog-menu">
    <div class="catalog-manu__wrapper">
      <div class="catalog-menu__content">
        <!-- LEFT SIDEBAR -->
        <aside class="catalog-sidebar">
          <button
            v-for="category in store.menu"
            :key="category.category.id"
            class="catalog-sidebar__item"
            :class="{
              active:
                activeCategory?.category.id === category.category.id
            }"
            @mouseenter="activeCategory = category"
          >
            <span>
              {{ category.category.name }}
            </span>

            <span class="catalog-sidebar__icon">
              
            </span>
          </button>
        </aside>

        <!-- RIGHT CONTENT -->
        <section
          v-if="activeCategory"
          class="header-catalog-content"
        >
          <div
            class="header-catalog-filters"
            :class="filtersGridClass"
          >
            <!-- FILTER -->
            <div
              v-for="filter in activeCategory.filters"
              :key="filter.slug"
              class="header-catalog-filter"
            >
              <!-- TITLE -->
              <!-- <div class="header-catalog-filter__title">
                {{ filter.attribute }}
              </div> -->

              <!-- VALUES -->
              <div class="header-catalog-filter__values">
                <NuxtLink
                  v-for="item in filter.values"
                  :key="item.value"
                  class="header-catalog-filter__link"
                  :to="{
                    path: `/catalog/${activeCategory.category.slug}`,
                    query: {
                      [filter.slug]: item.value
                    }
                  }"
                >
                  <span>
                    {{ item.value }}
                  </span>

                  <span class="header-catalog-filter__count">
                    ({{ item.count }})
                  </span>
                </NuxtLink>
              </div>
            </div>
          </div>
        </section>
      </div>
      <BrandsGrid :brands="brands" gridClass="header-brands"/>
    </div>

  </div>

</template>


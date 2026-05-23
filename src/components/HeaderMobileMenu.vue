<script setup lang="ts">
import scrollLock from 'scroll-lock'

const emit =defineEmits<{
  (e: 'close'): void
}>()

export interface Category {
  id: number
  title: string
  slug: string
}

export interface Brand {
  id: number
  title: string
  slug: string
}

const isCategoriesOpen = ref(false)
const isBrandsOpen = ref(false)
const isCatalogOpen = ref(false)

  
onMounted(() => {
  scrollLock.disablePageScroll()
  window.addEventListener('resize', handleResize)
})

onBeforeUnmount(() => {
  scrollLock.enablePageScroll()
  window.removeEventListener('resize', handleResize)
})

const { data: categories, pending: categoriesPending } = await useFetch<Category[]>(
  '/api/header/categories',
  { lazy: true }
)

const { data: brands, pending: brandsPending } = await useFetch<Brand[]>(
  '/api/header/brands',
  { lazy: true }
)
const isLoading = computed(() => categoriesPending.value || brandsPending.value)

type Language = "ua" | "ru"
const currentLanguage = ref<Language>("ru")

const changeLanguage = (lang: Language) => {
  currentLanguage.value = lang
}

const handleResize = () => {
  emit('close')
}
const links = [
  {
    title: 'О нас',
    href: '/about',
  },
  {
    title: 'Доставка и оплата',
    href: '/delivery',
  },
  {
    title: 'Гарантия',
    href: '/warranty',
  },
  {
    title: 'Контакты',
    href: '/contacts',
  },
]
</script>

<template>
  <div class="mobile-menu-overlay" @click="$emit('close')">
    <div class="mobile-menu" @click.stop>
      <!-- top -->
      <div class="mobile-menu__top">
        <button class="mobile-menu__close" @click="$emit('close')">
          ✕
        </button>

        <div class="mobile-menu__languages">
          <button
            class="mobile-menu__lang-btn"
            :class="{ active: currentLanguage === 'ua' }"
            @click="changeLanguage('ua')"
          >
            Укр
          </button>
          <span>|</span>
          <button
            class="mobile-menu__lang-btn"
            :class="{ active: currentLanguage === 'ru' }"
            @click="changeLanguage('ru')"
          >
            Рус
          </button>
        </div>
      </div>

      <!-- catalog -->
      <div class="mobile-menu__catalog">
        <button class="mobile-menu__accordion" @click="isCatalogOpen = !isCatalogOpen" :class="{ active: isCatalogOpen }">
          <span>КАТАЛОГ</span>
        </button>

        <Transition name="accordion">
          <div v-if="isCatalogOpen" class="mobile-menu__catalog-inner">
            <!-- Категории -->
            <button class="mobile-menu__sub-accordion" @click="isCategoriesOpen = !isCategoriesOpen" :class="{ active: isCategoriesOpen }">
              <span>Категории</span>
            </button>

            <Transition name="accordion">
              <div v-if="isCategoriesOpen" class="mobile-menu__categories">
                <div v-if="categoriesPending">
                  <AppLoader size="small" />
                </div>
                <NuxtLink
                  v-else
                  v-for="category in categories"
                  :key="category.id"
                  :to="`/catalog/${category.slug}`"
                  class="mobile-menu__category"
                >
                  {{ category.title }}
                  <SpriteSymbol name="noutparts_header-menu-enter" />
                </NuxtLink>
              </div>
            </Transition>

            <!-- Бренды -->
            <button class="mobile-menu__sub-accordion" @click="isBrandsOpen = !isBrandsOpen" :class="{ active: isBrandsOpen }">
              <span>Бренды</span>
            </button>

            <Transition name="accordion">
              <div v-if="isBrandsOpen" class="mobile-menu__brands">
                <div v-if="brandsPending">
                  <AppLoader size="small" />
                </div>
                <NuxtLink
                  v-else
                  v-for="brand in brands"
                  :key="brand.id"
                  :to="`/catalog/brand/${brand.slug}`"
                  class="mobile-menu__brand"
                >
                  {{ brand.title }}
                  <SpriteSymbol name="noutparts_header-menu-enter" />
                </NuxtLink>
              </div>
            </Transition>
          </div>
        </Transition>
      </div>

      <!-- nav -->
      <nav class="mobile-menu__nav">
        <NuxtLink
          v-for="link in links"
          :key="link.href"
          :to="link.href"
          class="mobile-menu__nav-link"
        >
          {{ link.title }}
        </NuxtLink>
      </nav>

      <!-- FAVORITES -->
      <NuxtLink
        to="/favorites"
        class="mobile-menu__favorite"
      >
        <div class="mobile-menu__favorite-icon">
          <SpriteSymbol name="noutparts_header-favourite" />
        </div>

        <div class="mobile-menu__favorite-info">
          <span class="mobile-menu__favorite-title">
            Избранное
          </span>

          <span class="mobile-menu__favorite-count">
            ({{ 0 }})
          </span>
        </div>
      </NuxtLink>

      <!-- CONTACTS -->
      <div class="mobile-menu__contacts">
        <p class="mobile-menu__phone-label">
          <!-- Телефон: -->
          <a
            href="tel:+380663888895"
            class="mobile-menu__phone"
          >
            (066) 388-88-95
          </a>
        </p>

        <p class="mobile-menu__work-time">
          С 10:00 до 19:00 Без выходных
        </p>

        <button class="mobile-menu__callback">
          <SpriteSymbol name="noutparts_footer-telephone" />
          <span>Обратный звонок</span>
        </button>
      </div>

      <!-- socials -->
      <div class="mobile-menu__socials">
        <a href="#">
          <SpriteSymbol name="noutparts_header-instagram" />
        </a>
        <a href="#">
          <SpriteSymbol name="noutparts_header-facebook" />
        </a>
      </div>
    </div>
  </div>
</template>
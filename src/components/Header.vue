<script setup lang="ts">
import { computed, ref } from "vue";
import scrollLock from 'scroll-lock';
type NavLink = {
  label: string;
  href: string;
};

type Language = "ua" | "ru";

const topLinks: NavLink[] = [
  { label: "О нас", href: "/about" },
  { label: "Доставка и оплата", href: "/delivery" },
  { label: "Гарантия", href: "/warranty" },
  { label: "Контакты", href: "/contacts" },
];

const currentLanguage = ref<Language>("ru");
const changeLanguage = (lang: Language) => {
  currentLanguage.value = lang;
};


const isCatalogOpen = ref(false)
const catalogRef = ref<HTMLElement | null>(null)
onMounted(() => {
  window.addEventListener('click', handleOutside)
})

onBeforeUnmount(() => {
  window.removeEventListener('click', handleOutside)
})

const handleOutside = (event: MouseEvent) => {
  const target = event.target as Node

  if (
    catalogRef.value &&
    !catalogRef.value.contains(target)
  ) {
    isCatalogOpen.value = false
  }
}
watch(isCatalogOpen, (value) => {
  if (value) {
    scrollLock.disablePageScroll()
  } else {
    scrollLock.enablePageScroll()
  }
})
onBeforeUnmount(() => {
  scrollLock.enablePageScroll()
})
</script>

<template>
  <header class="header">
    <!-- TOP BAR -->
    <div class="header__top">
      <div class="container header__top-container">
        <nav class="header__nav">
          <NuxtLink
            v-for="link in topLinks"
            :key="link.href"
            :to="link.href"
            class="header__nav-link"
          >
            {{ link.label }}
          </NuxtLink>
        </nav>

        <div class="header__top-right">
          <div class="header__phone-wrapper">
            <SpriteSymbol name="noutparts_header-telephone" />
            <div class="header__phone-content">
              <a
                href="tel:+380663888895"
                class="header__phone"
              >
                (066) 388-88-95
              </a>
              <button class="header__callback">
                Обратный звонок
              </button>
            </div>

          </div>


          <div class="header__languages">
            <button
              class="header__lang-btn"
              :class="{ active: currentLanguage === 'ua' }"
              @click="changeLanguage('ua')"
            >
              Укр
            </button>
            <span>|</span>
            <button
              class="header__lang-btn"
              :class="{ active: currentLanguage === 'ru' }"
              @click="changeLanguage('ru')"
            >
              Рус
            </button>
          </div>

          <div class="header__socials">
            <a
              href="https://www.instagram.com/noutparts"
              target="_blank"
              class="header__social-link"
            >
              <SpriteSymbol name="noutparts_header-instagram" />
            </a>
            <a
              href="https://www.facebook.com/noutparts"
              target="_blank"
              class="header__social-link"
            >
              <SpriteSymbol name="noutparts_header-facebook" />
            </a>
          </div>
        </div>
      </div>
    </div>

    <!-- MAIN HEADER -->
    <div class="header__main" :class="{ active: isCatalogOpen }">
      <div class="container header__main-container">
        <!-- LOGO -->
        <NuxtLink
          to="/"
          class="header__logo"
        >
          <span class="header__logo--first">N<span class="header__logo--accent">O</span>U <span class="header__logo--t">T</span></span><span class="header__logo--last">PARTS</span>
        </NuxtLink>

        <!-- CATALOG BUTTON -->
        <div class="header__catalog">
          <button
            class="header__catalog-btn"
            :class="{ active: isCatalogOpen }"
            @click="isCatalogOpen = !isCatalogOpen"
          >
            <span>Каталог</span>

            <SpriteSymbol name="noutparts_header-catalogue" />
          </button>
        </div>

        <!-- SEARCH -->
        <!-- <form class="header__search">
          <input
            type="text"
            placeholder="Поиск по каталогу..."
            class="header__search-input"
          />

          <button
            type="submit"
            class="header__search-btn"
          >
            <SpriteSymbol name="noutparts_header-search" />
          </button>
        </form> -->
        <HeaderSearch />

        <!-- ACTIONS -->
        <div class="header__actions header__actions--favorites">
          <!-- FAVORITES -->
          <NuxtLink
            to="/favorites"
            class="header__action"
          >
            <div class="header__icon header__icon--favourite">
              <SpriteSymbol name="noutparts_header-favourite" />
            </div>

            <div class="header__action-info header__action-info--favorites">
              <span class="header__action-title">
                Избранное
              </span>

              <span class="header__action-count">
                ({{ 0 }})
              </span>
            </div>
          </NuxtLink>

          <!-- CART -->
          <NuxtLink
            to="/cart"
            class="header__action header__action--cart"
          >
            <div class="header__icon header__icon--cart">
              <SpriteSymbol name="noutparts_header-cart" />
            </div>

            <div class="header__action-info">
              <span class="header__action-title">
                Корзина
              </span>

              <span class="header__action-price">
                {{ 0 }} грн
              </span>
            </div>
          </NuxtLink>
        </div>
      </div>
    </div>
  </header>
  <Transition name="catalog-dropdown">
  <HeaderCatalog
    v-if="isCatalogOpen"
    class="header__catalog-dropdown"
  />
</Transition>
</template>

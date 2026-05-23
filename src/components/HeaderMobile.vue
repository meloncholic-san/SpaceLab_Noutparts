<script setup lang="ts">
defineEmits<{
  (e: 'open-menu'): void
}>()
</script>

<template>
  <div class="mobile-header">
    <div class="mobile-header__top">
      <!-- burger -->
      <button
        class="mobile-header__burger"
        @click="$emit('open-menu')"
      >
        <span class="mobile-header__burger-span mobile-header__burger-span--first"></span>
        <span class="mobile-header__burger-span mobile-header__burger-span--second"></span>
        <span class="mobile-header__burger-span mobile-header__burger-span--third"></span>
      </button>

      <!-- logo -->
      <NuxtLink
        to="/"
        class="mobile-header__logo"
      >
        <span class="mobile-header__logo--top">
          N<span class="mobile-header__logo--accent">O</span>U <span class="mobile-header__logo--t">T</span>
        </span>

        <span class="mobile-header__logo--bottom">
          PARTS
        </span>
      </NuxtLink>

      <!-- cart -->
      <NuxtLink
        to="/cart"
        class="mobile-header__cart"
      >
        <SpriteSymbol name="noutparts_header-cart" />

        <span class="mobile-header__cart-count">
          2
        </span>
      </NuxtLink>
    </div>

    <!-- search -->
    <div class="mobile-header__search">
      <HeaderSearch />
    </div>
  </div>
</template>
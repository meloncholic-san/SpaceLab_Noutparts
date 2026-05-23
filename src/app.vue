<script setup lang="ts">
import Header from "~/components/Header.vue";
import HeaderMobile from "~/components/HeaderMobile.vue";
import HeaderMobileMenu from "~/components/HeaderMobileMenu.vue";
import "~/scss/styles.scss";
import { ref } from 'vue';

const isMobileMenuOpen = ref(false);

const store = useCatalogMenuStore();
await callOnce(() => store.fetchMenu());
</script>

<template>
  <div>
    <Header />
    <HeaderMobile @open-menu="isMobileMenuOpen = true" />
    <Transition name="mobile-menu">
      <HeaderMobileMenu
        v-if="isMobileMenuOpen"
        @close="isMobileMenuOpen = false"
      />
    </Transition>
    <NuxtPage />
    <Footer />
  </div>
</template>

<style scoped>
.mobile-menu-enter-active,
.mobile-menu-leave-active {
  transition: all 0.3s ease;
}

.mobile-menu-enter-from,
.mobile-menu-leave-to {
  opacity: 0;
  transform: translateX(-100%);
}

.mobile-menu-enter-to,
.mobile-menu-leave-from {
  opacity: 1;
  transform: translateX(0);
}
</style>
<script setup lang="ts">
type TabType =
  | "new"
  | "popular"
  | "discount";

const modelValue =
  defineModel<TabType>({
    required: true,
  });

const tabs = [
  {
    label: "Новые поступления",
    value: "new",
    icon: "noutparts_mainproducts-lighting"
  },
  {
    label: "Хиты продаж",
    value: "popular",
    icon: "noutparts_mainproducts-fire"

  },
  {
    label: "Скидки",
    value: "discount",
    icon: "noutparts_mainproducts-discount"
  },
] as const;
</script>

<template>
  <div class="main-products-tabs">
    <button
      v-for="tab in tabs"
      :key="tab.value"
      class="main-products-tabs__button"
      :class="{ active: modelValue === tab.value }"
      @click="modelValue = tab.value"
    >
      <SpriteSymbol :name="tab.icon as any" :class="`main-products-tabs__button-svg ${tab.value}`" />
      {{ tab.label }}
    </button>
  </div>
</template>
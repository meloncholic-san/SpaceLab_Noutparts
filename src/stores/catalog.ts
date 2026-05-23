// stores/catalogMenu.ts
import { defineStore } from 'pinia'

export type FilterValue = {
  value: string;
  count: number;
}

export type Filter = {
  attribute: string;
  slug: string;
  values: FilterValue[];
}

export type CatalogMenuItem = {
  category: {
    id: number;
    name: string;
    slug: string;
  };
  filters: Filter[];
}

export const useCatalogMenuStore = defineStore('catalog-menu', {
  state: () => ({
    menu: [] as CatalogMenuItem[],
    loading: false as boolean
  }),

  actions: {
    async fetchMenu() {
      if (this.menu.length) return

      this.loading = true

      try {
        this.menu = await $fetch<CatalogMenuItem[]>('/api/catalog/menu')
      } catch (error) {
        console.error('Error fetching menu:', error)
      } finally {
        this.loading = false
      }
    }
  }
})
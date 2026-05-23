import { defineStore } from 'pinia'

export const useMainStore = defineStore('main', {
  state: () => ({
    counter: 0,
    loading: false,
  }),

  getters: {
    doubleCounter: (state) => state.counter * 2,
  },

  actions: {
    increment() {
      this.counter++
    },

    decrement() {
      this.counter--
    },

    setLoading(value: boolean) {
      this.loading = value
    },
  },
})

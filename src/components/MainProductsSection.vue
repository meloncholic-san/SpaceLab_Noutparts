<script setup lang="ts">
type TabType = "new" | "popular" | "discount";

const activeTab = ref<TabType>("new");
const supabase = useSupabaseClient();

const products = ref<any[]>([]);
const isLoading = ref(false);
const hasMore = ref(true);
const currentPage = ref(1);
const ITEMS_PER_PAGE = 8;

const fetchProducts = async (isLoadMore = false) => {
  if (isLoading.value) return;
  if (!isLoadMore && !hasMore.value) return;

  isLoading.value = true;

  try {
    let query = supabase
      .from("products")
      .select("*", { count: "exact" })
      .eq("is_active", true);

    if (activeTab.value === "new") {
      query = query.order("created_at", { ascending: false });
    }

    if (activeTab.value === "popular") {
      query = query.order("sold", { ascending: false });
    }

    if (activeTab.value === "discount") {
      query = query.not("discount", "is", null);
    }

    const from = (currentPage.value - 1) * ITEMS_PER_PAGE;
    const to = from + ITEMS_PER_PAGE - 1;
    
    query = query.range(from, to).limit(ITEMS_PER_PAGE);

    const { data, error, count } = await query;

    if (error) throw error;

    if (isLoadMore) {
      products.value = [...products.value, ...(data || [])];
    } else {
      products.value = data || [];
    }

    hasMore.value = (products.value.length || 0) < (count || 0);
    
  } catch (error) {
    console.error("Error fetching products:", error);
  } finally {
    isLoading.value = false;
  }
};

const loadMore = async () => {
  if (isLoading.value || !hasMore.value) return;
  
  currentPage.value++;
  await fetchProducts(true);
};

const resetAndFetch = async () => {
  currentPage.value = 1;
  hasMore.value = true;
  products.value = [];
  await fetchProducts(false);
};

watch(activeTab, resetAndFetch, { immediate: true });
</script>

<template>
  <section class="main-products">
    <MainProductsTabs v-model="activeTab" />

    <MainProductsGrid :products="products" />

    <button 
      v-if="hasMore"
      class="main-products__more"
      :disabled="isLoading"
      @click="loadMore"
    >
    <!-- <AppLoader size="large"/>  -->
      <span class="main-products__more-text" v-if="!isLoading">Посмотреть ещё</span>
      <span v-else><AppLoader size="large" className="main-products__loader" /></span>
    </button>
    
    <p v-else-if="products.length > 0" class="main-products__end">
      Вы просмотрели все товары
    </p>
  </section>
</template>
import { serverSupabaseClient } from '#supabase/server'

export default defineEventHandler(async (event) => {
  const query = getQuery(event)

  const search = String(query.q || '').trim()

  if (!search || search.length < 2) {
    return {
      products: [],
      categories: [],
      brands: [],
    }
  }

  const supabase = await serverSupabaseClient(event)

  // PRODUCTS
  const { data: products } = await supabase
    .from('products')
    .select(`
      id,
      title,
      slug
    `)
    .ilike('title', `%${search}%`)
    .limit(5)

  // CATEGORIES
  const { data: categories } = await supabase
    .from('categories')
    .select(`
      id,
      title,
      slug
    `)
    .ilike('title', `%${search}%`)
    .limit(3)

  // BRANDS
  const { data: brands } = await supabase
    .from('brands')
    .select(`
      id,
      title,
      slug
    `)
    .ilike('title', `%${search}%`)
    .limit(3)

  return {
    products: products || [],
    categories: categories || [],
    brands: brands || [],
  }
})
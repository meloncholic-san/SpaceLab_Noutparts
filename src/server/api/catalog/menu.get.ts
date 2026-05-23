import { serverSupabaseClient } from '#supabase/server'

type Category = {
  id: number
  title: string
  slug: string
}

type Attribute = {
  id: number
  title: string
  slug: string
}

type CategoryAttribute = {
  attribute_id: number
  attributes: Attribute | Attribute[]
}

type Product = {
  id: number
}

type ProductAttributeValue = {
  value: string
}

type FilterValue = {
  value: string
  count: number
}

type Filter = {
  attribute: string
  slug: string
  values: FilterValue[]
}

type CatalogMenuItem = {
  category: {
    id: number
    name: string
    slug: string
  }

  filters: Filter[]
}


export default defineEventHandler(
  async (event): Promise<CatalogMenuItem[]> => {
    const supabase = await serverSupabaseClient(event)

    const { data: categories, error: categoriesError } =
      await supabase
        .from('categories')
        .select('id, title, slug')
        .order('id')

    if (categoriesError) {
      throw createError({
        statusCode: 500,
        message: categoriesError.message
      })
    }

    if (!categories?.length) {
      return []
    }

    const menu: CatalogMenuItem[] = []


    for (const category of categories as Category[]) {

      const { data: products, error: productsError } =
        await supabase
          .from('products')
          .select('id')
          .eq('category_id', category.id)
          .eq('is_active', true)

      if (productsError) {
        console.error(productsError)
        continue
      }

      const productIds = (products || []).map(
        (product: Product) => product.id
      )

      if (!productIds.length) {
        menu.push({
          category: {
            id: category.id,
            name: category.title,
            slug: category.slug
          },

          filters: []
        })

        continue
      }


      const {
        data: categoryAttributes,
        error: attributesError
      } = await supabase
        .from('categories_attributes')
        .select(`
          attribute_id,
          attributes (
            id,
            title,
            slug
          )
        `)
        .eq('category_id', category.id)

      if (attributesError) {
        console.error(attributesError)

        menu.push({
          category: {
            id: category.id,
            name: category.title,
            slug: category.slug
          },

          filters: []
        })

        continue
      }

      const filters: Filter[] = []


      for (const item of (categoryAttributes ||
        []) as CategoryAttribute[]) {
        const attribute = Array.isArray(item.attributes)
          ? item.attributes[0]
          : item.attributes

        if (!attribute) continue


        const {
          data: values,
          error: valuesError
        } = await supabase
          .from('product_attribute_values')
          .select('value')
          .eq('attribute_id', attribute.id)
          .in('product_id', productIds)

        if (valuesError) {
          console.error(valuesError)
          continue
        }


        const grouped: Record<string, number> = {}

        for (const row of (values ||
          []) as ProductAttributeValue[]) {
          if (!row.value) continue

          const normalizedValue = row.value.trim()

          if (!normalizedValue) continue

          grouped[normalizedValue] =
            (grouped[normalizedValue] || 0) + 1
        }


        const filterValues: FilterValue[] =
          Object.entries(grouped)
            .map(([value, count]) => ({
              value,
              count
            }))
            .sort((a, b) => b.count - a.count)

        if (filterValues.length) {
          filters.push({
            attribute: attribute.title,
            slug: attribute.slug,
            values: filterValues
          })
        }
      }


      filters.sort((a, b) =>
        a.attribute.localeCompare(b.attribute)
      )

      menu.push({
        category: {
          id: category.id,
          name: category.title,
          slug: category.slug
        },

        filters
      })
    }

    return menu
  }
)
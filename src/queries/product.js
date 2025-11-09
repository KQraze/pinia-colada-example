import { defineMutation, defineQuery, useMutation, useQuery, useQueryCache } from '@pinia/colada'
import { computed } from 'vue'
import { productService } from '@/services/product.js'

/** defineQuery и defineMutation позволяют создавать хуки с преднастроенными параметрами, для удобного повторного использования в компонентах. */

/** Ключи вынесены для ре-использования */
export const PRODUCT_QUERY_KEYS = {
  all: ['products'],
  one: (id) => [...PRODUCT_QUERY_KEYS.all, id],
}

/**
 * Хук для получения списка всех продуктов.
 * Использует productService.getAll и кэширует результат по ключу ['products'].
 */
export const useProducts = defineQuery({
  key: PRODUCT_QUERY_KEYS.all,
  query: productService.getAll,
})

/**
 * Хук для получения последнего продукта по id.
 */
export const useLastProduct = defineQuery(() => {
  /** Использование query-in-query */
  const { data: products } = useProducts()

  const lastProductId = computed(() => products.value?.at(-1).id ?? 0)

  return useQuery({
    key: () => PRODUCT_QUERY_KEYS.one(lastProductId.value),
    enabled: () => !!lastProductId.value,
    query: () => productService.getOne(lastProductId.value),
  })
})

/**
 * Хук для создания нового продукта.
 * После успешного создания инвалидирует кэш списка продуктов для актуализации данных.
 */
export const useCreateProduct = defineMutation(() => {
  const queryCache = useQueryCache();

  return useMutation({
    mutation: productService.create,
    onSuccess: async () => {
      await queryCache.invalidateQueries({ key: PRODUCT_QUERY_KEYS.all })
    },
  })
})

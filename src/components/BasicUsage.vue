<script setup>
import { useMutation, useQuery, useQueryCache } from '@pinia/colada'
import { api } from '@/utils/api.js'
import { ProductList } from '@/components'
import { ref } from 'vue'

/** Глобальный кэш запросов хранится в useQueryCache */
const queryCache = useQueryCache()

const productId = ref(0)

/** Хук для получения одного продукта по id */
const { data: post } = useQuery({
  /** Составной ключ, если мы инвалидируем basic-products, то этот запрос также будет актуализирован */
  key: () => ['basic-products', productId.value],
  /** enabled - условие, если true, то запрос будет выполнен, иначе ожидает изменения на true. работает как computed */
  enabled: () => !!productId.value,
  /** Функция запроса */
  query: () => api.get(`products/${productId.value}`).then((res) => res.data),
})

/** useQuery - хук для ПОЛУЧЕНИЯ данных
 * data - данные запроса
 * isPending - состояние загрузки (true, если запрос выполняется впервые)
 * isLoading - состояние загрузки (true, если запрос выполняется повторно, после инвалидации кэша)
 * */
const {
  data: posts,
  isPending,
  isLoading,
} = useQuery({
  /** Ключ (может быть составным) */
  key: ['basic-products'],
  /** Функция запроса */
  query: async () => {
    const products = await api.get('products').then((res) => res.data)
    /** Получаем последний id */
    productId.value = (products ?? []).at(-1).id ?? 0
    return products
  },
})

/** useMutation - хук для ИЗМЕНЕНИЯ данных (создание, обновление, удаление)
 * mutateAsync - функция для выполнения мутации, возвращает промисc (аналог mutate, но с поддержкой async/await)
 * isLoading - состояние загрузки (true, если мутация выполняется)
 * */
const { mutateAsync: createProduct, isLoading: isLoadingCreating } = useMutation({
  /** Функция запроса */
  mutation: (body) => api.post('products', body),
  /** Хук вызывается при успешном выполнении мутации */
  onSuccess: async () => {
    await queryCache.invalidateQueries({
      key: ['basic-products'],
    })
  },
  onSettled: () => {
    // логика, которая выполняется в любом случае после выполнения мутации
  },
  onError: () => [
    // логика, которая выполняется в случае ошибки
  ],
})

const handleCreateProduct = () => {
  const newProduct = {
    title: `Продукт ${posts.value.length + 1}/${Math.floor(Math.random() * 1000)}`,
    description: 'Описание нового продукта',
    price: 10,
    categoryId: 1,
    images: ['https://placehold.co/600x400'],
  }
  createProduct(newProduct)
}
</script>

<template>
  <div class="usage">
    <h2>Компонент, отображающий базовое использование Pinia Colada</h2>
    <template v-if="isPending">
      <p>Загрузка...</p>
    </template>
    <template v-else>
      <p v-if="post">Последний продукт - {{ post.title }}</p>
      <p>Отображено {{ posts?.length }} продуктов.</p>
      <button
        @click="handleCreateProduct"
        :disabled="isLoadingCreating || isLoading"
        class="button-primary"
      >
        Создать продукт
      </button>
      <ProductList v-if="posts" :posts="posts" />
    </template>
  </div>
</template>

<style scoped></style>

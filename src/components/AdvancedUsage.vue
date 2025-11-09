<script setup>
import { ProductList } from '@/components'
import { useCreateProduct, useLastProduct, useProducts } from '@/queries/product.js'

const { data: posts, isLoading, isPending } = useProducts()
const { data: post } = useLastProduct()
const { mutateAsync: createProduct, isLoading: isLoadingCreating } = useCreateProduct()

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
    <h2>Компонент, отображающий продвинутое использование Pinia Colada</h2>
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

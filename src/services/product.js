import { api } from '@/utils/api.js'

/** Описываем все методы, реализуемые для продуктов */
export const productService = {
  getAll: () => api.get('products').then((res) => res.data),
  getOne: (id) => api.get(`products/${id}`).then((res) => res.data),
  create: (data) => api.post('products', data).then((res) => res.data),
}

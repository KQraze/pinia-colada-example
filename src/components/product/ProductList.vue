<script setup>
defineProps({
  posts: {
    type: Array,
    required: true
  }
})
</script>

<template>
  <section class="post__list">
    <article v-for="post in posts" :key="post.id" class="post__item">
      <h3>{{ post.id }}. {{ post.title }}</h3>
      <p>{{ post.description }}</p>
    </article>
  </section>
</template>

<style scoped>
.post__list {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.5rem;
}

.post__item {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  padding: 1rem;
}
</style>

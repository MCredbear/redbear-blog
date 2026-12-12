<template>
  <UPage class="min-h-screen" :ui="{ root: 'lg:gap-0' }">
    <template #left>
      <div />
    </template>
    <template #right>
      <div />
    </template>
    <UPageBody class="px-4">
      <UCard class="bg-(--ui-bg)/75 backdrop-blur">
        <UPageHeader title="标签" :headline="`数量: ${tags.length}`" />
      </UCard>
      <UCard class="bg-(--ui-bg)/75 backdrop-blur">
        <!-- <UButton v-for="(tag, index) in tags" :key="index" :label="tag" :to="`/tag/${tag}`" color="secondary"
          variant="link" /> -->
        <div class="flex flex-wrap gap-2">
          <UButton v-for="tag in tagCloud" :key="tag.name" :to="`/tag/${tag.name}`" color="secondary" variant="link"
            class="rounded-full" :style="tag.style">
            <span class="align-middle">{{ tag.name }}</span>
            <span class="ml-1 text-xs opacity-70 align-middle">({{ tag.count }})</span>
          </UButton>
        </div>
      </UCard>
    </UPageBody>
  </UPage>
</template>

<script setup>

const { data: tags } = await useAsyncData('tags:tags', async () => {
  const articles = await queryCollection('article').select('meta').all()

  const counter = new Map()

  for (const a of articles) {
    for (const t of (a.meta.tags ?? [])) {
      counter.set(t, (counter.get(t) || 0) + 1)
    }
  }

  const list = Array.from(counter.entries()).map(([name, count]) => ({ name, count }))

  list.sort((a, b) => b.count - a.count)

  return list
})

const tagCloud = computed(() => {
  const list = tags.value ?? []
  if (!list.length) return []

  const counts = list.map(t => t.count)
  const min = Math.min(...counts)
  const max = Math.max(...counts)

  const minSize = 16
  const maxSize = 36

  const scale = (c) => {
    if (max === min) return (minSize + maxSize) / 2
    return minSize + ((c - min) / (max - min)) * (maxSize - minSize)
  }

  const alpha = (c) => {
    if (max === min) return 1
    return 0.55 + ((c - min) / (max - min)) * (1 - 0.55)
  }

  return list.map(t => ({
    ...t,
    style: {
      fontSize: `${scale(t.count)}px`,
      opacity: alpha(t.count)
    }
  }))
})
</script>
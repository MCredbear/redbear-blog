<template>
    <UPage class="min-h-screen" :ui="{ root: 'lg:gap-0' }">
        <template #left>
            <div />
        </template>
        <template #right>
            <div />
        </template>
        <UPageBody class="px-4">
            <UBlogPosts orientation="vertical" class="gap-4 lg:gap-y-8">
                <UBlogPost class="bg-(--ui-bg)/75 hover:bg-elevated backdrop-blur" v-for="article in articles"
                    :key="article.id" :date="article.date" :title="article.title" :description="article.description"
                    :to="article.path" :badge="article.meta.categories.join(' & ')" target="_blank" />
            </UBlogPosts>
        </UPageBody>
    </UPage>
</template>

<script setup>
const slug = useRoute().params.slug

const { data: articles } = await useAsyncData(`category/${slug}:articles`, async () => {
    let queryResult = await queryCollection('article').order("date", "DESC").select('title', 'description', 'date', 'meta', 'path').all();

    queryResult = queryResult.filter(article => article.meta.categories.includes(slug));

    return queryResult;
})

watch(() => useRoute().fullPath, () => {
    location.reload();
});
</script>
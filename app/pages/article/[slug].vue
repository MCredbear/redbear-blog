<template>
  <UPage class="min-h-screen" :ui="{root: 'lg:gap-0'}">
    <template #left><UPageAside /></template>
    <template #right>
      <UPageAside class="bg-transparent lg:m-0 lg:px-6.5">
        <UCard v-if="markdown.body.toc.links.length > 0" class="bg-(--ui-bg)/75 backdrop-blur">
          <!-- <UContentNavigation :navigation="sideNavigation" highlight highlight-color="primary" color="primary"
            variant="pill" /> -->
          <UContentToc title="目录" :links="markdown.body.toc.links"
            class="bg-transparent backdrop-blur-none px-0 sm:px-0 mx-0 sm:mx-0"
            :ui="{ container: 'pt-0 sm:pt-0 pb-0 sm:pb-0 lg:py-0' }" />
        </UCard>
      </UPageAside>
    </template>
    <UPageBody class="px-4">
      <!-- <UCard class="bg-(--ui-bg)/75 backdrop-blur"> -->
        <ContentRenderer class="prose prose-zinc dark:prose-invert max-w-screen" :value="markdown" />
      <!-- </UCard> -->
    </UPageBody>
  </UPage>
</template>


<script setup>
const slug = useRoute().params.slug

// const sideNavigation = ref([]);

const { data: markdown } = await useAsyncData(`article/${slug}:markdown`, async () => {
  const result = await queryCollection('article').path(`article/${slug}`).first();
  
  // function convertNode(node) {
  //   const result = {
  //     title: node.text,
  //     path: `#${node.id}`
  //   };

  //   if (node.children && node.children.length > 0) {
  //     result.children = node.children.map(convertNode);
  //   }

  //   return result;
  // };

  // sideNavigation.value = result.body.toc.links.map(convertNode);

  return result;
})


</script>

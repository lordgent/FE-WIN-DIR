<template>
  <div>
    <div
      class="p-4 bg-[#2d2d2d] flex items-center gap-2 rounded-md shadow hover:bg-[#3a3a3a] cursor-pointer transition"
      :class="{ 'bg-[#3a3a3a]': folder.id === activeFolderId }"
      @click="select(folder)"
    >
      <img src="/icons/Folder.svg" class="h-6" />
      <div class="truncate text-sm">{{ folder.name }}</div>
      <button
        v-if="folder.children?.length"
        class="ml-auto text-gray-400 hover:text-gray-200"
        @click.stop="toggle"
      >
      </button>
    </div>


  </div>
</template>

<script setup>
import { ref } from 'vue';

const props = defineProps({
  folder: Object,
  activeFolderId: Number
});

const emit = defineEmits(['select']);
const open = ref(true);

function toggle() {
  open.value = !open.value;
}

function select(folder) {
  emit('select', folder);
}
</script>

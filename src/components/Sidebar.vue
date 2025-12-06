<template>
  <aside class="h-screen p-3 flex flex-col bg-[#252526] text-gray-200">
    <button
      class="mb-4 bg-blue-600 flex gap-2 items-center justify-center text-white p-2 rounded hover:bg-blue-700 transition"
      @click="openModal = true">
      <img src="/icons/folder-add.svg" alt="icon-folder-add" />
      <p>New</p>
    </button>

    <div class="flex-1 overflow-y-auto space-y-1">
      <div v-for="item in items" :key="item.id"
        class="p-2 flex gap-2 items-center rounded cursor-pointer hover:bg-[#3a3a3a] transition"
        @click="selectFolder(item)">
        <img src="/icons/Folder.svg" class="h-6" alt="icon-folder" />
        {{ item.name }}
      </div>
    </div>

    <div v-if="openModal" class="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
      <div class="bg-white rounded-xl shadow-xl w-[380px] p-6 animate-fadeIn border border-gray-200">
        <div class="flex items-center justify-between mb-5">
          <h2 class="text-lg font-semibold text-gray-800">Buat Folder Baru</h2>
          <button @click="closeModal" class="text-gray-500 hover:text-gray-800 transition">
            ✕
          </button>
        </div>

        <div>
          <label class="block font-medium mb-1 text-gray-700">Name</label>
          <input type="text" v-model="name" placeholder="new folder"
            class="w-full border rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 focus:outline-none text-black" />
        </div>

        <div class="mt-6 flex justify-end gap-3">
          <button class="px-4 py-2 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 transition"
            @click="closeModal">
            Cancel
          </button>

          <button class="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition disabled:bg-blue-300"
            :disabled="loading" @click="createFolder">
            {{ loading ? "Menyimpan..." : "Simpan" }}
          </button>
        </div>
      </div>
    </div>
  </aside>
</template>
<script setup>
import { ref } from "vue";

const props = defineProps({
  items: Array
});

const emit = defineEmits(["select", "created"]);

const openModal = ref(false);
const name = ref("");
const loading = ref(false);

function selectFolder(item) {
  emit("select", item);
}

function closeModal() {
  name.value = "";
  openModal.value = false;
}

async function createFolder() {
  if (!name.value.trim()) {
    alert("Nama folder tidak boleh kosong");
    return;
  }

  loading.value = true;

  try {
    const res = await fetch("http://localhost:5000/api/folders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: name.value,
        parent_id: null,
      }),
    });

    if (!res.ok) throw new Error("Gagal create folder");

    emit("created");
    closeModal();
  } catch (err) {
    console.error(err);
  } finally {
    loading.value = false;
  }
}
</script>



<style scoped>
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(8px) scale(0.98);
  }

  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

.animate-fadeIn {
  animation: fadeIn 0.25s ease-out;
}
</style>

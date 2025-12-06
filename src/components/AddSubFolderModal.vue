<template>
  <div
    v-if="open"
    class="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50"
  >
    <div
      class="bg-white rounded-xl shadow-xl w-[380px] p-6 animate-fadeIn border border-gray-200"
    >
      <div class="flex items-center justify-between mb-5">
        <h2 class="text-lg font-semibold text-gray-800">Buat Folder Baru</h2>
        <button
          @click="close"
          class="text-gray-500 hover:text-gray-800 transition"
        >
          ✕
        </button>
      </div>

      <div>
        <label class="block font-medium mb-1 text-gray-700">
          Name
        </label>
        <input
          type="text"
          v-model="name"
          placeholder="new folder"
          class="w-full border rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 focus:outline-none"
        />
      </div>

      <!-- Actions -->
      <div class="mt-6 flex justify-end gap-3">
        <button
          class="px-4 py-2 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 transition"
          @click="close"
        >
          Cancel
        </button>

        <button
          class="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition disabled:bg-blue-300"
          :disabled="loading"
          @click="createFolder"
        >
          {{ loading ? "Menyimpan..." : "Simpan" }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRoute } from "vue-router";

const props = defineProps({
  open: Boolean,
  parentId: Number, 
});

const emit = defineEmits(["close", "created"]);

const name = ref("");
const loading = ref(false);
const route = useRoute()
const parentId = route.query.parent_id ? parseInt(route.query.parent_id) : null;

async function createFolder() {
  if (!name.value.trim()) {
    alert("Nama folder tidak boleh kosong.");
    return;
  }

  loading.value = true;

  try {
    const res = await fetch("http://localhost:5000/api/folders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: name.value,
        parent_id: parentId || null,
      }),
    });

    if (!res.ok) throw new Error("Gagal membuat folder");

    emit("created");
    emit("close");
    name.value = "";
  } catch (err) {
    console.error(err);
    alert("Gagal membuat folder");
  } finally {
    loading.value = false;
  }
}

function close() {
  name.value = "";
  emit("close");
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

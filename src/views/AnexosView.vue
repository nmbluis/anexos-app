<template>
  <div class="min-h-screen bg-gray-50">
    <div class="max-w-5xl mx-auto p-6">
      <h1 class="text-3xl font-bold mb-6 text-gray-800">
        Gestión de Anexos
      </h1>

      
      <input
        v-model="search"
        @input="handleSearch"
        placeholder="Buscar..."
        class="border border-gray-300 p-2 rounded w-full mb-4 focus:outline-none focus:ring focus:ring-blue-300"
      />


      <button
        @click="openCreate"
        class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded mb-4 shadow-sm"
        :disabled="loading"
      >
        Crear Anexo
      </button>


      <div
        v-if="loading"
        class="overflow-x-auto bg-white rounded shadow min-h-[150px] flex items-center justify-center"
      >
        <p class="text-gray-500">Cargando anexos...</p>
      </div>

 
      <div v-else class="overflow-x-auto bg-white rounded shadow">
        <table class="w-full border-collapse">
          <thead class="bg-gray-100">
            <tr>
              <th class="border p-2 text-left">Código</th>
              <th class="border p-2 text-left">Nombre</th>
              <th class="border p-2 text-center">Líneas</th>
              <th class="border p-2 text-center">Acciones</th>
            </tr>
          </thead>

          <tbody>
            <tr v-for="a in annexes" :key="a.id" class="hover:bg-gray-50">
              <td class="border p-2">{{ a.code }}</td>
              <td class="border p-2">{{ a.name }}</td>
              <td class="border p-2 text-center">
                {{ a.totalAccounts ?? a.accounts?.length ?? 0 }}
              </td>

              <td class="border p-2 text-center space-x-3">
                <button class="text-blue-600" @click="openEdit(a)">
                  Editar
                </button>

                <button class="text-red-600" @click="remove(a.id)">
                  Eliminar
                </button>

                <button class="text-green-600" @click="openReport(a.id)">
                  Reporte
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>


      <div class="mt-4 flex gap-2">
        <button
          @click="prevPage"
          :disabled="page === 1 || loading"
          class="px-3 py-1 border rounded disabled:opacity-50"
        >
          Anterior
        </button>

        <button
          @click="nextPage"
          :disabled="loading"
          class="px-3 py-1 border rounded disabled:opacity-50"
        >
          Siguiente
        </button>
      </div>
    </div>


    <AnexoModal
      v-if="showModal"
      :editData="editData"
      @close="closeModal"
      @saved="handleSaved"
    />


    <ReporteModal
      v-if="reportAnnexId"
      :annexId="reportAnnexId"
      @close="reportAnnexId = null"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import AnexoModal from "@/components/AnexoModal.vue";
import ReporteModal from "@/components/ReporteModal.vue";

import { listAnnexes, deleteAnnex } from "@/services/anexosService";


const annexes = ref<any[]>([]);
const page = ref(1);
const search = ref("");
const showModal = ref(false);
const editData = ref<any>(null);
const loading = ref(true);


const reportAnnexId = ref<string | null>(null);


async function loadAnnexes() {
  loading.value = true;
  annexes.value = await listAnnexes(page.value, 10, search.value);
  loading.value = false;
}

function handleSaved() {
  loadAnnexes(); // refresca tabla sin recargar página
}

function handleSearch() {
  page.value = 1;
  loadAnnexes();
}


function openCreate() {
  editData.value = null;
  showModal.value = true;
}

function openEdit(item: any) {
  editData.value = item;
  showModal.value = true;
}

async function remove(id: string) {
  
  await deleteAnnex(id);
  await loadAnnexes();
}

function closeModal() {
  showModal.value = false;
}


function nextPage() {
  page.value++;
  loadAnnexes();
}

function prevPage() {
  if (page.value > 1) {
    page.value--;
    loadAnnexes();
  }
}


function openReport(id: string) {
  reportAnnexId.value = id;
}


onMounted(loadAnnexes);
</script>

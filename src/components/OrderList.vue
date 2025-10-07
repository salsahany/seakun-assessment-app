<template>
  <div>
    <div class="controls">
      <div class="search-box">
        <input type="text" v-model="searchTerm" placeholder="Search by Order ID or Email...">
        <button @click="applySearch">Submit</button>
      </div>
      <select v-model="sortOrder">
        <option value="desc">Descending</option>
        <option value="asc">Ascending</option>
      </select>
    </div>

    <div v-if="loading">Loading orders...</div>
    <div v-if="error">{{ error }}</div>

    <div v-if="!loading && !error">
      <OrderItem
        v-for="order in paginatedOrders"
        :key="order.id"
        :order="order"
        @click="showOrderDetails(order)"
      />
    </div>
    
    <Pagination
        :current-page="currentPage"
        :total-pages="totalPages"
        @page-changed="handlePageChange"
    />

    <OrderDetailModal
      v-if="selectedOrder"
      :order="selectedOrder"
      @close="selectedOrder = null"
    />
  </div>
</template>

<script setup>
import { ref, onMounted, computed, watch } from 'vue';
import OrderItem from './OrderItem.vue';
import OrderDetailModal from './OrderDetailModal.vue';
import Pagination from './Pagination.vue';

// Reactive state
const allOrders = ref([]);
const loading = ref(true);
const error = ref(null);
const searchTerm = ref('');
const activeFilter = ref('');
const sortOrder = ref('desc'); // 'desc' for newest, 'asc' for oldest
const currentPage = ref(1);
const itemsPerPage = 5;

const selectedOrder = ref(null);

// Fetch data on component mount
onMounted(async () => {
  try {
    const response = await fetch('https://seakun-frontend-assessment.vercel.app/data.json');
    if (!response.ok) {
      throw new Error('Failed to fetch data');
    }
    const data = await response.json();
    allOrders.value = data;
  } catch (err) {
    error.value = err.message;
  } finally {
    loading.value = false;
  }
});

// Computed property for filtering and sorting
// Computed property for filtering and sorting
const filteredAndSortedOrders = computed(() => {
  // Helper function to parse 'DD-MM-YYYY' date strings
  const parseDate = (dateString) => {
    if (!dateString) return null;
    const parts = dateString.split('-');
    // Return a valid Date object from 'YYYY-MM-DD'
    return new Date(`${parts[2]}-${parts[1]}-${parts[0]}`);
  };

  let orders = [...allOrders.value];

  // 1. Filtering (FIXED)
  if (activeFilter.value) {
    const filterText = activeFilter.value.toLowerCase();
    orders = orders.filter(order =>
      // Use 'orderID' which is a string, not 'id'
      order.orderID.toLowerCase().includes(filterText) ||
      order.customer.email.toLowerCase().includes(filterText)
    );
  }

  // 2. Sorting (FIXED)
  orders.sort((a, b) => {
    // Use 'createdAt' and the parseDate helper function
    const dateA = parseDate(a.createdAt);
    const dateB = parseDate(b.createdAt);

    if (!dateA || !dateB) return 0;

    return sortOrder.value === 'asc' ? dateA - dateB : dateB - dateA;
  });

  return orders;
});

// Computed property for pagination
const totalPages = computed(() => {
    return Math.ceil(filteredAndSortedOrders.value.length / itemsPerPage);
});

const paginatedOrders = computed(() => {
    const start = (currentPage.value - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    return filteredAndSortedOrders.value.slice(start, end);
});

// Methods
function applySearch() {
  currentPage.value = 1; // Reset to first page on new search
  activeFilter.value = searchTerm.value;
}

function handlePageChange(page) {
    currentPage.value = page;
}

function showOrderDetails(order) {
  selectedOrder.value = order;
}

// Watch for sort changes and reset to first page
watch(sortOrder, () => {
    currentPage.value = 1;
});
</script>
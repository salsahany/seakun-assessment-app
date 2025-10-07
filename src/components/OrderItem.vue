<template>
  <div class="order-item">
    <div class="item-header">
      <span>Order ID: {{ order.orderID }}</span>
      <span>Created At: {{ formatDate(order.createdAt) }}</span>
    </div>
    <div class="item-body">
      <div class="user-info">
        <p class="name">{{ order.customer.name }}</p>
        <p>{{ order.customer.email }}</p>
        <p>{{ order.customer.phoneNumber }}</p>
      </div>
      <div class="package-info">
        <p><strong>Provider:</strong> {{ order.provider.name }}</p>
        <p><strong>Paket:</strong> {{ order.provider.package }}</p>
        <p><strong>Exp:</strong> {{ formatDate(order.provider.expiredAt) }}</p>
      </div>
      <div class="price">
        Rp {{ order.provider.price?.toLocaleString('id-ID') ?? '0' }}
      </div>
    </div>
  </div>
</template>

<script setup>
// Bagian ini mendefinisikan bahwa komponen menerima sebuah 'prop' bernama 'order'
// yang merupakan sebuah objek dan wajib diisi.
const props = defineProps({
  order: {
    type: Object,
    required: true
  }
});

// Fungsi bantuan untuk memformat tanggal agar lebih mudah dibaca.
// Dibuat lebih aman untuk menangani jika ada data tanggal yang kosong.
const formatDate = (dateString) => {
  if (!dateString) {
    return 'N/A';
  }
  
  // Pisahkan tanggal, bulan, dan tahun dari format "DD-MM-YYYY"
  const parts = dateString.split('-');
  // Susun ulang menjadi format "YYYY-MM-DD" yang lebih aman untuk JavaScript
  const formattedDateString = `${parts[2]}-${parts[1]}-${parts[0]}`;

  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  return new Date(formattedDateString).toLocaleDateString('id-ID', options);
};
</script>

<style scoped>
/* Anda bisa menambahkan styling khusus untuk OrderItem di sini jika perlu */
</style>
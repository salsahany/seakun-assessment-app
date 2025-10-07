<template>
  <div class="modal-overlay" @click.self="$emit('close')">
    <div class="modal-content">
      <h2 class="modal-header">Order Detail</h2>
      
      <div class="order-item" style="cursor: default; box-shadow: none;">
        <div class="item-header">
          <span>Order ID: {{ order.orderID }}</span>
          <span>Created At: {{ formatDate(order.createdAt) }}</span>
        </div>
       <div class="item-body item-body-columns"> <div class="user-info">
              <p class="section-title">Info Akun</p> <p>{{ order.customer.name }}</p>
              <p>{{ order.customer.email }}</p>
              <p>{{ order.customer.phoneNumber }}</p>
          </div>
          
          <div class="package-info-modal"> <p><strong>Provider</strong> {{ order.provider.name }}</p>
            <p><strong>Paket</strong> {{ order.provider.package }}</p>
            <p><strong>Exp</strong> {{ formatDate(order.provider.expiredAt) }}</p>
          </div>
          
          <div class="price">
            Rp {{ order.provider.price?.toLocaleString('id-ID') ?? '0' }}
          </div>
        </div>
      </div>

    <div class="detail-section">
    <p><strong>Voucher code</strong>: {{ order.payment.voucher || '-' }}</p>
    <p><strong>Payment Status</strong>: {{ order.payment.status }}</p>
     <p><strong>Payment Date</strong>: {{ formatDate(order.payment.date) }}</p>
    <p><strong>Payment Bank</strong>: {{ order.payment.bank }}</p>
    </div>

      <div class="modal-footer">
        <button @click="$emit('close')">Oke</button>
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  order: {
    type: Object,
    required: true,
  },
});

defineEmits(['close']);

// FUNGSI INI DIBUAT LEBIH AMAN (ROBUST)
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
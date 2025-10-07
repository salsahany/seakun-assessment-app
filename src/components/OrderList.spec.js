import { describe, it, expect, beforeEach } from 'vitest';
import { mount } from '@vue/test-utils';
import OrderList from './OrderList.vue';

// Data palsu (mock data) yang lengkap
const mockOrders = [
    { 
        id: 1, orderID: 'ORD001', customer: { email: 'alice@email.com', name: 'Alice', phoneNumber: '0812' }, 
        createdAt: '01-10-2025', provider: { price: 10000, package: 'Paket A', expiredAt: '01-11-2025', name: 'Provider A' },
        payment: {} // Tambahkan properti payment kosong agar tidak error
    },
    { 
        id: 2, orderID: 'ORD002', customer: { email: 'bob@email.com', name: 'Bob', phoneNumber: '0813' }, 
        createdAt: '03-10-2025', provider: { price: 20000, package: 'Paket B', expiredAt: '03-11-2025', name: 'Provider B' },
        payment: {}
    },
    { 
        id: 3, orderID: 'ORD003', customer: { email: 'charlie@email.com', name: 'Charlie', phoneNumber: '0814' }, 
        createdAt: '02-10-2025', provider: { price: 30000, package: 'Paket C', expiredAt: '02-11-2025', name: 'Provider C' },
        payment: {}
    },
];

describe('OrderList.vue', () => {
  let wrapper;

  beforeEach(async () => {
    // Gunakan 'mount', bukan 'shallowMount'
    wrapper = mount(OrderList, {
      // Nonaktifkan komponen anak agar tidak mengganggu tes
      global: {
        stubs: {
          OrderItem: true,
          Pagination: true,
          OrderDetailModal: true,
        }
      }
    });
    
    // Set data secara langsung ke ref, bukan via setData
    wrapper.vm.allOrders = mockOrders; 
    await wrapper.vm.$nextTick();
  });

  it('should filter orders correctly', async () => {
    // Set filter secara langsung, tidak perlu simulasi klik
    wrapper.vm.activeFilter = 'alice@email.com';
    await wrapper.vm.$nextTick();

    // Periksa langsung hasil dari computed property
    expect(wrapper.vm.filteredAndSortedOrders.length).toBe(1);
    expect(wrapper.vm.filteredAndSortedOrders[0].orderID).toBe('ORD001');
  });

  it('should sort orders by oldest first', async () => {
    // Set urutan secara langsung
    wrapper.vm.sortOrder = 'asc';
    await wrapper.vm.$nextTick();
    
    const sortedIds = wrapper.vm.filteredAndSortedOrders.map(o => o.orderID);
    expect(sortedIds).toEqual(['ORD001', 'ORD003', 'ORD002']);
  });

  it('should sort orders by newest first by default', () => {
    const sortedIds = wrapper.vm.filteredAndSortedOrders.map(o => o.orderID);
    expect(sortedIds).toEqual(['ORD002', 'ORD003', 'ORD001']);
  });
});
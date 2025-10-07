## Teknologi yang Digunakan

-   **Framework**: Vue.js 3 (Composition API dengan `https://seakun-frontend-assessment.vercel.app/data.json`)
-   **Build Tool**: Vite
-   **Testing**: Vitest & Vue Test Utils
-   **Styling**: Pure CSS3 (dengan CSS Variables)

## Cara Menjalankan Proyek Secara Lokal

Untuk menjalankan proyek ini, ikuti langkah-langkah berikut:

1.  **Clone repositori ini**
    ```bash
    git clone [https://github.com/NAMA_USER_ANDA/nama-repositori-anda.git](https://github.com/NAMA_USER_ANDA/nama-repositori-anda.git)
    ```

2.  **Masuk ke direktori proyek**
    ```bash
    cd nama-repositori
    ```

3.  **Install semua dependency yang dibutuhkan**
    ```bash
    npm install
    ```

4.  **Jalankan server pengembangan**
    ```bash
    npm run dev
    ```
    Aplikasi akan berjalan di `http://localhost:5173`.

---

## Skrip yang Tersedia

-   `npm run dev`: Menjalankan aplikasi dalam mode pengembangan.
-   `npm run build`: Membangun aplikasi untuk produksi di dalam folder `dist`.
-   `npm run test`: Menjalankan *unit tests* menggunakan Vitest.

---

## Konsep Lanjutan yang Diimplementasikan

Sesuai dengan permintaan, proyek ini juga mengimplementasikan dan menjelaskan konsep-konsep lanjutan untuk menunjukkan pemahaman yang lebih dalam.

### 🧪 1. Unit Testing

Saya menggunakan **Vitest** untuk menguji logika inti pada komponen `OrderList.vue`. Tes ini secara otomatis memverifikasi bahwa:
1.  Fungsi filter bekerja sesuai harapan saat mencari berdasarkan email.
2.  Fungsi sortir berhasil mengurutkan data dari yang terlama ke terbaru (ascending) dan sebaliknya (descending).

Ini memastikan bahwa fungsionalitas utama aplikasi tetap andal. Contoh tes bisa dilihat di file `src/components/OrderList.spec.js`.

### 🚀 2. Server-Side Rendering (SSR)


Untuk menambahkan SSR pada proyek Vue.js, cara terbaik dan standar adalah menggunakan *meta-framework* seperti **Nuxt.js**. Prosesnya melibatkan migrasi komponen yang ada ke dalam struktur folder Nuxt dan menggunakan *composable* seperti `useFetch` untuk mengambil data di sisi server saat halaman pertama kali diminta.

Tetapi aplikasi ini dibangun sebagai CSR, meskipun begitu saya memiliki pemahaman akan konsep SSR dan cara implementasinya.

const MATA_WANG = 'RM';

// ==========================================
// 1. MENU HARI INI
// ==========================================

const senaraiMenu = [
    { nama: 'Nasi Lemak Ayam', harga: 6.00 },
    { nama: 'Mi Goreng', harga: 3.00 },
    { nama: 'Ayam Korea', harga: 5.00 },
    { nama: 'Teh Ais', harga: 3.00 },
    { nama: 'Milo Ais', harga: 3.00 }
];

// ==========================================
// 2. MENU MINGGUAN
// ==========================================

const menuMingguan = [
    {
        hari: 'Isnin',
        menu: [
            { nama: 'Nasi Ayam', harga: 6.00 },
            { nama: 'Bihun Sup', harga: 4.00 },
            { nama: 'Teh Ais', harga: 3.00 }
        ]
    },
    {
        hari: 'Selasa',
        menu: [
            { nama: 'Nasi Goreng Kampung', harga: 5.00 },
            { nama: 'Mi Kari', harga: 5.00 },
            { nama: 'Milo Ais', harga: 3.00 }
        ]
    },
    {
        hari: 'Rabu',
        menu: [
            { nama: 'Nasi Lemak Ayam', harga: 6.00 },
            { nama: 'Kuey Teow Goreng', harga: 4.00 },
            { nama: 'Sirap Ais', harga: 2.00 }
        ]
    },
    {
        hari: 'Khamis',
        menu: [
            { nama: 'Nasi Ayam Gepuk', harga: 7.00 },
            { nama: 'Mi Goreng', harga: 4.00 },
            { nama: 'Teh O Ais', harga: 2.00 }
        ]
    },
    {
        hari: 'Jumaat',
        menu: [
            { nama: 'Nasi Goreng Cina', harga: 5.00 },
            { nama: 'Spaghetti Bolognese', harga: 6.00 },
            { nama: 'Jus Oren', harga: 3.00 }
        ]
    }
];

// ==========================================
// 3. MAKLUMAT KANTIN
// ==========================================

const maklumatKantin = {
    nama: 'Kantin KVKS',
    penerangan: 'Menyediakan pelbagai pilihan makanan dan minuman untuk warga KVKS.',
    telefon: '019-394 4449',
    waktuOperasi: 'Akan dikemaskini'
};

// ==========================================
// 4. PAPAR TARIKH
// ==========================================

const hariIni = new Date().toLocaleDateString('ms-MY', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
});

const elemenTarikh = document.querySelector('#tarikh');

if (elemenTarikh) {
    elemenTarikh.textContent = hariIni;
}

// ==========================================
// 5. FUNGSI PAPAR MENU
// ==========================================

function paparMenu(menu, elemen) {
    if (!elemen) return;

    elemen.innerHTML = '';

    menu.forEach(item => {
        const li = document.createElement('li');
        li.className = 'kad-menu';

        const nama = document.createElement('span');
        nama.textContent = item.nama;

        const harga = document.createElement('span');
        harga.className = 'harga';
        harga.textContent = MATA_WANG + item.harga.toFixed(2);

        li.append(nama, harga);
        elemen.appendChild(li);
    });
}

// Papar menu hari ini
paparMenu(
    senaraiMenu,
    document.querySelector('#senarai-menu')
);

// ==========================================
// 6. MENU MINGGUAN
// ==========================================

const pilihanHari = document.querySelector('#pilihan-hari');
const senaraiMenuMingguan = document.querySelector('#senarai-menu-mingguan');
const tajukHari = document.querySelector('#tajuk-hari');

function paparMenuMingguan(hari) {

    const dataHari = menuMingguan.find(
        item => item.hari === hari
    );

    if (!dataHari) return;

    if (tajukHari) {
        tajukHari.textContent = 'Menu ' + hari;
    }

    paparMenu(dataHari.menu, senaraiMenuMingguan);

    // Tandakan hari yang dipilih
    if (pilihanHari) {
        pilihanHari.querySelectorAll('button').forEach(button => {
            button.classList.toggle(
                'dipilih',
                button.dataset.hari === hari
            );
        });
    }
}

// Klik pilihan hari
if (pilihanHari) {
    pilihanHari.addEventListener('click', function(event) {

        const button = event.target.closest('button');

        if (!button) return;

        paparMenuMingguan(button.dataset.hari);

    });
}

// Paparan awal menu Isnin
paparMenuMingguan('Isnin');

// ==========================================
// 7. NAVIGASI TIGA HALAMAN
// ==========================================

const butangNavigasi = document.querySelectorAll('.nav-item');

const semuaHalaman = document.querySelectorAll('.halaman');

butangNavigasi.forEach(button => {

    button.addEventListener('click', function() {

        const halamanDipilih = button.dataset.halaman;

        // Sembunyikan semua halaman
        semuaHalaman.forEach(halaman => {

            halaman.hidden = true;
            halaman.classList.remove('aktif');

        });

        // Paparkan halaman pilihan
        const halamanAktif = document.getElementById(halamanDipilih);

        if (halamanAktif) {
            halamanAktif.hidden = false;
            halamanAktif.classList.add('aktif');
        }

        // Kemaskini navigasi aktif
        butangNavigasi.forEach(nav => {

            nav.classList.toggle(
                'aktif',
                nav === button
            );

        });

        // Kembali ke bahagian atas
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });

    });

});

// ==========================================
// 8. MAKLUMAT KANTIN
// ==========================================

console.log('Nama kantin:', maklumatKantin.nama);
console.log('Telefon:', maklumatKantin.telefon);

// ==========================================
// 9. JUMLAH MENU
// ==========================================

console.log(
    'Jumlah menu hari ini:',
    senaraiMenu.length
);

console.log(
    'Jumlah menu mingguan:',
    menuMingguan.reduce((jumlah, hari) => {
        return jumlah + hari.menu.length;
    }, 0)
);

console.log('Aplikasi Kantin KVKS berjaya dimuatkan.');

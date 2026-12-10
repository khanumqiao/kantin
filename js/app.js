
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
// 5. PAPAR MENU HARI INI
// ==========================================

const senarai = document.querySelector('#senarai-menu');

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

paparMenu(senaraiMenu, senarai);

// ==========================================
// 6. JUMLAH MENU
// ==========================================

console.log('Jumlah menu hari ini:', senaraiMenu.length);

console.log(
    'Jumlah menu mingguan:',
    menuMingguan.reduce((jumlah, hari) => {
        return jumlah + hari.menu.length;
    }, 0)
);

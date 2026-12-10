
// 1. Tetapan mata wang
const MATA_WANG = 'RM';

// 2. Senarai menu makanan
const senaraiMenu = [
    { nama: 'Nasi Lemak Ayam', harga: 6.00 },
    { nama: 'Mi Goreng', harga: 3.00 },
    { nama: 'Ayam Korea', harga: 5.00 },
    { nama: 'Teh Ais', harga: 3.00 },
    { nama: 'Milo Ais', harga: 3.00 }
];

// 3. Paparkan tarikh hari ini dalam Bahasa Melayu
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

// 4. Paparkan senarai menu makanan
const senarai = document.querySelector('#senarai-menu');

if (senarai) {
    senarai.innerHTML = '';

    for (const item of senaraiMenu) {
        const li = document.createElement('li');
        li.className = 'kad-menu';

        const nama = document.createElement('span');
        nama.textContent = item.nama;

        const harga = document.createElement('span');
        harga.className = 'harga';
        harga.textContent = MATA_WANG + item.harga.toFixed(2);

        li.append(nama, harga);
        senarai.append(li);
    }
}

// 5. Paparkan jumlah menu dalam console
console.log(
    'App Kantin KVKS sedia. Bilangan menu:',
    senaraiMenu.length
);

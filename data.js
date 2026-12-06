let laporan = [];
let nextLaporan = 1;

function addLaporan(nama, lantai, status) {
  const barang = {
    id: nextLaporan,
    nama: nama,
    lantai: lantai,
    status: status
  };
  laporan.push(barang);
  nextLaporan += 1;
}

function searchIDX(id) {
  for (let i = 0; i < laporan.length; i++) {
    if (laporan[i].id === id) {
      return i;
    }
  }
  return -1;
}

function editLantai(id, lantaiBaru) {
  const indeks = searchIDX(id);

  if (indeks === -1) {
    console.log("Laporan tidak ditemukan");
    return;
  }

  laporan[indeks].lantai = lantaiBaru;
}

function removeLaporan(id){
  const indeks = searchIDX(id);
  if(indeks === -1 ){
    console.log("Laporan tidak ditemukan");
    return;
  }

  laporan.splice(indeks, 1);

}

export { laporan, addLaporan, searchIDX, editLantai, removeLaporan };

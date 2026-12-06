import { laporan, addLaporan, editLantai, removeLaporan } from "./data.js";

export const ambilSemua = () => laporan;

export const cariLaporan = (id) => laporan.find((barang) => barang.id === id);

export const tambahLaporan = ({ nama, lantai, status }) => {
  addLaporan(nama, lantai, status);
};

export function ubahLaporan(id, { lantai, ...detail }) {
  const barang = cariLaporan(id);
  if (!barang) {
    throw new Error("Laporan tidak ditemukan.");
  }

  editLantai(id, lantai);
  Object.assign(barang, { ...detail, id });
}

export const hapusLaporan = (id) => removeLaporan(id);

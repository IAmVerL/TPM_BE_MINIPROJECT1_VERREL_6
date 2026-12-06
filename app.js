import { ambilSemua, cariLaporan, tambahLaporan, ubahLaporan, hapusLaporan } from "./form-data.js";
import { tungguSimpan } from "./async.js";

const form = document.querySelector("#form-laporan");
const nama = document.querySelector("#nama");
const lantai = document.querySelector("#lantai");
const status = document.querySelector("#status");
const simpan = document.querySelector("#simpan");
const pesan = document.querySelector("#pesan");
const daftar = document.querySelector("#daftar");

let idEdit = null;

function kosongkanForm() {
  idEdit = null;
  form.reset();
  simpan.textContent = "Tambah laporan";
}

function mulaiEdit(id) {
  if (simpan.disabled) return;

  const barang = cariLaporan(id);
  idEdit = id;
  nama.value = barang.nama;
  lantai.value = barang.lantai;
  status.value = barang.status;
  simpan.textContent = "Simpan perubahan";
  pesan.textContent = "";
  nama.focus();
}

function hapusDariDaftar(id) {
  if (simpan.disabled) return;

  hapusLaporan(id);
  if (idEdit === id) kosongkanForm();
  tampilkanDaftar();
  pesan.textContent = "Laporan dihapus.";
}

function buatBaris({ id, nama, lantai, status }) {
  const baris = document.createElement("li");
  const teks = document.createElement("span");
  teks.textContent = `${nama} · Lantai ${lantai} · ${status} `;

  const edit = document.createElement("button");
  edit.textContent = "Edit";
  edit.addEventListener("click", () => mulaiEdit(id));

  const hapus = document.createElement("button");
  hapus.textContent = "Hapus";
  hapus.addEventListener("click", () => hapusDariDaftar(id));

  baris.append(teks, edit, hapus);
  return baris;
}

function tampilkanDaftar() {
  daftar.replaceChildren();
  const barisLaporan = ambilSemua().map(buatBaris);
  barisLaporan.forEach((baris) => daftar.append(baris));
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (simpan.disabled) return;

  try {
    if (!nama.value.trim()) throw new Error("Isi nama barang.");
    if (!lantai.checkValidity()) throw new Error("Isi lantai dengan angka bulat dari 0 sampai 30.");
    if (!status.value) throw new Error("Pilih status barang.");

    const data = {
      nama: nama.value.trim(),
      lantai: Number(lantai.value),
      status: status.value
    };

    simpan.disabled = true;
    pesan.textContent = "Menyimpan…";
    await tungguSimpan();

    if (idEdit === null) {
      tambahLaporan(data);
    } else {
      ubahLaporan(idEdit, data);
    }

    kosongkanForm();
    tampilkanDaftar();
    pesan.textContent = "Laporan disimpan.";
  } catch (error) {
    pesan.textContent = error.message;
  } finally {
    simpan.disabled = false;
  }
});

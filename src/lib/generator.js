import { acakDariBenih, kocok } from './seed.js'

export function variasiSoal(soal, benih) {
  const acak = acakDariBenih(benih)
  const opsi = kocok(soal.opsi, acak)
  const kunciBaru = opsi.indexOf(soal.opsi[soal.jawaban])
  return {
    ...soal,
    opsi,
    jawaban: kunciBaru,
  }
}

export function variasiPaket(daftarSoal, benih) {
  return daftarSoal.map((soal, i) => variasiSoal(soal, `${benih}|${soal.id}|${i}`))
}

export function nilaiJawaban(soal, pilihan) {
  if (soal.subtes === 'tkp') {
    return soal.skor?.[pilihan] ?? 0
  }
  return pilihan === soal.jawaban ? 5 : 0
}

export function hitungSkor(soalList, jawabanUser) {
  const perSubtes = {}
  for (const soal of soalList) {
    const s = soal.subtes
    if (!perSubtes[s]) perSubtes[s] = { benar: 0, total: 0, skor: 0, maks: 0 }
    const pilihan = jawabanUser[soal.id]
    const nilai = pilihan === undefined ? 0 : nilaiJawaban(soal, pilihan)
    perSubtes[s].total += 1
    perSubtes[s].skor += nilai
    perSubtes[s].maks += soal.subtes === 'tkp' ? 5 : 5
    if (nilai === 5) perSubtes[s].benar += 1
  }
  return perSubtes
}

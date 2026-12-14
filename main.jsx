import { validasiBank } from './data/index.js'

if (import.meta.env.DEV) {
  const masalah = validasiBank()
  if (masalah.length) console.warn('Bank soal bermasalah:', masalah)
}

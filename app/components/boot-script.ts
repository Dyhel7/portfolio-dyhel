/* Dikirim saat intro mulai menghilang, supaya teks hero baru di-decode. */
export const READY_EVENT = "dyhel:ready";

export const INTRO_STORAGE_KEY = "dyhel-intro-played";

/*
 * Dijalankan sebelum halaman digambar: menandai JavaScript aktif dan
 * melewati intro bila sudah pernah tampil atau pengunjung memilih
 * pengurangan animasi.
 */
export const BOOT_SCRIPT = `(function(){var d=document.documentElement;d.dataset.js="";try{if(sessionStorage.getItem("${INTRO_STORAGE_KEY}")||matchMedia("(prefers-reduced-motion: reduce)").matches)d.dataset.intro="done"}catch(e){}})()`;

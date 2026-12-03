function kirimDataServer(npm, kelas, isSuccess) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (isSuccess) {
        resolve(`[Kelas ${kelas} - ${npm}] Data berhasil dikirim ke server!`);
      } else {
        reject(new Error("Koneksi jaringan terputus!"));
      }
    }, 500);
  });
}

async function prosesSinkronisasi(npm, kelas, isSuccess) {
  try {
    const hasil = await kirimDataServer(npm, kelas, isSuccess);
    console.log(hasil);
  } catch (error) {
    console.error(`[Kelas ${kelas} - ${npm}] Log Developer: ` + error.message);
    throw error;
  } finally {
    console.log(
      `[Kelas ${kelas} - ${npm}] [FINALLY] Menutup koneksi soket dan merilis memori...`
    );
  }
}

async function jalankanAplikasi() {
  try {
    await prosesSinkronisasi("251713164", "DSI A", false);
  } catch (error) {
    console.error(
      `[Kelas DSI A - 251713164] Global Handler menangkap re-throw: ${error.message}`
    );
  }

  await prosesSinkronisasi("251713164", "DSI A", true);
}

jalankanAplikasi();
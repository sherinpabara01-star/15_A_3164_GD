// Nama  : Nathania Sherin Jean Pabara
// NPM   : 251713164
// Kelas : A

class SaldoTidakCukupError extends Error {
  constructor(message) {
    super(message);
    this.name = "SaldoTidakCukupError";
  }
}

function prosesPenarikan(npm, kelas, saldo, nominalTarik) {
  try {
    if (
      typeof saldo !== "number" ||
      typeof nominalTarik !== "number" ||
      nominalTarik <= 0
    ) {
      throw new Error("Nominal penarikan harus berupa angka positif!");
    }

    if (nominalTarik > saldo) {
      throw new SaldoTidakCukupError(
        "Saldo tidak mencukupi untuk penarikan!"
      );
    }

    const sisaSaldo = saldo - nominalTarik;
    console.log(
      `[Kelas ${kelas} - ${npm}] Penarikan Rp ${nominalTarik} berhasil! Sisa saldo: Rp ${sisaSaldo}`
    );
  } catch (error) {
    if (error instanceof SaldoTidakCukupError) {
      console.error(
        `[Kelas ${kelas} - ${npm}] [CUSTOM ERROR] SaldoTidakCukupError: ${error.message}`
      );
    } else {
      console.error(
        `[Kelas ${kelas} - ${npm}] [VALIDASI GAGAL] ` + error.message
      );
    }
  }
}

prosesPenarikan("251713164", "A", 500000, 0);
prosesPenarikan("251713164", "A", 500000, 750000);
prosesPenarikan("251713164", "A", 500000, 200000);
// Nama  : Nathania Sherin Jean Pabara
// NPM   : 251713164
// Kelas : A

class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = "ValidationError";
  }
}

class PaymentRejectedError extends Error {
  constructor(message) {
    super(message);
    this.name = "PaymentRejectedError";
  }
}

function prosesPembayaran(npm, kelas, dataJSON, saldoDompet) {
  try {
    const data = JSON.parse(dataJSON);

    if (!data || typeof data.nominal !== "number" || data.nominal <= 0) {
      throw new ValidationError("Nominal transaksi tidak valid!");
    }

    if (data.nominal > saldoDompet) {
      throw new PaymentRejectedError(
        "Saldo dompet tidak mencukupi untuk pembayaran!"
      );
    }

    const sisaSaldo = saldoDompet - data.nominal;
    console.log(
      `[Kelas ${kelas} - ${npm}] Pembayaran Rp ${data.nominal} untuk ${data.tujuan} BERHASIL! Sisa saldo: Rp ${sisaSaldo}`
    );
  } catch (error) {
    if (error instanceof SyntaxError) {
      console.error(
        `[Kelas ${kelas} - ${npm}] [SYNTAX ERROR] Format JSON transaksi rusak!`
      );
    } else if (error instanceof ValidationError) {
      console.error(
        `[Kelas ${kelas} - ${npm}] [VALIDATION ERROR] ` + error.message
      );
    } else if (error instanceof PaymentRejectedError) {
      console.error(
        `[Kelas ${kelas} - ${npm}] [PAYMENT REJECTED] ` + error.message
      );
    } else {
      console.error(
        `[Kelas ${kelas} - ${npm}] [UNKNOWN ERROR] ` + error.message
      );
    }
  }
}

prosesPembayaran("251713164", "A", '{ "tujuan": "Listrik", "nominal": ', 500000);
prosesPembayaran("251713164", "A", '{"tujuan": "Internet", "nominal": -50000}', 500000);
prosesPembayaran("251713164", "A", '{"tujuan": "Laptop", "nominal": 1500000}', 500000);
prosesPembayaran("251713164", "A", '{"tujuan": "Paket Data", "nominal": 100000}', 500000);
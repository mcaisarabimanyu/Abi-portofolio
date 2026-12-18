import { useEffect, useRef, useState } from "react";
import styles from "../styles/DompetKu.module.css";

const STORAGE_KEY = "dompetku-editorial-v3";

const rupiah = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0
});

const MONTHS = [
  { value: "all", label: "Semua" },
  { value: "2026-12", label: "Desember" },
  { value: "2026-11", label: "November" },
  { value: "2026-10", label: "Oktober" }
];

const CATEGORIES = [
  "Makan",
  "Transport",
  "Tagihan",
  "Belanja",
  "Kesehatan",
  "Gaji",
  "Bisnis",
  "Hiburan",
  "Lainnya"
];

const CATEGORY_ICONS = {
  Makan: "Ma",
  Transport: "Tr",
  Tagihan: "TG",
  Belanja: "Bl",
  Kesehatan: "Ks",
  Gaji: "Gj",
  Bisnis: "Bs",
  Hiburan: "Hb",
  Lainnya: "Ln"
};

const BUDGET_LIMIT = 4000000;

function createEmptyForm() {
  return {
    type: "expense",
    amount: "",
    note: "",
    category: "Makan",
    date: new Date().toISOString().slice(0, 10)
  };
}

function loadData() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function formatDate(date) {
  return new Date(`${date}T00:00:00`).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short"
  });
}

function categoryIcon(category) {
  return CATEGORY_ICONS[category] || "Ln";
}

export default function DompetKu() {
  const [transactions, setTransactions] = useState(loadData);
  const [selectedMonth, setSelectedMonth] = useState("all");
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(createEmptyForm);
  const [toast, setToast] = useState({ message: "", show: false });

  const dialogRef = useRef(null);
  const noteInputRef = useRef(null);
  const amountInputRef = useRef(null);
  const toastTimer = useRef(null);

  useEffect(() => {
    document.title = "DompetKu — Buku Harian Keuangan";
    return () => clearTimeout(toastTimer.current);
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  }, [transactions]);

  // Buka / tutup dialog modal mengikuti state
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (dialogOpen) {
      if (!dialog.open) dialog.showModal();
      noteInputRef.current?.focus();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [dialogOpen]);

  const showToast = (message) => {
    setToast({ message, show: true });
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => {
      setToast((prev) => ({ ...prev, show: false }));
    }, 2400);
  };

  const closeDialog = () => {
    setDialogOpen(false);
    setEditingId(null);
    setForm(createEmptyForm());
  };

  const openDialog = (item = null) => {
    setEditingId(item ? item.id : null);
    setForm(
      item
        ? {
            type: item.type,
            amount: String(item.amount),
            note: item.note,
            category: item.category,
            date: item.date
          }
        : createEmptyForm()
    );
    setDialogOpen(true);
  };

  const filteredTransactions = transactions
    .filter(
      (item) =>
        selectedMonth === "all" || item.date.startsWith(selectedMonth)
    )
    .filter((item) => typeFilter === "all" || item.type === typeFilter)
    .filter((item) => {
      const query = search.trim().toLowerCase();
      if (!query) return true;
      return `${item.note} ${item.category}`.toLowerCase().includes(query);
    })
    .sort((a, b) => b.date.localeCompare(a.date));

  const income = filteredTransactions.filter((item) => item.type === "income");
  const expenses = filteredTransactions.filter(
    (item) => item.type === "expense"
  );
  const incomeTotal = income.reduce((sum, item) => sum + item.amount, 0);
  const expenseTotal = expenses.reduce((sum, item) => sum + item.amount, 0);

  // Breakdown per kategori (top 5)
  const categoryTotals = {};
  expenses.forEach((item) => {
    categoryTotals[item.category] =
      (categoryTotals[item.category] || 0) + item.amount;
  });
  const categoryEntries = Object.entries(categoryTotals)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);
  const categoryDisplayTotal = categoryEntries.reduce(
    (sum, [, amount]) => sum + amount,
    0
  );

  // 7 pengeluaran terakhir
  const latestExpenses = [...expenses]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 7)
    .reverse();
  const maxExpense = Math.max(...latestExpenses.map((item) => item.amount), 1);

  // Anggaran bulan berjalan
  const today = new Date();
  const currentMonth =
    selectedMonth === "all"
      ? `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}`
      : selectedMonth;
  const budgetUsed = transactions
    .filter(
      (item) => item.type === "expense" && item.date.startsWith(currentMonth)
    )
    .reduce((sum, item) => sum + item.amount, 0);
  const budgetPercent = Math.min(
    100,
    Math.round((budgetUsed / BUDGET_LIMIT) * 100)
  );

  const handleSubmit = (event) => {
    event.preventDefault();
    const amount = Number(form.amount);

    if (!Number.isFinite(amount) || amount <= 0) {
      showToast("Jumlah harus lebih besar dari nol.");
      amountInputRef.current?.focus();
      return;
    }

    const item = {
      id: editingId || `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      type: form.type,
      amount,
      note: form.note.trim(),
      category: form.category,
      date: form.date
    };

    if (editingId) {
      setTransactions((rows) =>
        rows.map((row) => (row.id === editingId ? item : row))
      );
      showToast("Catatan diperbarui.");
    } else {
      setTransactions((rows) => [item, ...rows]);
      showToast("Catatan baru disimpan.");
    }

    closeDialog();
  };

  const handleDelete = (id) => {
    if (!window.confirm("Hapus catatan ini?")) return;
    setTransactions((rows) => rows.filter((row) => row.id !== id));
    showToast("Catatan dihapus.");
  };

  const handleReset = () => {
    if (!window.confirm("Hapus semua catatan keuangan?")) return;
    setTransactions([]);
    showToast("Semua catatan telah dikosongkan.");
  };

  const exportCsv = () => {
    const data = filteredTransactions;
    if (!data.length) {
      showToast("Tidak ada data yang bisa diekspor.");
      return;
    }

    const escapeCsv = (value) => `"${String(value).replaceAll('"', '""')}"`;
    const rows = [
      ["Tanggal", "Jenis", "Kategori", "Catatan", "Jumlah"],
      ...data.map((item) => [
        item.date,
        item.type,
        item.category,
        item.note,
        item.amount
      ])
    ];
    const csv = rows.map((row) => row.map(escapeCsv).join(",")).join("\n");
    const url = URL.createObjectURL(
      new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8" })
    );
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `dompetku-${new Date().toISOString().slice(0, 10)}.csv`;
    anchor.click();
    URL.revokeObjectURL(url);
    showToast("CSV berhasil diekspor.");
  };

  const balanceMeta =
    selectedMonth === "all"
      ? "Semua periode"
      : selectedMonth.replace("-", " / ");

  return (
    <div className={styles.page}>
      <div className={styles.shell}>
        <aside className={styles.sidebar}>
          <a
            className={styles.brand}
            href="#"
            onClick={(event) => event.preventDefault()}
          >
            <span className={styles.brandMark}>DK</span>
            <span>DompetKu</span>
          </a>

          <div>
            <div className={styles.sideLabel}>Periode</div>
            <div className={styles.monthList}>
              {MONTHS.map((month) => (
                <button
                  key={month.value}
                  className={`${styles.monthBtn} ${
                    selectedMonth === month.value ? styles.active : ""
                  }`}
                  type="button"
                  onClick={() => setSelectedMonth(month.value)}
                >
                  {month.label}
                </button>
              ))}
            </div>
          </div>

          <div className={styles.budgetMini}>
            <div className={styles.sideLabel}>Anggaran Bulan Ini</div>
            <div className={styles.budgetMiniRow}>
              <span>{rupiah.format(budgetUsed)}</span>
              <span>{rupiah.format(BUDGET_LIMIT)}</span>
            </div>
            <div className={styles.progress}>
              <div
                className={styles.progressFill}
                style={{ width: `${budgetPercent}%` }}
              />
            </div>
          </div>
        </aside>

        <main>
          <div className={styles.topbar}>
            <div>
              <div className={styles.eyebrow}>Catatan pribadi</div>
              <h1>Arus uang</h1>
            </div>
            <div className={styles.topActions}>
              <button className={styles.btn} type="button" onClick={exportCsv}>
                Ekspor CSV
              </button>
              <button
                className={styles.btn}
                type="button"
                onClick={handleReset}
              >
                Kosongkan data
              </button>
              <button
                className={`${styles.btn} ${styles.btnPrimary}`}
                type="button"
                onClick={() => openDialog()}
              >
                + Tambah catatan
              </button>
            </div>
          </div>

          <section className={styles.summaryGrid} aria-label="Ringkasan keuangan">
            <article className={`${styles.summary} ${styles.positive}`}>
              <div className={styles.statLabel}>Pemasukan</div>
              <div className={styles.statValue}>
                {rupiah.format(incomeTotal)}
              </div>
              <div className={styles.summaryMeta}>
                {income.length} catatan pemasukan
              </div>
            </article>
            <article className={`${styles.summary} ${styles.negative}`}>
              <div className={styles.statLabel}>Pengeluaran</div>
              <div className={styles.statValue}>
                {rupiah.format(expenseTotal)}
              </div>
              <div className={styles.summaryMeta}>
                {expenses.length} catatan pengeluaran
              </div>
            </article>
            <article className={styles.summary}>
              <div className={styles.statLabel}>Saldo bersih</div>
              <div className={styles.statValue}>
                {rupiah.format(incomeTotal - expenseTotal)}
              </div>
              <div className={styles.summaryMeta}>{balanceMeta}</div>
            </article>
          </section>

          <section className={styles.contentGrid}>
            <div className={styles.panel}>
              <div className={styles.panelHead}>
                <div>
                  <div className={styles.sectionKicker}>Buku harian</div>
                  <div className={styles.panelTitle}>Catatan terbaru</div>
                </div>
                <div className={styles.filters}>
                  <input
                    className={styles.search}
                    type="search"
                    placeholder="Cari catatan"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                  />
                  <select
                    className={styles.filterSelect}
                    aria-label="Filter jenis transaksi"
                    value={typeFilter}
                    onChange={(event) => setTypeFilter(event.target.value)}
                  >
                    <option value="all">Semua jenis</option>
                    <option value="income">Pemasukan</option>
                    <option value="expense">Pengeluaran</option>
                  </select>
                </div>
              </div>

              <div className={styles.transactionList}>
                {filteredTransactions.length === 0 ? (
                  <div className={styles.empty}>
                    Tidak ada catatan yang cocok dengan filter ini.
                  </div>
                ) : (
                  filteredTransactions.map((item) => (
                    <article className={styles.transaction} key={item.id}>
                      <span className={styles.categoryIcon}>
                        {categoryIcon(item.category)}
                      </span>
                      <div className={styles.transactionName}>
                        <strong>{item.note}</strong>
                        <span>{item.category}</span>
                      </div>
                      <time className={styles.transactionDate}>
                        {formatDate(item.date)}
                      </time>
                      <div
                        className={`${styles.transactionAmount} ${
                          item.type === "income" ? styles.in : styles.out
                        }`}
                      >
                        {item.type === "income" ? "+" : "−"}
                        {rupiah.format(item.amount)}
                      </div>
                      <div className={styles.rowActions}>
                        <button
                          className={styles.iconBtn}
                          type="button"
                          aria-label="Ubah catatan"
                          onClick={() => openDialog(item)}
                        >
                          Ubah
                        </button>
                        <button
                          className={styles.iconBtn}
                          type="button"
                          aria-label="Hapus catatan"
                          onClick={() => handleDelete(item.id)}
                        >
                          Hapus
                        </button>
                      </div>
                    </article>
                  ))
                )}
              </div>
            </div>

            <div className={styles.sideColumn}>
              <article className={`${styles.panel} ${styles.breakdown}`}>
                <div className={styles.sectionKicker}>Pengeluaran</div>
                <div className={styles.panelTitle} style={{ marginTop: 5 }}>
                  Per kategori
                </div>
                <div>
                  {categoryEntries.length === 0 ? (
                    <div
                      className={styles.empty}
                      style={{ padding: "28px 0" }}
                    >
                      Belum ada pengeluaran.
                    </div>
                  ) : (
                    categoryEntries.map(([category, amount]) => {
                      const percent = categoryDisplayTotal
                        ? Math.round((amount / categoryDisplayTotal) * 100)
                        : 0;
                      return (
                        <div className={styles.barRow} key={category}>
                          <div className={styles.barHead}>
                            <span>{category}</span>
                            <span>
                              {percent}% · {rupiah.format(amount)}
                            </span>
                          </div>
                          <div className={styles.barTrack}>
                            <div
                              className={styles.barTrackFill}
                              style={{ width: `${percent}%` }}
                            />
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </article>

              <article className={`${styles.panel} ${styles.monthChart}`}>
                <div className={styles.sectionKicker}>
                  7 catatan terakhir
                </div>
                <div className={styles.panelTitle} style={{ marginTop: 5 }}>
                  Tempo pengeluaran
                </div>
                <div
                  className={styles.chartBars}
                  aria-label="Grafik pengeluaran"
                >
                  {latestExpenses.length === 0 ? (
                    <div
                      className={styles.empty}
                      style={{ width: "100%", padding: "50px 0" }}
                    >
                      Belum ada data.
                    </div>
                  ) : (
                    latestExpenses.map((item) => (
                      <div
                        className={styles.chartBar}
                        key={item.id}
                        title={`${item.note}: ${rupiah.format(item.amount)}`}
                        style={{
                          height: `${Math.max(
                            8,
                            (item.amount / maxExpense) * 100
                          )}%`
                        }}
                      />
                    ))
                  )}
                </div>
              </article>
            </div>
          </section>
        </main>
      </div>

      <dialog
        className={styles.dialog}
        ref={dialogRef}
        onCancel={(event) => {
          event.preventDefault();
          closeDialog();
        }}
        onClick={(event) => {
          if (event.target === dialogRef.current) closeDialog();
        }}
      >
        <form onSubmit={handleSubmit}>
          <div className={styles.dialogHead}>
            <h2>{editingId ? "Ubah catatan" : "Tambah catatan"}</h2>
            <button
              type="button"
              className={styles.iconBtn}
              aria-label="Tutup"
              onClick={closeDialog}
            >
              ✕
            </button>
          </div>
          <div className={styles.dialogBody}>
            <div className={styles.fieldGrid}>
              <div className={styles.field}>
                <label htmlFor="typeInput">Jenis</label>
                <select
                  id="typeInput"
                  required
                  value={form.type}
                  onChange={(event) =>
                    setForm((prev) => ({ ...prev, type: event.target.value }))
                  }
                >
                  <option value="expense">Pengeluaran</option>
                  <option value="income">Pemasukan</option>
                </select>
              </div>
              <div className={styles.field}>
                <label htmlFor="amountInput">Jumlah</label>
                <input
                  id="amountInput"
                  ref={amountInputRef}
                  type="number"
                  min="1"
                  step="1000"
                  placeholder="Contoh: 50000"
                  required
                  value={form.amount}
                  onChange={(event) =>
                    setForm((prev) => ({ ...prev, amount: event.target.value }))
                  }
                />
              </div>
            </div>
            <div className={styles.field}>
              <label htmlFor="noteInput">Catatan</label>
              <input
                id="noteInput"
                ref={noteInputRef}
                type="text"
                maxLength={80}
                placeholder="Contoh: Belanja mingguan"
                required
                value={form.note}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, note: event.target.value }))
                }
              />
            </div>
            <div className={styles.fieldGrid}>
              <div className={styles.field}>
                <label htmlFor="categoryInput">Kategori</label>
                <select
                  id="categoryInput"
                  required
                  value={form.category}
                  onChange={(event) =>
                    setForm((prev) => ({
                      ...prev,
                      category: event.target.value
                    }))
                  }
                >
                  {CATEGORIES.map((category) => (
                    <option key={category}>{category}</option>
                  ))}
                </select>
              </div>
              <div className={styles.field}>
                <label htmlFor="dateInput">Tanggal</label>
                <input
                  id="dateInput"
                  type="date"
                  required
                  value={form.date}
                  onChange={(event) =>
                    setForm((prev) => ({ ...prev, date: event.target.value }))
                  }
                />
              </div>
            </div>
          </div>
          <div className={styles.dialogFoot}>
            <button type="button" className={styles.btn} onClick={closeDialog}>
              Batal
            </button>
            <button
              type="submit"
              className={`${styles.btn} ${styles.btnPrimary}`}
            >
              {editingId ? "Simpan perubahan" : "Simpan catatan"}
            </button>
          </div>
        </form>
      </dialog>

      <div
        className={`${styles.toast} ${toast.show ? styles.show : ""}`}
        role="status"
        aria-live="polite"
      >
        {toast.message}
      </div>
    </div>
  );
}

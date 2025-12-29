import time
import sys
import matplotlib.pyplot as plt
from prettytable import PrettyTable

# Tambah batas rekursi
sys.setrecursionlimit(5000)

print("Library berhasil dimuat!")

# =========================
# ALGORITMA
# =========================

vokal = "aiueoAIUEO"

# Iteratif
def hitung_vokal_iteratif(teks):
    jumlah = 0
    for huruf in teks:
        if huruf in vokal:
            jumlah += 1
    return jumlah

# Rekursif
def hitung_vokal_rekursif(teks, n):
    if n == 0:
        return 0
    return (
        (1 if teks[n-1] in vokal else 0)
        + hitung_vokal_rekursif(teks, n-1)
    )

print("Fungsi siap digunakan!")

# =========================
# DATA & PENYIMPANAN HASIL
# =========================

n_values = []
recursive_times = []
iterative_times = []

# =========================
# NILAI n (PANJANG KALIMAT)
# =========================

n_list = [100, 500, 1000, 2000, 3000]

for n in n_list:
    # Generate kalimat dummy
    kalimat = ("Ini adalah contoh kalimat untuk pengujian algoritma " * 50)[:n]

    n_values.append(n)

    # Rekursif
    start = time.time()
    hitung_vokal_rekursif(kalimat, len(kalimat))
    recursive_times.append(time.time() - start)

    # Iteratif
    start = time.time()
    hitung_vokal_iteratif(kalimat)
    iterative_times.append(time.time() - start)

# =========================
# TABEL HASIL
# =========================

table = PrettyTable()
table.field_names = ["Panjang Kalimat (n)", "Recursive Time (s)", "Iterative Time (s)"]

for i in range(len(n_values)):
    table.add_row([
        n_values[i],
        f"{recursive_times[i]:.6f}",
        f"{iterative_times[i]:.6f}"
    ])

print(table)

# =========================
# GRAFIK
# =========================

plt.figure(figsize=(8, 6))
plt.plot(n_values, recursive_times, marker='o', label='Recursive')
plt.plot(n_values, iterative_times, marker='o', label='Iterative')
plt.xlabel("Panjang Kalimat (n)")
plt.ylabel("Execution Time (seconds)")
plt.title("Perbandingan Waktu Eksekusi Hitung Huruf Vokal")
plt.legend()
plt.grid(True)
plt.show()
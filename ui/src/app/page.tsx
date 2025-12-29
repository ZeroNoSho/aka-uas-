"use client";

import React, { useState } from "react";

// Next.js single-file page component (can be used in app/page.tsx or pages/index.tsx)
// TypeScript + TailwindCSS. Exports default React component.

export default function VowelAnalysis(): React.ReactElement {
  const [text, setText] = useState<string>("Masukkan kalimat di sini...");
  const [iterCount, setIterCount] = useState<number | null>(null);
  const [iterTime, setIterTime] = useState<number | null>(null);
  const [recCount, setRecCount] = useState<number | null>(null);
  const [recTime, setRecTime] = useState<number | null>(null);
  const [warning, setWarning] = useState<string | null>(null);

  // iterative vowel counter (case-insensitive)
  function countVowelsIterative(s: string): { count: number; ops: number } {
    const vowels = new Set(["a", "i", "u", "e", "o"]);
    let count = 0;
    let ops = 0; // count of basic operations (character checks)
    for (let i = 0; i < s.length; i++) {
      ops++; // checking this character
      const ch = s[i].toLowerCase();
      if (vowels.has(ch)) count++;
    }
    return { count, ops };
  }

  // recursive vowel counter
  // returns {count, ops} where ops is number of recursive steps / character checks
  function countVowelsRecursive(
    s: string,
    idx = 0
  ): { count: number; ops: number } {
    if (idx >= s.length) return { count: 0, ops: 0 };
    const ch = s[idx].toLowerCase();
    const isVowel = ["a", "i", "u", "e", "o"].includes(ch);
    const rest = countVowelsRecursive(s, idx + 1);
    return { count: (isVowel ? 1 : 0) + rest.count, ops: 1 + rest.ops };
  }

  function runIterative() {
    setWarning(null);
    const start = performance.now();
    const res = countVowelsIterative(text);
    const end = performance.now();
    setIterCount(res.count);
    setIterTime(end - start);
  }

  function runRecursive() {
    // warn about long inputs and potential stack depth issues
    if (text.length > 10000) {
      setWarning(
        "Peringatan: input sangat panjang — rekursi dapat menyebabkan stack overflow pada string > ~10k karakter di beberapa lingkungan."
      );
    } else {
      setWarning(null);
    }
    const start = performance.now();
    const res = countVowelsRecursive(text);
    const end = performance.now();
    setRecCount(res.count);
    setRecTime(end - start);
  }

  function runBoth() {
    runIterative();
    runRecursive();
  }

  // analytical comparison text computed from input length
  const n = text.length;
  const iterOps = n; // each character checked once
  const recOps = n; // each character processed in one recursive call

  return (
    <div className="min-h-screen bg-gray-50 p-6 sm:p-12 font-sans">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-6 sm:p-10">
        <h1 className="text-2xl sm:text-3xl font-bold mb-3">
          Analisis Kompleksitas: Iteratif vs Rekursif (Hitung Huruf Vokal)
        </h1>
        <p className="text-sm text-gray-600 mb-6">
          Contoh implementasi dalam Next.js + Tailwind. Masukkan kalimat,
          jalankan kedua metode, dan lihat perbandingan jumlah, waktu, dan
          analisis kompleksitas.
        </p>

        <label className="block mb-2 font-medium">Kalimat / Teks</label>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={6}
          className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-300"
        />

        <div className="flex gap-3 mt-4">
          <button
            onClick={runIterative}
            className="px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700"
          >
            Jalankan Iteratif
          </button>
          <button
            onClick={runRecursive}
            className="px-4 py-2 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700"
          >
            Jalankan Rekursif
          </button>
          <button
            onClick={runBoth}
            className="px-4 py-2 rounded-lg bg-gray-800 text-white hover:opacity-95"
          >
            Jalankan Keduanya
          </button>
          <button
            onClick={() => {
              setText("");
              setIterCount(null);
              setRecCount(null);
              setIterTime(null);
              setRecTime(null);
              setWarning(null);
            }}
            className="px-3 py-2 rounded-lg border"
          >
            Reset
          </button>
        </div>

        {warning && (
          <div className="mt-4 p-3 bg-yellow-50 border-l-4 border-yellow-300 text-yellow-700 rounded">
            {warning}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          <div className="p-4 border rounded-lg">
            <h3 className="font-semibold mb-2">Hasil Iteratif</h3>
            <div className="text-sm text-gray-700">
              Jumlah vokal:{" "}
              <span className="font-medium">{iterCount ?? "-"}</span>
            </div>
            <div className="text-sm text-gray-700">
              Waktu eksekusi:{" "}
              <span className="font-medium">
                {iterTime !== null ? iterTime.toFixed(4) + " ms" : "-"}
              </span>
            </div>
            <div className="text-sm text-gray-700">
              Operasi dasar (aproks.):{" "}
              <span className="font-medium">
                {iterCount !== null ? iterOps : "-"}
              </span>
            </div>
            <div className="mt-3">
              <div className="w-full bg-gray-200 h-3 rounded overflow-hidden">
                <div
                  style={{ width: `${Math.min(100, iterTime ?? 0)}%` }}
                  className="h-3 rounded"
                ></div>
              </div>
            </div>
          </div>

          <div className="p-4 border rounded-lg">
            <h3 className="font-semibold mb-2">Hasil Rekursif</h3>
            <div className="text-sm text-gray-700">
              Jumlah vokal:{" "}
              <span className="font-medium">{recCount ?? "-"}</span>
            </div>
            <div className="text-sm text-gray-700">
              Waktu eksekusi:{" "}
              <span className="font-medium">
                {recTime !== null ? recTime.toFixed(4) + " ms" : "-"}
              </span>
            </div>
            <div className="text-sm text-gray-700">
              Operasi dasar (aproks.):{" "}
              <span className="font-medium">
                {recCount !== null ? recOps : "-"}
              </span>
            </div>
            <div className="mt-3">
              <div className="w-full bg-gray-200 h-3 rounded overflow-hidden">
                <div
                  style={{ width: `${Math.min(100, recTime ?? 0)}%` }}
                  className="h-3 rounded"
                ></div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 p-4 bg-gray-50 border rounded-lg">
          <h2 className="font-semibold mb-2">
            Analisis Kompleksitas (Ringkasan)
          </h2>
          <ul className="list-disc pl-5 text-sm text-gray-700">
            <li>
              <strong>Iteratif</strong>: berjalan melalui setiap karakter
              sekali. Kompleksitas waktu: <code>O(n)</code>. Kompleksitas ruang:{" "}
              <code>O(1)</code> (hanya beberapa variabel tambahan).
            </li>
            <li>
              <strong>Rekursif</strong>: memanggil fungsi untuk setiap karakter
              (tail recursion tidak selalu dioptimalkan di JS). Kompleksitas
              waktu: <code>O(n)</code>. Kompleksitas ruang: <code>O(n)</code>{" "}
              karena stack call yang tumbuh sampai panjang string.
            </li>
            <li>
              <strong>Operasi dasar</strong>: pada kedua metode jumlah
              pemeriksaan karakter sekitar <code>n</code> (panjang string).
              Karena itu keduanya sama dari segi Notasi Big-O waktu.
            </li>
            <li>
              <strong>Praktis</strong>: Untuk input besar, pendekatan iteratif
              lebih aman dan lebih hemat memori. Rekursif lebih elegan/rekursif
              tetapi berisiko stack overflow di JavaScript untuk input panjang.
            </li>
          </ul>

          <div className="mt-4 text-sm text-gray-600">
            <p className="mb-2">
              <strong>Catatan eksperimen:</strong> waktu yang terukur sangat
              bergantung pada lingkungan (browser, CPU, beban). Waktu eksekusi
              micro-benchmarks bisa berfluktuasi; gunakan banyak pengulangan dan
              pengukuran statistik jika butuh angka yang presisi.
            </p>
            <p className="mb-0">
              Contoh rumus operasi dasar yang ditampilkan di atas menggunakan
              penghitungan sederhana: iterOps = <code>n</code>, recOps ={" "}
              <code>n</code>.
            </p>
          </div>
        </div>

        <div className="mt-6 p-4 border rounded-lg bg-white">
          <h2 className="font-semibold mb-2">
            Contoh Analisis Langkah-demi-Langkah
          </h2>
          <ol className="list-decimal pl-5 text-sm text-gray-700">
            <li>
              Misal teks memiliki <code>n</code> karakter.
            </li>
            <li>
              Iteratif: loop dari i=0 sampai n-1, satu operasi cek per karakter
              → jumlah operasi ≈ <code>n</code>.
            </li>
            <li>
              Rekursif: pemanggilan rekursif untuk setiap karakter → jumlah
              panggilan ≈ <code>n</code> dan kedalaman stack ≈ <code>n</code>.
            </li>
            <li>
              Big-O waktu untuk keduanya: <code>O(n)</code>. Big-O ruang:
              iteratif <code>O(1)</code>, rekursif <code>O(n)</code>.
            </li>
          </ol>
        </div>

        <div className="mt-6 text-right text-xs text-gray-500">
          Dibuat untuk demo pembelajaran — cocok digunakan pada proyek Next.js
          sederhana.
        </div>
      </div>
    </div>
  );
}

import { CheckCircle2, XCircle } from "lucide-react"
import type { Soal } from "@/lib/supabase/client"

type Opsi = "a" | "b" | "c" | "d"

export type ItemPembahasan = {
  nomor: number
  soal: Soal
  pilihan: Opsi | null // null = tidak dijawab (waktu habis)
}

// Menampilkan daftar soal yang dijawab salah beserta jawaban yang benar,
// supaya siswa tahu bagian mana yang perlu dipelajari lagi.
export function PembahasanSalah({ items }: { items: ItemPembahasan[] }) {
  if (items.length === 0) {
    return (
      <div className="mx-auto w-full max-w-xl rounded-3xl border border-border bg-card p-6 text-center">
        <CheckCircle2 className="mx-auto mb-2 h-8 w-8 text-brand-green" />
        <p className="font-bold">Semua jawabanmu benar! 🎉</p>
      </div>
    )
  }

  return (
    <div className="mx-auto w-full max-w-xl rounded-3xl border border-border bg-card p-6 text-left">
      <h3 className="mb-1 text-lg font-bold">Pembahasan</h3>
      <p className="mb-5 text-sm text-brand-muted">
        {items.length} soal belum tepat. Baca jawaban yang benar di bawah ini ya.
      </p>

      <ol className="flex flex-col gap-5">
        {items.map(({ nomor, soal, pilihan }) => (
          <li key={soal.id} className="rounded-2xl border border-border p-4">
            <p className="mb-3 text-sm font-bold">
              {nomor}. {soal.pertanyaan}
            </p>

            <p className="mb-2 flex items-start gap-2 rounded-xl border border-red-300 bg-red-50 px-3 py-2 text-sm text-red-500">
              <XCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>
                Jawabanmu:{" "}
                {pilihan ? `${pilihan.toUpperCase()}. ${soal[`pilihan_${pilihan}`]}` : "tidak dijawab (waktu habis)"}
              </span>
            </p>

            <p className="flex items-start gap-2 rounded-xl border border-brand-green bg-[#eefbf1] px-3 py-2 text-sm text-brand-green">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
              <span>
                Jawaban benar: {soal.jawaban_benar.toUpperCase()}. {soal[`pilihan_${soal.jawaban_benar}`]}
              </span>
            </p>
          </li>
        ))}
      </ol>
    </div>
  )
}

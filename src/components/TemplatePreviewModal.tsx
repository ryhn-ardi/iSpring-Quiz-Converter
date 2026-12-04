import React from 'react';
import { X, FileText, Download, HelpCircle, Table as TableIcon } from 'lucide-react';

interface TemplatePreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  onDownload: () => void;
}

export const TemplatePreviewModal: React.FC<TemplatePreviewModalProps> = ({
  isOpen,
  onClose,
  onDownload,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-fadeIn">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden border border-slate-200">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">Contoh Format Template Word (.docx)</h3>
              <p className="text-xs text-slate-500">Panduan struktur dan format penulisan naskah soal &amp; kunci jawaban</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-slate-700 text-sm">
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-3">
            <HelpCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-amber-900 text-xs sm:text-sm">Petunjuk Penggunaan Template</h4>
              <p className="text-xs text-amber-800 mt-1">
                File Word (.docx) template ini dibagi menjadi 2 bagian utama: <b>Soal</b> dan <b>Kunci Jawaban</b>. Anda juga dapat menggunakan tabel pernyataan benar/salah (Select From List) yang otomatis dikonversi menjadi gambar agar kompatibel dengan iSpring QuizMaker.
              </p>
            </div>
          </div>

          {/* Preview Document Structure Box */}
          <div className="border border-slate-200 rounded-2xl bg-white shadow-xs overflow-hidden">
            <div className="bg-slate-100 px-4 py-2.5 border-b border-slate-200 flex items-center justify-between text-xs font-bold text-slate-600">
              <span>PRATINJAU DOKUMEN WORD (.DOCX)</span>
              <span className="text-indigo-600">Template_Soal_Kunci_iSpring.docx</span>
            </div>
            <div className="p-6 space-y-6 font-sans text-xs sm:text-sm bg-slate-50/50">
              {/* Soal Section Header */}
              <div className="font-bold text-slate-900 text-base pb-1 border-b border-slate-300">
                Soal
              </div>

              {/* Question 1: MC */}
              <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-2 shadow-xs">
                <div className="font-semibold text-slate-900">
                  1. Era musik yang mengutamakan <span className="font-bold underline">kerapian</span>, struktur simetri, dan <span className="underline">keseimbangan</span> adalah...
                </div>
                <div className="pl-4 space-y-1 text-slate-600">
                  <div>a. Era Barok</div>
                  <div>b. Era Romantik</div>
                  <div>c. Era Modern</div>
                  <div className="font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded inline-block">
                    *d. Era Klasik <span className="text-xs text-emerald-600 font-normal">(Tanda bintang * menandakan kunci jawaban benar)</span>
                  </div>
                </div>
              </div>

              {/* Question 2: MC with Italic */}
              <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-2 shadow-xs">
                <div className="font-semibold text-slate-900">
                  2. Siapakah komponis musik terkenal pada era Klasik yang menciptakan lagu <span className="italic">"Für Elise"</span>?
                </div>
                <div className="pl-4 space-y-1 text-slate-600">
                  <div>a. Johann Sebastian Bach</div>
                  <div className="font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded inline-block">
                    *b. Ludwig van Beethoven
                  </div>
                  <div>c. Wolfgang Amadeus Mozart</div>
                  <div>d. Franz Schubert</div>
                </div>
              </div>

              {/* Question 3: Table / Select From List */}
              <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-3 shadow-xs">
                <div className="font-semibold text-slate-900 flex items-center gap-2">
                  <TableIcon className="w-4 h-4 text-indigo-600" />
                  <span>3. Di kelas VII terdapat siswa yang berasal dari berbagai daerah. Mereka memiliki bahasa daerah dan adat istiadat yang berbeda. Tentukan Benar (B) atau Salah (S) untuk setiap pernyataan berikut:</span>
                </div>
                {/* Table Preview */}
                <div className="overflow-x-auto">
                  <table className="w-full text-xs border-collapse border border-slate-300">
                    <thead>
                      <tr className="bg-slate-200 text-slate-800">
                        <th className="border border-slate-300 px-3 py-2 text-left">Pernyataan</th>
                        <th className="border border-slate-300 px-3 py-2 w-20 text-center">B / S</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="border border-slate-300 px-3 py-2 text-slate-700">a. Perbedaan budaya dapat menjadi kekayaan masyarakat.</td>
                        <td className="border border-slate-300 px-3 py-2 text-center font-bold text-emerald-600 bg-emerald-50">B</td>
                      </tr>
                      <tr>
                        <td className="border border-slate-300 px-3 py-2 text-slate-700">b. Siswa harus berteman hanya dengan orang yang memiliki budaya sama.</td>
                        <td className="border border-slate-300 px-3 py-2 text-center font-bold text-rose-600 bg-rose-50">S</td>
                      </tr>
                      <tr>
                        <td className="border border-slate-300 px-3 py-2 text-slate-700">c. Menghormati perbedaan dapat menciptakan kerukunan.</td>
                        <td className="border border-slate-300 px-3 py-2 text-center font-bold text-emerald-600 bg-emerald-50">B</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className="text-[11px] text-indigo-600 font-medium">
                  ℹ️ Tabel di atas otomatis dikonversi menjadi gambar PNG beresolusi tinggi saat diimpor agar tampil sempurna di iSpring QuizMaker.
                </div>
              </div>

              {/* Kunci Jawaban Section Header */}
              <div className="font-bold text-slate-900 text-base pt-4 border-t border-slate-300">
                Kunci Jawaban
              </div>

              {/* Keys content */}
              <div className="bg-white p-4 rounded-xl border border-slate-200 font-mono text-xs text-slate-800 space-y-1">
                <div>1. d</div>
                <div>2. b</div>
                <div>3. a. B, b. S, c. B</div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-slate-100 bg-slate-50 flex items-center justify-between">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 font-semibold text-xs transition-colors cursor-pointer"
          >
            Tutup
          </button>
          <button
            onClick={() => {
              onDownload();
              onClose();
            }}
            className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs flex items-center gap-2 shadow-sm transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4" />
            Unduh Template Word (.docx)
          </button>
        </div>
      </div>
    </div>
  );
};

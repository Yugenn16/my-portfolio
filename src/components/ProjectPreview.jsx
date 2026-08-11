import { Heart, QrCode } from 'lucide-react'

const QR_GRID = [
  [1, 1, 1, 0, 1, 1, 1],
  [1, 0, 1, 0, 1, 0, 1],
  [1, 1, 1, 0, 1, 1, 1],
  [0, 0, 0, 1, 0, 0, 0],
  [1, 0, 1, 0, 1, 0, 1],
  [0, 1, 0, 1, 0, 1, 0],
  [1, 1, 1, 0, 0, 1, 0],
]

function QrPreview() {
  return (
    <div className="flex items-center justify-center gap-5 p-6">
      <div className="flex w-40 flex-col rounded-2xl border border-slate-200 bg-white p-3 shadow-lg dark:border-slate-700 dark:bg-slate-800">
        <div className="mb-2 flex items-center justify-between px-1">
          <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400">Asset Scanner</span>
          <QrCode className="h-4 w-4 text-indigo-500" aria-hidden="true" />
        </div>
        <div className="mb-2 flex items-center justify-center rounded-lg bg-slate-50 p-2 dark:bg-slate-900">
          <div className="grid grid-cols-7 gap-0.5 rounded bg-white p-1.5 dark:bg-slate-950">
            {QR_GRID.flatMap((row, r) =>
              row.map((cell, c) => (
                <span
                  key={`${r}-${c}`}
                  className={`h-1.5 w-1.5 rounded-[1px] ${cell ? 'bg-slate-800 dark:bg-white' : 'bg-transparent'}`}
                />
              )),
            )}
          </div>
        </div>
        <div className="space-y-1.5">
          {['Laptop #A-114', 'Projector #P-032', 'Table #T-208'].map((item) => (
            <div key={item} className="flex items-center justify-between rounded-md bg-slate-50 px-2 py-1.5 dark:bg-slate-900">
              <span className="text-[9px] font-medium text-slate-600 dark:text-slate-300">{item}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
            </div>
          ))}
        </div>
      </div>

      <div className="hidden space-y-2 sm:block">
        {['Registered assets', 'QR tags generated', 'Maintenance logs'].map((label, index) => (
          <div key={label} className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
            <span
              className={`flex h-4 w-4 items-center justify-center rounded-full text-[9px] font-bold text-white ${
                index === 0 ? 'bg-indigo-500' : index === 1 ? 'bg-violet-500' : 'bg-emerald-500'
              }`}
            >
              {index === 2 ? '✓' : String(index + 1)}
            </span>
            {label}
          </div>
        ))}
      </div>
    </div>
  )
}

function GearsPreview() {
  return (
    <div className="flex items-center justify-center gap-5 p-6">
      <div className="w-44 rounded-2xl border border-slate-200 bg-white p-4 shadow-lg dark:border-slate-700 dark:bg-slate-800">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400">Gears</span>
          <Heart className="h-4 w-4 fill-rose-500 text-rose-500" aria-hidden="true" />
        </div>
        <div className="space-y-2">
          <div className="ml-auto w-4/5 rounded-xl rounded-tr-sm bg-indigo-500 px-2.5 py-1.5 text-[10px] text-white">
            How are you feeling today?
          </div>
          <div className="w-4/5 rounded-xl rounded-tl-sm bg-slate-100 px-2.5 py-1.5 text-[10px] text-slate-700 dark:bg-slate-900 dark:text-slate-200">
            A little stressed, but I'm here.
          </div>
          <div className="ml-auto w-3/5 rounded-xl rounded-tr-sm bg-indigo-500 px-2.5 py-1.5 text-[10px] text-white">
            Let's breathe together. 🌿
          </div>
        </div>
        <div className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-slate-50 py-2 dark:bg-slate-900">
          {['😊', '😐', '😔'].map((emoji) => (
            <span key={emoji} className="text-sm" aria-hidden="true">
              {emoji}
            </span>
          ))}
        </div>
      </div>

      <div className="hidden flex-col gap-2 sm:flex">
        <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600 shadow dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
          <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
          Daily check-in
        </div>
        <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600 shadow dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
          <span className="h-2 w-2 rounded-full bg-sky-500" aria-hidden="true" />
          Mood streak · 6 days
        </div>
      </div>
    </div>
  )
}

const variants = {
  qrcode: QrPreview,
  gears: GearsPreview,
}

export default function ProjectPreview({ variant, image }) {
  if (image) {
    return (
      <div className="relative h-48 w-full overflow-hidden bg-slate-100 sm:h-52 dark:bg-slate-800">
        <img
          src={image}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </div>
    )
  }

  const Preview = variants[variant] ?? QrPreview
  return (
    <div className="relative h-48 w-full overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-violet-50 sm:h-52 dark:from-slate-800 dark:via-slate-900 dark:to-slate-800">
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(20rem 10rem at 90% 0%, rgba(99,102,241,0.12), transparent 60%), radial-gradient(16rem 10rem at 0% 100%, rgba(168,85,247,0.10), transparent 60%)',
        }}
      />
      <Preview />
    </div>
  )
}

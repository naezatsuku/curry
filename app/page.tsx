import { categories, totalCount, type Curry } from "./curries";

function SpiceMeter({ level }: { level: number }) {
  return (
    <span
      className="inline-flex items-center gap-0.5 text-sm"
      aria-label={`辛さレベル ${level}／5`}
      title={`辛さ ${level}／5`}
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <span
          key={i}
          className={i < level ? "opacity-100" : "opacity-20 grayscale"}
        >
          🌶️
        </span>
      ))}
    </span>
  );
}

function CurryCard({ curry }: { curry: Curry }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-amber-900/10 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg dark:border-amber-100/10 dark:bg-stone-900">
      {/* 画像枠（後から差し込む想定のプレースホルダー） */}
      <div className="relative flex aspect-4/3 w-full items-center justify-center overflow-hidden bg-linear-to-br from-amber-100 to-orange-200 dark:from-stone-800 dark:to-stone-700">
        {curry.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={curry.image}
            alt={curry.name}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex flex-col items-center gap-1 text-amber-700/50 dark:text-amber-200/30">
            <span className="text-4xl">🍛</span>
            <span className="text-xs font-medium tracking-wide">準備中</span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-base font-bold leading-snug text-stone-900 dark:text-amber-50">
            {curry.name}
          </h3>
        </div>
        <SpiceMeter level={curry.spice} />
        <p className="flex-1 text-sm leading-relaxed text-stone-600 dark:text-stone-300">
          {curry.desc}
        </p>
        <div className="flex flex-wrap gap-1.5 pt-1">
          {curry.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-800 dark:bg-amber-900/40 dark:text-amber-200"
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen w-full bg-amber-50 text-stone-900 dark:bg-stone-950 dark:text-amber-50">
      {/* ヒーロー */}
      <header className="relative overflow-hidden bg-linear-to-br from-orange-500 via-amber-500 to-yellow-500 px-6 py-20 text-center text-white sm:py-28">
        <div className="absolute inset-0 opacity-10" aria-hidden>
          <div className="absolute left-10 top-10 text-8xl">🍛</div>
          <div className="absolute bottom-10 right-10 text-8xl">🫓</div>
        </div>
        <div className="relative mx-auto max-w-3xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-amber-50/90">
            Naan × Curry
          </p>
          <h1 className="text-4xl font-black leading-tight drop-shadow-sm sm:text-6xl">
            ナンに合うカレー
            <span className="text-yellow-200">100</span>選
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-amber-50/95 sm:text-lg">
            もちもちのナンと相性抜群の濃厚カレーを、肉の種類別に{totalCount}品ご紹介。
            お気に入りの一皿を見つけてください。
          </p>
        </div>
      </header>

      {/* カテゴリーナビ（スクロール追従） */}
      <nav className="sticky top-0 z-20 border-b border-amber-900/10 bg-amber-50/90 backdrop-blur-md dark:border-amber-100/10 dark:bg-stone-950/90">
        <div className="mx-auto flex max-w-6xl gap-2 overflow-x-auto px-4 py-3">
          {categories.map((cat) => (
            <a
              key={cat.id}
              href={`#${cat.id}`}
              className="flex shrink-0 items-center gap-1.5 rounded-full border border-amber-900/15 bg-white px-4 py-1.5 text-sm font-semibold text-stone-700 transition-colors hover:bg-amber-100 hover:text-amber-900 dark:border-amber-100/15 dark:bg-stone-900 dark:text-stone-200 dark:hover:bg-stone-800"
            >
              <span>{cat.emoji}</span>
              <span>{cat.title.split("（")[0].split("・")[0]}</span>
              <span className="text-xs font-normal text-stone-400">
                {cat.curries.length}
              </span>
            </a>
          ))}
        </div>
      </nav>

      {/* 各カテゴリーセクション */}
      <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        {categories.map((cat) => (
          <section key={cat.id} id={cat.id} className="scroll-mt-24 pb-16">
            <div className="mb-6 border-l-4 border-orange-500 pl-4">
              <h2 className="flex flex-wrap items-center gap-x-3 gap-y-1 text-2xl font-bold sm:text-3xl">
                <span className="text-3xl">{cat.emoji}</span>
                {cat.title}
                <span className="rounded-full bg-orange-500 px-3 py-0.5 text-sm font-bold text-white">
                  {cat.curries.length}品
                </span>
              </h2>
              <p className="mt-2 text-sm text-stone-600 dark:text-stone-400">
                {cat.intro}
              </p>
            </div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {cat.curries.map((curry) => (
                <CurryCard key={curry.name} curry={curry} />
              ))}
            </div>
          </section>
        ))}
      </main>

      <footer className="border-t border-amber-900/10 bg-amber-100/50 px-6 py-10 text-center text-sm text-stone-500 dark:border-amber-100/10 dark:bg-stone-900 dark:text-stone-400">
        <p>🫓 ナンに合うカレー{totalCount}選 — お好みの一皿をどうぞ 🍛</p>
      </footer>
    </div>
  );
}

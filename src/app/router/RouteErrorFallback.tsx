import { useRouteError } from 'react-router-dom'

export function RouteErrorFallback() {
  const error = useRouteError()
  const isChunkError =
    error instanceof TypeError && error.message.includes('Failed to fetch dynamically imported module')

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-950 px-5 text-center text-zinc-100">
      <div className="max-w-md rounded-2xl border border-zinc-800 bg-zinc-900/70 p-6">
        <h1 className="text-lg font-semibold text-white">Не вдалося відкрити сторінку</h1>
        <p className="mt-2 text-sm text-zinc-400">
          {isChunkError
            ? 'Перевірте підключення до мережі або оновіть сторінку, якщо застосунок щойно оновився.'
            : 'Сталася непередбачена помилка під час завантаження розділу.'}
        </p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="mt-5 cursor-pointer rounded-lg bg-violet-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-violet-500"
        >
          Оновити сторінку
        </button>
      </div>
    </div>
  )
}
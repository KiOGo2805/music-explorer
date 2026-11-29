# Music Explorer

Вебзастосунок для пошуку музики, відкриття нових виконавців і створення персональних плейлистів. Інтерфейс побудований на React 19, TypeScript, Vite та Tailwind CSS v4.

- **Deployed version:** [https://kiogo2805.github.io/music-explorer/](https://kiogo2805.github.io/music-explorer/)

## Предметна область

Music Explorer працює з каталогом треків і виконавців публічного **Audius REST API v1** (режим read-only). Можна переглядати каталог, сторінки треків і артистів, слухати аудіостріми, зберігати обране та керувати власними плейлистами.

## Локальний запуск

Потрібен Node.js 22.22 або новіший.

```bash
npm ci
npm run dev
```

Для перевірок і production-збірки:

```bash
npm run lint
npm run build
npm run preview
```

## Деплой

Workflow у `.github/workflows/deploy.yml` автоматично перевіряє лінтер, збирає застосунок на кожен push до main та публікує dist у GitHub Pages. Для сумісності зі статичним хостингом використовується HashRouter.

## Архітектура feature-first

Код згрупований за призначенням із односпрямованим потоком залежностей (`app → pages → features → entities`, `shared` як базовий шар):

- **`app`** — `QueryClient` провайдер, маршрути з lazy-завантаженням сторінок і спільний layout із аудіоплеєром;
- **`pages`** — сторінки маршрутів (`/tracks`, `/tracks/:trackId`, `/artists/:artistId`, `/playlists`, `/playlists/:playlistId`, `/favorites`);
- **`features`** — перевикористовувані інтерактивні компоненти (`TrackCard`);
- **`entities`** — доменні моделі (`Track`, `Artist`, `Playlist`) та Zod-схеми валідації;
- **`shared`** — HTTP-клієнт, шар доступу до даних за патерном Repository (`IMusicRepository`, `AudiusMusicRepository` з ізольованим мапінгом `DTO → Domain`), Zustand store та базові UI-компоненти.

## Керування станом

- **TanStack Query (server state):** завантаження треків і виконавців, кешування за ключами запитів, повторні спроби (`refetch`) та залежні запити (`dependent queries` на сторінці артиста).
- **Zustand + `persist` (client/UI state):** зберігає в `localStorage` обрані треки, плейлисти, активний трек плеєра, гучність і стан вимкнення звуку (`isMuted`). Прапорець відтворення (`isPlaying`) навмисно не зберігається між перезавантаженнями сторінки.
- **URL state (`useSearchParams`):** параметри пошуку, жанру, сортування та пагінації зберігаються в рядку запиту.

## Примітка

CRUD-операції (створення/редагування/видалення плейлистів і обраного) реалізовані для client-owned сутностей у Zustand + localStorage з обгорткою у TanStack Query useMutation.

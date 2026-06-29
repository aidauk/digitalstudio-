# DigitalStudio — деплой на GitHub Pages

Многостраничный сайт: версии RU и UZ, отдельные страницы под каждую услугу, SEO-разметка, `sitemap.xml` и `robots.txt`.

## Структура

```
digitalstudio-site/
├── index.html                      # RU — главная
├── website-development/index.html  # RU — разработка сайтов
├── telegram-bots/index.html        # RU — Telegram-боты
├── seo-promotion/index.html        # RU — SEO
├── uz/
│   ├── index.html                  # UZ — bosh sahifa
│   ├── sayt-ishlab-chiqish/        # UZ — sayt ishlab chiqish
│   ├── telegram-botlar/            # UZ — Telegram-botlar
│   └── seo-rivojlantirish/         # UZ — SEO
├── assets/
│   ├── css/style.css               # общие стили
│   └── js/main.js                  # форма заявки → Telegram
├── sitemap.xml                     # карта сайта + hreflang
├── robots.txt                      # для поисковых роботов
├── 404.html                        # страница ошибки
└── .nojekyll                       # отключает Jekyll на GitHub Pages
```

## ВАЖНО перед публикацией

Во всех файлах указан плейсхолдер URL `https://USERNAME.github.io/digitalstudio/`.
Замените его на свой реальный адрес в файлах: всех `index.html`, `sitemap.xml`, `robots.txt`.

Замените `USERNAME` на ваш GitHub-логин и `digitalstudio` на имя репозитория.

### Быстрая замена (PowerShell, из папки сайта)

```powershell
$base = "https://ВАШЛОГИН.github.io/ВАШРЕПО"
Get-ChildItem -Recurse -Include *.html,*.xml,*.txt | ForEach-Object {
  (Get-Content $_.FullName -Raw) -replace 'https://USERNAME\.github\.io/digitalstudio', $base | Set-Content $_.FullName -NoNewline -Encoding UTF8
}
```

## Публикация на GitHub Pages

1. Создайте репозиторий на GitHub (например `digitalstudio`).
2. Залейте содержимое папки `digitalstudio-site` в корень репозитория:

```bash
cd digitalstudio-site
git init
git add .
git commit -m "DigitalStudio multilingual site"
git branch -M main
git remote add origin https://github.com/ВАШЛОГИН/digitalstudio.git
git push -u origin main
```

3. На GitHub: **Settings → Pages → Build and deployment**
   - Source: **Deploy from a branch**
   - Branch: **main** / **/(root)** → Save
4. Через 1–2 минуты сайт будет доступен по адресу `https://ВАШЛОГИН.github.io/digitalstudio/`.

## После публикации (для индексации)

1. Откройте `https://ВАШЛОГИН.github.io/digitalstudio/sitemap.xml` — должен открываться.
2. Добавьте сайт в **Google Search Console** → отправьте `sitemap.xml`.
3. Добавьте в **Яндекс.Вебмастер** → отправьте `sitemap.xml`.
4. Проверьте hreflang: RU и UZ страницы ссылаются друг на друга — это убирает конфликт дублей в поиске.

## Если используете кастомный домен

- В **Settings → Pages → Custom domain** укажите домен (например `digitalstudio.uz`).
- Создайте файл `CNAME` в корне с содержимым `digitalstudio.uz`.
- Замените `USERNAME.github.io/digitalstudio` на `digitalstudio.uz` во всех URL (см. скрипт выше).
```

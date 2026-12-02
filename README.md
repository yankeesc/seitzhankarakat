# MyPortfolio — №13 зертханалық жұмыс

Личный сайт-портфолио на HTML, CSS и JS (5 страниц, на казахском языке).

## Структура
```
MyPortfolio/
├── index.html        — Басты бет (hero + блок с HeyGen-аватаром)
├── about.html        — Мен туралы
├── skills.html       — Дағдылар
├── portfolio.html    — Портфолио (фильтр карточек)
├── contact.html      — Байланыс (демо-форма с проверкой)
├── css/style.css
├── js/script.js      — бургер-меню, тёмная тема, анимации, фильтр, проверка формы
├── images/           — сюда положить profile.jpg (своё фото)
├── documents/        — resume.html (шаблон) → resume.pdf
└── videos/avatar.mp4 — видео из HeyGen
```

## Что заменить на свои данные
1. Везде `Аты Тегі` → своё имя и фамилию (Ctrl+Shift+H в VS Code — замена во всех файлах).
2. Всё, что в `[квадратных скобках]` → свои данные (университет, специальность, курс и т.д.).
3. `example@mail.com`, `@username`, ссылки github/t.me/instagram → свои.
4. Положить своё фото как `images/profile.jpg`.
5. Заменить `videos/avatar.mp4` своим видео из HeyGen.
6. Отредактировать `documents/resume.html`, открыть в браузере → Ctrl+P → «Сохранить как PDF» → `documents/resume.pdf`.

## Запуск
VS Code → File → Open Folder → MyPortfolio → расширение Live Server → правой кнопкой по index.html → Open with Live Server.

## Публикация (Vercel)
1. GitHub → New repository `my-portfolio` → Add file → Upload files → перетащить **содержимое** папки MyPortfolio → Commit.
2. vercel.com → Sign Up (Hobby, Continue with GitHub) → Add New → Project → Import `my-portfolio`.
3. Framework Preset: **Other**, остальное по умолчанию → Deploy.
4. Скопировать ссылку вида `https://имя-фамилия.vercel.app`.

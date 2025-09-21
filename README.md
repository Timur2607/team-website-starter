
# Командный мини‑сайт (Вариант 2: HTML/CSS/JS)

Готовый каркас для выполнения задания. Структура модульная: главная, галерея, форма связи и стили.

## Быстрый старт
1) Откройте `src/index.html` в браузере — или запустите локальный сервер (например, `python -m http.server -d src 5173` и откройте http://localhost:5173).
2) Редактируйте модули по ролям (см. ниже).
3) Делайте коммиты в свои feature‑ветки и открывайте Pull Request в `dev`.

## Распределение ролей (пример)
- **Главная** — `src/index.html`, секции hero/о команде/контакты.
- **Галерея** — `src/gallery.html`, `src/js/gallery.js` (лайтбокс).
- **Форма связи** — `src/contact.html`, `src/js/contact.js` (валидация).
- **Стили** — `src/css/main.css` (переменные, сетки, адаптив).

## Структура
```
src/
  index.html        # Главная
  gallery.html      # Галерея
  contact.html      # Обратная связь
  css/
    main.css
  js/
    gallery.js
    contact.js
assets/
  images/           # положите сюда картинки галереи
docs/
  TESTPLAN.md       # чек‑лист тестирования
  CONTRIBUTING.md   # git‑поток, правила PR
tests/
  lighthouse.md     # идеи для проверки доступности/перформанса
.github/
  PULL_REQUEST_TEMPLATE.md
  CODEOWNERS
  workflows/
    html-validate.yml
  ISSUE_TEMPLATE/
    feature.md
    bug.md
```

## Git‑поток (рекомендуется)
- `main` — стабильная версия, только релизы.
- `dev` — интеграция модулей.
- `feature/<краткое‑имя>` — работа каждого участника.

### Быстрые команды
```bash
git init
git checkout -b dev
git checkout -b feature/homepage
# правки...
git add . && git commit -m "feat(home): начальная секция hero"
git push -u origin feature/homepage
# затем открываем PR -> dev
```

## Скриншоты, которые стоит приложить к отчёту
- Создание репозитория и его настройки (ветви/PR rules).
- `.gitignore`.
- Дерево каталогов.
- Список веток.
- Страница задачи/issue с модулем участника.
- Коммиты и локальная разработка.
- Страница Pull Request + комментарии код‑ревью.
- Запуск сайта/тесты (результат в браузере).

PostCSS — это конвейер обработки CSS.

Он:
• берет CSS до
• пропускает через плагины
• отдает CSS после

Что делает Autoprefixer

Он:
• анализирует CSS
• смотрит target browsers
• сам добавляет префиксы

Tailwind + PostCSS + Autoprefixer = стандарт

JSX
↓
Tailwind (генерация классов)
↓
PostCSS (pipeline)
↓
Autoprefixer (браузеры)
↓
CSS для продакшена

Итого:

    •	PostCSS — конвейер обработки CSS
    •	Autoprefixer — адаптация под браузеры
    •	Tailwind — генератор utility-CSS
    •	Vite — быстрый UI-рантайм
    •	ui/ — изолированная фабрика компонентов
    •	отдельный package.json — норма монорепо

MAJESTÉ — Premium Automotive Marketplace

Открытие:
1. Распакуйте архив.
2. Откройте index.html в Chrome / Edge / Яндекс Браузере.
3. Для загрузки фотографий и шрифтов требуется интернет.

Содержимое:
- 30 брендов.
- 600 демонстрационных предложений (20 на бренд).
- Фото марок и моделей загружаются из Wikimedia Commons при наличии интернета; ссылка на источник и лицензия показываются у найденных изображений.
- Поиск, фильтры, сортировка, избранное и подгрузка каталога.
- Карточки с характеристиками.
- Визуальный выбор цвета кузова и салона.
- Адаптивная верстка для компьютера и смартфона.
- Отдельная страница сервисного центра (`service.html`) с описанием услуг, демонстрационным каталогом запчастей и формой предварительного запроса. Каталог фильтруется по марке, модели и категории; выбранную деталь можно перенести в запрос.
- В галерее есть фильтры стран и примеры автоцентров/экспозиций: Mercedes-Benz World в Англии, Hyundai в Южной Корее, Lamborghini в Дубае, Tesla в США, Cité de l'Automobile во Франции, исторические автосалоны Сиднея, Dubai Motor Show и New York Auto Show, Audi Forum и Porsche Zentrum в Германии, Rolls-Royce в Гонконге, Museo Enzo Ferrari в Италии. Это сторонние площадки и архивные выставки, а не филиалы MAJESTÉ или подтверждённые адреса дилеров. Фотографии Wikimedia Commons подписаны ссылками на оригиналы и лицензии; соблюдайте условия CC BY/CC BY-SA при публикации.
- Карточки команды и два новых мужских менеджера демонстрационные; портреты менеджеров пользователя сохранены в `assets/sales-manager-one.png` и `assets/sales-manager-two.png`.
- Фото основателя/директора, персонального консультанта и инженера заменены на изображения пользователя (`assets/majeste-director.png`, `assets/samira-consultant.png`, `assets/aziza-engineer.png`); фотографии двух карточек менеджеров продаж/по работе с клиентами переставлены местами.
- Фотографии деталей — иллюстрации по категориям, а не фотографии подтверждённых товаров или конкретных комплектаций. Ссылки на автора и лицензию отображаются прямо на фото в каталоге.

Атрибуция фотографий запчастей (Wikimedia Commons):
- `assets/part-brake-disc.jpg` — David Monniaux, [исходник](https://commons.wikimedia.org/wiki/File:Disk_brake_dsc03682.jpg), [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/).
- `assets/part-brake-pads.jpg` — A7N8X, [исходник](https://commons.wikimedia.org/wiki/File:Brake_pad.jpg), [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/).
- `assets/part-alloy-wheel.jpg` — Ruben de Rijcke, [исходник](https://commons.wikimedia.org/wiki/File:Alloy_wheel_mercury.jpg), [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/).
- `assets/part-tire.jpg` — Anselm Schüler, [исходник](https://commons.wikimedia.org/wiki/File:Large_tyre.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
- `assets/part-oil-filter.jpg` — Nutzdatenbegleiter, [исходник](https://commons.wikimedia.org/wiki/File:Kfz-oelfilter-muenze.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
- `assets/part-battery.jpg` — Shaddack, [исходник](https://commons.wikimedia.org/wiki/File:Photo-CarBattery.jpg), общественное достояние.
- Фото галереи городов: Dubai Motor Show 2009 — GENR12, CC BY-SA 3.0; Mercedes-Benz World (Суррей, Англия) — Supermac1961, CC BY 2.0; New York Auto Show 2013 — Alexisrael, CC BY-SA 3.0. Ссылки на источники и лицензии находятся под карточками.
- Cité de l'Automobile (Мюлуз, Франция) — Arnaud 25, CC0; Sydney showrooms (Вуллумулу, 1938) — Sam Hood, общественное достояние, из коллекции State Library of NSW. Источники указаны в карточках галереи.
- Изображения Hyundai (Южная Корея), Lamborghini (Дубай) и Tesla (США) предоставлены пользователем и сохранены в `assets/showroom-hyundai-korea.png`, `assets/showroom-lamborghini-dubai.png` и `assets/showroom-tesla-usa.png`.

ВАЖНО:
Каталог автомобилей и запчастей, а также все цены демонстрационные, не являются реальными объявлениями и не подтверждают наличие товаров. 20 карточек каждого бренда формируются из моделей и вариантов комплектации; перед коммерческим запуском замените их подтверждёнными автомобилями, товарами, ценами и фотографиями. Для запчастей обязательно проверяйте совместимость по VIN.

Контакты:
В начале app.js измените объект CONTACT:
- phoneDisplay — номер для показа
- phoneHref — номер для tel: без пробелов
- instagram — имя профиля без @
- telegram — имя профиля без @

Формы подбора и сервисной страницы открывают почтовое приложение и не сохраняют заявки на сайте. Перед публикацией задайте действующий адрес и подключите серверную обработку заявок.

Цветовой конфигуратор:
Это демонстрационный визуальный выбор. Изменение цвета сейчас не перекрашивает исходную фотографию как настоящий 3D-конфигуратор. Для реалистичной смены окраски и отделки потребуется набор отдельных изображений/3D-модель для каждой комплектации.

Публикация на majeste.uz:
Нужны домен, хостинг/VPS, загрузка файлов и настройка DNS/HTTPS. Этот архив — frontend; для реальных объявлений, авторизации, управления продавцами и заявок потребуется backend и база данных.

// MAJESTÉ — contact details: replace these placeholders before publishing.
const CONTACT = {
  phoneDisplay: "Добавьте номер телефона",
  phoneHref: "",
  email: "majeste@mail.uz",
  instagram: "your_instagram",
  telegram: "your_telegram"
};
const DATA = {"brands": [{"name": "Aston Martin", "logo": "AM", "models": ["DBX", "DBX707", "DB12", "DB11", "Vantage", "Vanquish", "DBS", "Valhalla"]}, {"name": "Audi", "logo": "AUDI", "models": ["Q8", "Q7", "Q5", "Q3", "A8", "A7", "A6", "A5", "A4", "RS6", "RS7", "e-tron GT"]}, {"name": "BMW", "logo": "BMW", "models": ["X7", "X6", "X5", "X3", "X1", "7 Series", "5 Series", "3 Series", "i7", "i5", "M3", "M4"]}, {"name": "Bentley", "logo": "B", "models": ["Bentayga", "Flying Spur", "Continental GT", "Continental GTC", "Batur", "Mulsanne"]}, {"name": "Bugatti", "logo": "BUGATTI", "models": ["Tourbillon", "Chiron", "Chiron Super Sport", "Divo", "Bolide", "Mistral"]}, {"name": "Brabus", "logo": "BRABUS", "models": ["G 800", "G 900 Rocket", "800 Adventure XLP", "B50", "900 Rocket Edition", "E V12"]}, {"name": "Cadillac", "logo": "CAD", "models": ["Escalade", "Escalade-V", "Lyriq", "Celestiq", "XT6", "CT5-V Blackwing"]}, {"name": "Chevrolet", "logo": "CHEVY", "models": ["Tahoe", "Suburban", "Corvette Z06", "Camaro", "Silverado", "Blazer EV", "Traverse"]}, {"name": "Dodge", "logo": "DODGE", "models": ["Charger", "Challenger", "Durango SRT", "RAM TRX", "Hornet", "Viper"]}, {"name": "Ferrari", "logo": "F", "models": ["Purosangue", "296 GTB", "296 GTS", "Roma", "SF90 Stradale", "812 Competizione", "F8 Tributo", "Daytona SP3"]}, {"name": "Ford", "logo": "FORD", "models": ["F-150 Raptor", "Bronco", "Mustang GT", "Mustang Dark Horse", "Explorer", "Expedition", "Ranger Raptor", "Transit"]}, {"name": "Genesis", "logo": "GENESIS", "models": ["GV80", "GV70", "G90", "G80", "GV60", "G70"]}, {"name": "GMC", "logo": "GMC", "models": ["Hummer EV", "Yukon Denali", "Sierra 1500", "Sierra HD", "Acadia", "Canyon"]}, {"name": "Honda", "logo": "H", "models": ["Pilot", "CR-V", "Accord", "Civic Type R", "Passport", "Odyssey", "Ridgeline"]}, {"name": "Hyundai", "logo": "HYUNDAI", "models": ["Palisade", "Santa Fe", "Tucson", "Ioniq 5 N", "Ioniq 6", "Staria", "Sonata"]}, {"name": "Jeep", "logo": "JEEP", "models": ["Grand Wagoneer", "Grand Cherokee", "Wrangler Rubicon", "Gladiator", "Wagoneer", "Compass"]}, {"name": "McLaren", "logo": "MCLAREN", "models": ["Artura", "750S", "GT", "GTS", "570S", "Senna"]}, {"name": "Land Rover", "logo": "LR", "models": ["Range Rover", "Range Rover Sport", "Defender 110", "Defender 130", "Discovery", "Velar", "Evoque"]}, {"name": "Lexus", "logo": "LEXUS", "models": ["LX 600", "GX 550", "RX 500h", "LS 500", "LC 500", "ES 350", "LM 350h"]}, {"name": "Maserati", "logo": "M", "models": ["Grecale", "Levante", "MC20", "GranTurismo", "GranCabrio", "Quattroporte"]}, {"name": "Mercedes-Benz", "logo": "MB", "models": ["G 63 AMG", "GLS 600 Maybach", "S 580", "S 680 Maybach", "E-Class", "GLE 450", "GLC 300", "AMG GT", "EQS SUV", "Sprinter"]}, {"name": "Nissan", "logo": "N", "models": ["Patrol", "GT-R", "Z", "Pathfinder", "Armada", "Navara", "X-Trail"]}, {"name": "Porsche", "logo": "P", "models": ["911 Carrera", "911 Turbo S", "Taycan Turbo", "Cayenne", "Cayenne Coupe", "Panamera", "Macan EV", "718 Cayman GT4"]}, {"name": "RAM", "logo": "RAM", "models": ["1500 TRX", "1500 Limited", "2500 Power Wagon", "3500 Heavy Duty", "1500 Rebel", "ProMaster"]}, {"name": "Rolls-Royce", "logo": "RR", "models": ["Cullinan", "Ghost", "Phantom", "Spectre", "Wraith", "Dawn"]}, {"name": "Tesla", "logo": "T", "models": ["Model S Plaid", "Model 3 Performance", "Model X Plaid", "Model Y", "Cybertruck", "Roadster"]}, {"name": "Toyota", "logo": "TOYOTA", "models": ["Land Cruiser 300", "Land Cruiser Prado", "Sequoia", "Tundra", "Tacoma", "Camry", "Alphard", "Hilux", "GR Supra"]}, {"name": "Volkswagen", "logo": "VW", "models": ["Touareg", "Teramont", "Tiguan", "Golf R", "ID. Buzz", "Amarok", "Transporter"]}, {"name": "Volvo", "logo": "VOLVO", "models": ["XC90", "XC60", "EX90", "EX30", "S90", "V90 Cross Country"]}, {"name": "Zeekr", "logo": "ZEEKR", "models": ["001", "009", "X", "7X", "001 FR", "Mix"]}], "photos": ["photo-1503376780353-7e6692767b70", "photo-1555215695-3004980ad54e", "photo-1618843479313-40f8afb4b4d8", "photo-1614200187524-dc4b892acf16", "photo-1519641471654-76ce0107ad1b", "photo-1533473359331-0135ef1b58bf", "photo-1592805723127-0049e5a5b7a1", "photo-1606664515524-ed2f786a0bd6", "photo-1603584173870-7f23f3139f3", "photo-1621007947382-bb3c3994e3fb", "photo-1605893477799-b99e3b8b93fe", "photo-1563720223185-11003d516935"]};
const brandInfo = DATA.brands;
const variants = ["Premium","Luxury","Exclusive","Black Edition","Signature","Sport","Ultimate","Executive"];
const COPY = {
 ru: {
  "nav.cars":"Автомобили","nav.brands":"Бренды","nav.concierge":"Персональный подбор","nav.testDrive":"Тест-драйв","nav.team":"Команда","nav.contacts":"Контакты","nav.contactCta":"Связаться","favorites.title":"Показать избранные автомобили",
  "hero.title":"Больше, чем<br><em>просто автомобиль.</em>","hero.description":"Откройте коллекцию автомобилей, где выразительный дизайн, инженерное мастерство и высокий уровень комфорта встречаются в каждой детали.","hero.explore":"Исследовать коллекцию","hero.brands":"Открыть бренды",
  "showroom.eyebrow":"ARCHITECTURE & AUTOMOTIVE","showroom.title":"Пространство<br><em>для выдающихся машин.</em>","showroom.description":"Архитектурный ориентир: современный стеклянный автомобильный центр с экспозицией машин. Это фотография Mercedes-Benz World в Brooklands, а не фактический адрес или здание MAJESTÉ.","showroom.imageAlt":"Современный стеклянный автомобильный центр Mercedes-Benz World в Brooklands; перед фасадом припаркованы автомобили","showroom.caption":"Mercedes-Benz World · Brooklands","showroom.credit":"Ian Capper · CC BY-SA 2.0 · источник","showroom.audiAlt":"Audi Forum в Ингольштадте, Германия","showroom.audiTitle":"Audi Forum · Германия","showroom.audiLocation":"Ингольштадт","showroom.rollsAlt":"Ночной шоурум Rolls-Royce в Гонконге","showroom.rollsTitle":"Rolls-Royce · Гонконг","showroom.rollsLocation":"Ваньчай","showroom.porscheAlt":"Здание Porsche Zentrum в Мюнхене, Германия","showroom.porscheTitle":"Porsche Zentrum · Германия","showroom.porscheLocation":"Мюнхен",
  "trust.brands":"мировых брендов","trust.cars":"автомобильных предложений","trust.experience":"пространство для выбора",
  "catalog.title":"Выберите свой <em>характер.</em>","catalog.description":"Ищите по марке и модели, сравнивайте характеристики и настраивайте выдачу по цене, году, пробегу и другим параметрам.",
  "search.filters":"РАСШИРЕННЫЙ ПОИСК","search.clear":"Сбросить всё ↺","search.query":"Поиск автомобиля","search.queryPlaceholder":"Марка, модель или комплектация","search.brand":"Бренд","search.allBrands":"Все бренды","search.body":"Тип кузова","search.anyBody":"Любой тип","search.engine":"Тип двигателя","search.anyEngine":"Любой двигатель","search.transmission":"Коробка передач","search.anyTransmission":"Любая","search.price":"Цена, USD","search.from":"От","search.to":"До","search.year":"Год выпуска","search.anyYear":"Любой год","search.year2025":"2025 и новее","search.year2023":"2023 и новее","search.year2020":"2020 и новее","search.mileage":"Пробег, км","search.drive":"Привод","search.anyDrive":"Любой","search.demoNote":"Каталог демонстрационный: наличие, пробег и цены не являются подтверждёнными предложениями.","search.resultsLabel":"В КАТАЛОГЕ","search.sortRecommended":"Рекомендуемые","search.sortCheap":"Сначала дешевле","search.sortExpensive":"Сначала дороже","search.sortNew":"Сначала новее","search.typeAll":"Все","search.typeSUV":"Внедорожники","search.typeSedan":"Седаны","search.typeCoupe":"Купе","search.typeSport":"Спорткары","search.typePickup":"Пикапы","search.typeCommercial":"Коммерческие","search.emptyTitle":"Автомобили не найдены","search.emptyText":"Измените параметры поиска и попробуйте ещё раз.","search.loadMore":"Показать ещё автомобили","search.carCount":"автомобилей","search.details":"Подробнее",
  "body.suv":"SUV / Внедорожник","body.sedan":"Седан","body.coupe":"Купе","body.sport":"Спорткар","body.pickup":"Пикап","body.convertible":"Кабриолет","body.minivan":"Минивэн","body.van":"Фургон","body.truck":"Грузовик","body.wagon":"Универсал",
  "engine.petrol":"Бензин","engine.diesel":"Дизель","engine.hybrid":"Гибрид","engine.electric":"Электро","transmission.auto":"Автомат","transmission.manual":"Механика","transmission.word":"коробка","drive.awd":"Полный","drive.rwd":"Задний","drive.fwd":"Передний","drive.word":"привод",
  "brands.title":"Легендарные <em>имена.</em>","brands.description":"Выберите марку, чтобы посмотреть её модели и открыть подходящие предложения коллекции.","brands.search":"Найти бренд...","brands.total":"30 МАРОК","brands.offers":"ПРЕДЛОЖЕНИЙ",
  "concierge.eyebrow":"MAJESTÉ CONCIERGE","concierge.title":"Ваш автомобиль.<br><em>Ваши правила.</em>","concierge.description":"Персональный консультант уточнит ваши пожелания, сравнит доступные варианты и поможет подобрать комплектацию под ваш образ жизни.","concierge.point1":"Подбор по бюджету, марке и типу автомобиля","concierge.point2":"Сравнение комплектаций и консультация по характеристикам","concierge.point3":"Связь с командой до и после выбора автомобиля","concierge.cta":"Обсудить подбор","selection.name":"Ваше имя","selection.namePlaceholder":"Как к вам обращаться?","selection.vehicle":"Какой автомобиль ищете?","selection.vehiclePlaceholder":"Марка и модель","selection.budget":"Бюджет, USD","selection.budgetPlaceholder":"Например, 80000","selection.contact":"Телефон или мессенджер","selection.contactPlaceholder":"+998 или @username","selection.submit":"Отправить запрос","selection.note":"Откроется ваше почтовое приложение; заявка не сохраняется на сайте.",
  "testDrive.eyebrow":"BEHIND THE WHEEL","testDrive.title":"Почувствуйте<br><em>свой следующий автомобиль.</em>","testDrive.description":"Выберите марку, модель и удобное время. Команда MAJESTÉ свяжется с вами, чтобы подтвердить доступность автомобиля и согласовать детали тест-драйва.","testDrive.step1":"Выберите интересующий автомобиль","testDrive.step2":"Укажите удобную дату и время","testDrive.step3":"Получите подтверждение от команды","testDrive.formEyebrow":"YOUR DRIVE STARTS HERE","testDrive.formTitle":"Запросить тест-драйв","testDrive.brand":"Марка","testDrive.chooseBrand":"Выберите марку","testDrive.model":"Модель","testDrive.chooseModel":"Сначала выберите марку","testDrive.date":"Желаемая дата","testDrive.time":"Время","testDrive.chooseTime":"Выберите время","testDrive.name":"Ваше имя","testDrive.namePlaceholder":"Имя и фамилия","testDrive.contact":"Телефон или мессенджер","testDrive.contactPlaceholder":"+998 или @username","testDrive.submit":"Запросить время","testDrive.note":"Это предварительный запрос, а не подтверждённая запись. Заявка откроется в почтовом приложении.",
  "team.eyebrow":"THE PEOPLE BEHIND MAJESTÉ","team.title":"Люди, которым<br><em>можно доверять.</em>","team.description":"Консультанты, инженеры и специалисты сервиса объединены общей целью — сделать выбор автомобиля внимательным, понятным и комфортным.","team.director":"ОСНОВАТЕЛЬ И ДИРЕКТОР","team.mark.bio":"Основатель концепции MAJESTÉ. Формирует стандарты сервиса и следит за тем, чтобы каждая консультация была внимательной и соответствовала уровню бренда.","team.mark.specialty":"Стратегия и клиентский опыт","team.mark.alt":"Портрет основателя и директора MAJESTÉ (иллюстрация)","team.advisor.role":"ПЕРСОНАЛЬНЫЙ КОНСУЛЬТАНТ","team.advisor.bio":"Помогает сформулировать требования к автомобилю, сравнивает подходящие модели и сопровождает клиента на каждом этапе подбора.","team.advisor.specialty":"Индивидуальный подбор","team.advisor.alt":"Иллюстративный портрет персонального консультанта",  "team.engineer.role":"АВТОМОБИЛЬНЫЙ ИНЖЕНЕР","team.engineer.bio":"Разбирается в технических характеристиках, силовых установках и оснащении, чтобы объяснить сложные детали простым языком.","team.engineer.specialty":"Техника и комплектации","team.engineer.alt":"Иллюстративное фото инженера-девушки","team.mechanic.role":"МАСТЕР СЕРВИСА","team.mechanic.bio":"Проводит первичную техническую оценку и помогает понять, на что обратить внимание при осмотре автомобиля.","team.mechanic.specialty":"Диагностика и осмотр","team.mechanic.alt":"Иллюстративное фото автомеханика","team.manager.role":"МЕНЕДЖЕР ПО РАБОТЕ С КЛИЕНТАМИ","team.manager.bio":"Координирует консультации, помогает уточнить наличие и организует удобную связь с нужным специалистом.","team.manager.specialty":"Клиентский сервис","team.manager.alt":"Иллюстративный портрет менеджера по работе с клиентами",  "team.office.role":"ОФИС-МЕНЕДЖЕР","team.office.bio":"Организует работу офиса и помогает подготовить встречу, документы и необходимые материалы к консультации.","team.office.specialty":"Координация офиса","team.office.alt":"Иллюстративный портрет офис-менеджера","team.salesDirector.role":"ГЛАВНЫЙ МЕНЕДЖЕР ПО ПРОДАЖАМ","team.salesDirector.bio":"Продал более 100 автомобилей за год и помогает клиентам выбрать автомобиль под бюджет, стиль жизни и долгосрочные планы.","team.salesDirector.specialty":"Продажи и премиальный сервис · 100+ автомобилей за год","team.salesDirector.alt":"Каримов Абдулазиз — главный менеджер продаж","team.disclaimer":"Имена и фотографии команды демонстрационные и не подтверждают наличие реальных сотрудников автосалона.",
  "ai.launcher":"AI-помощник","ai.title":"MAJESTÉ Assistant","ai.placeholder":"Напишите марку или модель...","ai.porsche":"Найти Porsche","ai.suv":"Показать SUV","ai.manager":"Связаться с менеджером","ai.welcome":"Здравствуйте! Я могу подобрать автомобиль по марке, модели или типу кузова. Напишите, например: «BMW SUV» или «Porsche».","ai.noResults":"По вашему запросу подходящих вариантов не найдено. Уточните марку, модель или бюджет.","ai.results":"Нашёл варианты в демонстрационном каталоге. Выберите автомобиль в карточке или спросите о другой модели.","ai.managerReply":"Каримов Абдулазиз — главный менеджер продаж. Запрос можно отправить ему и отделу продаж по электронной почте.","ai.managerSubject":"Связь с главным менеджером продаж","ai.managerBody":"Здравствуйте! Хочу получить консультацию по подбору автомобиля.",
  "contact.eyebrow":"GET IN TOUCH","contact.title":"Начните с <em>разговора.</em>","contact.description":"Свяжитесь с нами, чтобы обсудить подбор, задать вопросы о моделях или договориться о персональной консультации.","contact.phone":"ТЕЛЕФОН","contact.email":"ЭЛЕКТРОННАЯ ПОЧТА","contact.address":"АДРЕС","contact.demoAddress":"Ташкент, Узбекистан · демонстрационный адрес","contact.mapTitle":"Карта Ташкента","contact.mapNote":"Карта показывает центр Ташкента, а не точное местоположение автосалона.","contact.disclaimer":"Телефон, почта и адрес демонстрационные. Перед публикацией подтвердите сведения и укажите официальные контакты.",
  "detail.tag":"MAJESTÉ SELECTION","detail.configTitle":"ОБРАЗЦЫ ОТТЕНКОВ","detail.exterior":"Цвет кузова","detail.interior":"Цвет салона","detail.configNote":"Это только образцы цветов: фото автомобиля не перекрашивается. Наличие оттенка зависит от комплектации.","detail.request":"Запросить автомобиль","detail.year":"Год выпуска","detail.body":"Тип кузова","detail.engine":"Двигатель","detail.drive":"Привод","detail.mileage":"Пробег","detail.offer":"Предложение","detail.selection":"MAJESTÉ selection",
  "footer.eyebrow":"A WORLD OF DISTINCTION","footer.title":"Марки, которые нас вдохновляют","footer.description":"Выберите марку, чтобы вернуться к её предложениям в каталоге."
 },
 en: {
  "nav.cars":"Cars","nav.brands":"Brands","nav.concierge":"Personal selection","nav.testDrive":"Test drive","nav.team":"Our team","nav.contacts":"Contacts","nav.contactCta":"Contact us","favorites.title":"Show saved cars",
  "hero.title":"More than<br><em>just a car.</em>","hero.description":"Explore a collection where distinctive design, engineering craftsmanship and exceptional comfort come together in every detail.","hero.explore":"Explore the collection","hero.brands":"Explore brands",
  "showroom.eyebrow":"ARCHITECTURE & AUTOMOTIVE","showroom.title":"A place<br><em>for extraordinary cars.</em>","showroom.description":"An architectural reference: a contemporary glass automotive center with vehicles on display. This is a photograph of Mercedes-Benz World in Brooklands, not MAJESTÉ's actual address or building.","showroom.imageAlt":"Modern glass Mercedes-Benz World automotive center in Brooklands, with cars parked in front","showroom.caption":"Mercedes-Benz World · Brooklands","showroom.credit":"Ian Capper · CC BY-SA 2.0 · source","showroom.audiAlt":"Audi Forum in Ingolstadt, Germany","showroom.audiTitle":"Audi Forum · Germany","showroom.audiLocation":"Ingolstadt","showroom.rollsAlt":"Rolls-Royce showroom in Hong Kong at night","showroom.rollsTitle":"Rolls-Royce · Hong Kong","showroom.rollsLocation":"Wan Chai","showroom.porscheAlt":"Porsche Zentrum building in Munich, Germany","showroom.porscheTitle":"Porsche Zentrum · Germany","showroom.porscheLocation":"Munich",
  "trust.brands":"global brands","trust.cars":"automotive listings","trust.experience":"a considered way to choose",
  "catalog.title":"Choose your <em>character.</em>","catalog.description":"Search by make and model, compare specifications, and narrow your results by price, year, mileage and more.",
  "search.filters":"ADVANCED SEARCH","search.clear":"Clear all ↺","search.query":"Search vehicles","search.queryPlaceholder":"Make, model or trim","search.brand":"Make","search.allBrands":"All makes","search.body":"Body style","search.anyBody":"Any body style","search.engine":"Engine","search.anyEngine":"Any engine","search.transmission":"Transmission","search.anyTransmission":"Any","search.price":"Price, USD","search.from":"Min","search.to":"Max","search.year":"Model year","search.anyYear":"Any year","search.year2025":"2025 and newer","search.year2023":"2023 and newer","search.year2020":"2020 and newer","search.mileage":"Mileage, km","search.drive":"Drivetrain","search.anyDrive":"Any","search.demoNote":"Demonstration catalog: availability, mileage and prices are not verified listings.","search.resultsLabel":"IN THE COLLECTION","search.sortRecommended":"Recommended","search.sortCheap":"Price: low to high","search.sortExpensive":"Price: high to low","search.sortNew":"Newest first","search.typeAll":"All","search.typeSUV":"SUVs","search.typeSedan":"Sedans","search.typeCoupe":"Coupes","search.typeSport":"Sports cars","search.typePickup":"Pickups","search.typeCommercial":"Commercial","search.emptyTitle":"No vehicles found","search.emptyText":"Adjust your search filters and try again.","search.loadMore":"Show more vehicles","search.carCount":"cars","search.details":"Details",
  "body.suv":"SUV / Off-road","body.sedan":"Sedan","body.coupe":"Coupe","body.sport":"Sports car","body.pickup":"Pickup","body.convertible":"Convertible","body.minivan":"Minivan","body.van":"Van","body.truck":"Truck","body.wagon":"Wagon",
  "engine.petrol":"Petrol","engine.diesel":"Diesel","engine.hybrid":"Hybrid","engine.electric":"Electric","transmission.auto":"Automatic","transmission.manual":"Manual","transmission.word":"transmission","drive.awd":"All-wheel","drive.rwd":"Rear-wheel","drive.fwd":"Front-wheel","drive.word":"drive",
  "brands.title":"Legendary <em>names.</em>","brands.description":"Choose a make to explore its models and discover matching collection listings.","brands.search":"Find a make...","brands.total":"30 MAKES","brands.offers":"LISTINGS",
  "concierge.eyebrow":"MAJESTÉ CONCIERGE","concierge.title":"Your car.<br><em>Your terms.</em>","concierge.description":"A personal advisor will learn what matters to you, compare available options and help find a configuration that fits your lifestyle.","concierge.point1":"Selection by budget, make and vehicle type","concierge.point2":"Configuration comparisons and specification guidance","concierge.point3":"Support from our team throughout your selection","concierge.cta":"Discuss your selection","selection.name":"Your name","selection.namePlaceholder":"How should we address you?","selection.vehicle":"What vehicle are you looking for?","selection.vehiclePlaceholder":"Make and model","selection.budget":"Budget, USD","selection.budgetPlaceholder":"For example, 80000","selection.contact":"Phone or messenger","selection.contactPlaceholder":"+998 or @username","selection.submit":"Send a request","selection.note":"Your email app will open; the form does not store your information on this site.",
  "testDrive.eyebrow":"BEHIND THE WHEEL","testDrive.title":"Meet<br><em>your next car.</em>","testDrive.description":"Choose a make, model and preferred time. The MAJESTÉ team will contact you to check vehicle availability and confirm your test-drive details.","testDrive.step1":"Choose a vehicle that interests you","testDrive.step2":"Select a convenient date and time","testDrive.step3":"Get confirmation from our team","testDrive.formEyebrow":"YOUR DRIVE STARTS HERE","testDrive.formTitle":"Request a test drive","testDrive.brand":"Make","testDrive.chooseBrand":"Choose a make","testDrive.model":"Model","testDrive.chooseModel":"Choose a make first","testDrive.date":"Preferred date","testDrive.time":"Time","testDrive.chooseTime":"Choose a time","testDrive.name":"Your name","testDrive.namePlaceholder":"First and last name","testDrive.contact":"Phone or messenger","testDrive.contactPlaceholder":"+998 or @username","testDrive.submit":"Request a time","testDrive.note":"This is a request, not a confirmed booking. Your email app will open to send it.",
  "team.eyebrow":"THE PEOPLE BEHIND MAJESTÉ","team.title":"People you can<br><em>count on.</em>","team.description":"Our advisors, engineers and service specialists share one goal: to make choosing a car thoughtful, clear and comfortable.","team.director":"FOUNDER & MANAGING DIRECTOR","team.mark.bio":"Founder of the MAJESTÉ concept. He sets service standards and ensures every consultation reflects the care and quality behind the brand.","team.mark.specialty":"Strategy & client experience","team.mark.alt":"Illustrative portrait of the MAJESTÉ founder and director","team.advisor.role":"PERSONAL AUTOMOTIVE ADVISOR","team.advisor.bio":"Helps define your requirements, compare suitable models and guides you through every step of the selection process.","team.advisor.specialty":"Personal vehicle selection","team.advisor.alt":"Illustrative portrait of a personal advisor",  "team.engineer.role":"AUTOMOTIVE ENGINEER","team.engineer.bio":"Understands vehicle specifications, powertrains and equipment, and explains technical details in clear, practical terms.","team.engineer.specialty":"Engineering & specifications","team.engineer.alt":"Illustrative photo of a female automotive engineer","team.mechanic.role":"MASTER TECHNICIAN","team.mechanic.bio":"Provides an initial technical assessment and helps you understand what to look for during a vehicle inspection.","team.mechanic.specialty":"Diagnostics & inspection","team.mechanic.alt":"Illustrative photo of an automotive mechanic","team.manager.role":"CLIENT RELATIONS MANAGER","team.manager.bio":"Coordinates consultations, helps confirm availability and connects you with the right specialist.","team.manager.specialty":"Client services","team.manager.alt":"Illustrative portrait of a client relations manager",  "team.office.role":"OFFICE MANAGER","team.office.bio":"Keeps the office running smoothly and helps prepare appointments, documents and materials for your consultation.","team.office.specialty":"Office coordination","team.office.alt":"Illustrative portrait of an office manager","team.salesDirector.role":"HEAD OF SALES","team.salesDirector.bio":"Sold more than 100 vehicles in one year and helps clients choose a car around their budget, lifestyle and long-term plans.","team.salesDirector.specialty":"Sales and premium service · 100+ vehicles in one year","team.salesDirector.alt":"Abdulaziz Karimov, Head of Sales","team.disclaimer":"Team names and portraits are illustrative demo content and do not confirm actual dealership employees.",
  "ai.launcher":"AI assistant","ai.title":"MAJESTÉ Assistant","ai.placeholder":"Enter a make or model...","ai.porsche":"Find Porsche","ai.suv":"Show SUVs","ai.manager":"Contact a manager","ai.welcome":"Hello! I can help find a vehicle by make, model or body style. Try “BMW SUV” or “Porsche”.","ai.noResults":"No matching options were found. Please specify a make, model or body style.","ai.results":"I found matching options in the demonstration catalog. Open a card or ask for another model.","ai.managerReply":"Abdulaziz Karimov is the Head of Sales. Send a request to him and the sales team by email.","ai.managerSubject":"Contact the Head of Sales","ai.managerBody":"Hello! I would like a consultation about selecting a vehicle.",
  "contact.eyebrow":"GET IN TOUCH","contact.title":"Start with a <em>conversation.</em>","contact.description":"Get in touch to discuss your selection, ask about models or arrange a personal consultation.","contact.phone":"PHONE","contact.email":"EMAIL","contact.address":"ADDRESS","contact.demoAddress":"Tashkent, Uzbekistan · demo address","contact.mapTitle":"Map of Tashkent","contact.mapNote":"The map shows central Tashkent, not the dealership's exact location.","contact.disclaimer":"Phone, email and address are demo details. Verify them and add official contact information before publishing.",
  "detail.tag":"MAJESTÉ SELECTION","detail.configTitle":"COLOR SAMPLES","detail.exterior":"Exterior color","detail.interior":"Interior color","detail.configNote":"These are color samples only; the vehicle photo is not recolored. Shade availability depends on the selected trim.","detail.request":"Request this vehicle","detail.year":"Model year","detail.body":"Body style","detail.engine":"Engine","detail.drive":"Drivetrain","detail.mileage":"Mileage","detail.offer":"Listing","detail.selection":"MAJESTÉ selection",
  "footer.eyebrow":"A WORLD OF DISTINCTION","footer.title":"The marques that inspire us","footer.description":"Choose a make to return to its listings in the collection."
 }
};
let language="ru";
const t=key=>COPY[language][key]||COPY.ru[key]||key;
const VALUE_KEYS={"SUV / Внедорожник":"body.suv","Седан":"body.sedan","Купе":"body.coupe","Спорткар":"body.sport","Пикап":"body.pickup","Кабриолет":"body.convertible","Минивэн":"body.minivan","Фургон":"body.van","Грузовик":"body.truck","Универсал":"body.wagon","Бензин":"engine.petrol","Дизель":"engine.diesel","Гибрид":"engine.hybrid","Электро":"engine.electric","Автомат":"transmission.auto","Механика":"transmission.manual","Полный":"drive.awd","Задний":"drive.rwd","Передний":"drive.fwd"};
const localizedValue=value=>VALUE_KEYS[value]?t(VALUE_KEYS[value]):value;
const photoRequests = new Map();
const normalizePhotoName=value=>value.toLowerCase().replace(/[^a-z0-9]/g,"");
function findCarPhoto(query,variant=0){
 if(!photoRequests.has(query)){
  const brand=brandInfo.find(item=>query.toLowerCase().startsWith(`${item.name.toLowerCase()} `));
  const brandSlug=brand?normalizePhotoName(brand.name):"";
  const params=new URLSearchParams({action:"query",generator:"search",gsrsearch:query,gsrnamespace:"6",gsrlimit:"10",prop:"imageinfo",iiprop:"url|extmetadata",iiurlwidth:"1000",format:"json",origin:"*"});
  const request=fetch(`https://commons.wikimedia.org/w/api.php?${params}`)
   .then(response=>{if(!response.ok)throw new Error(`Wikimedia photo search returned HTTP ${response.status}`);return response.json()})
   .then(data=>{
    const pages=Object.values(data.query&&data.query.pages?data.query.pages:{}).sort((a,b)=>(a.index||0)-(b.index||0));
    const matches=pages.filter(page=>{
     const title=normalizePhotoName(page.title||"");
     const otherBrandMatches=brandInfo.some(item=>item.name!==brand.name&&title.includes(normalizePhotoName(item.name)));
     return (!brandSlug||title.includes(brandSlug))&&!otherBrandMatches;
    }).map(page=>{
     const info=page.imageinfo&&page.imageinfo[0];
     if(!info||!info.thumburl)return null;
     const metadata=info.extmetadata||{};
     const plainText=value=>value?new DOMParser().parseFromString(value,"text/html").body.textContent.trim():"";
     return {url:info.thumburl,source:info.descriptionurl,title:page.title,artist:plainText(metadata.Artist&&metadata.Artist.value),license:plainText(metadata.LicenseShortName&&metadata.LicenseShortName.value)};
    }).filter(Boolean);
    if(!matches.length){console.info(`No matching Wikimedia photo found for "${query}".`);return []}
    return matches;
   })
   .catch(error=>{console.warn(`Could not find a Wikimedia photo for "${query}".`,error);return []});
  photoRequests.set(query,request);
 }
 return photoRequests.get(query).then(matches=>matches.length?matches[Math.abs(variant)%matches.length]:null);
}
function loadCarPhoto(image){
 if(!image.isConnected||image.dataset.photoStarted)return;
 image.dataset.photoStarted="true";
 const car=image.dataset.carId&&cars.find(item=>item.id===Number(image.dataset.carId));
 if(car&&car.localImage){
  image.src=car.localImage;
  image.closest(".car-photo")?.classList.add("has-photo");
  return;
 }
 const query=decodeURIComponent(image.dataset.photoQuery);
 const fallbackQuery=image.dataset.photoFallback?decodeURIComponent(image.dataset.photoFallback):"";
 const variant=Number(image.dataset.photoVariant)||0;
 const applyPhoto=photo=>{
  if(!photo||!image.isConnected)return;
  image.src=photo.url;
  image.closest(".car-photo")?.classList.add("has-photo");
  if(car)car.image=photo.url;
  const credit=image.closest(".car-photo, .brand-cell, .team-card")?.querySelector(".photo-credit");
  if(credit){credit.href=photo.source;credit.textContent=`© ${photo.artist||"Wikimedia Commons"}${photo.license?" · "+photo.license:""}`;credit.hidden=false}
 };
 findCarPhoto(query,variant).then(photo=>{
  if(!photo&&fallbackQuery&&fallbackQuery!==query){findCarPhoto(fallbackQuery,variant).then(applyPhoto);return}
  applyPhoto(photo);
 });
}
const photoObserver="IntersectionObserver" in window?new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){photoObserver.unobserve(entry.target);loadCarPhoto(entry.target)}}),{rootMargin:"250px"}):null;
function observeCarPhotos(root){
 root.querySelectorAll("img[data-photo-query]").forEach(image=>photoObserver?photoObserver.observe(image):loadCarPhoto(image));
}
const bodyTypes = ["SUV / Внедорожник","Седан","Купе","Спорткар","Пикап","Кабриолет","Минивэн","Фургон","Грузовик","Универсал"];
const engines = ["Бензин","Дизель","Гибрид","Электро"];
const drives = ["Полный","Задний","Передний"];
const basePrice = {"Aston Martin":150000,"Audi":48000,"BMW":52000,"Bentley":220000,"Bugatti":2500000,"Brabus":250000,"Cadillac":65000,"Chevrolet":42000,"Dodge":55000,"Ferrari":280000,"Ford":39000,"Genesis":52000,"GMC":65000,"Honda":28000,"Hyundai":26000,"Jeep":45000,"McLaren":280000,"Land Rover":85000,"Lexus":65000,"Maserati":95000,"Mercedes-Benz":68000,"Nissan":32000,"Porsche":105000,"RAM":62000,"Rolls-Royce":350000,"Tesla":48000,"Toyota":35000,"Volkswagen":29000,"Volvo":47000,"Zeekr":39000};
const localCarPhotos={
 "Ford:Mustang Roush":"assets/car-ford-mustang-roush.jpg",
 "BMW:3 Series":"assets/car-bmw-3-series.jpg",
 "BMW:M1":"assets/car-bmw-m1.jpg",
 "Ford:GT":"assets/car-ford-gt.jpg",
 "Audi:Q5":"assets/car-audi-q5.jpg",
 "McLaren:MP4-12C":"assets/car-mclaren-mp4-12c.jpg",
 "Chevrolet:Nexia":["assets/car-chevrolet-nexia.jpg","assets/car-chevrolet-nexia-white.png"],
 "Chevrolet:Spark":["assets/car-chevrolet-spark-red.webp","assets/car-chevrolet-spark-white.webp"],
 "Chevrolet:Cobalt":["assets/car-chevrolet-cobalt-white.webp","assets/car-chevrolet-cobalt-black-1.webp","assets/car-chevrolet-cobalt-black-2.webp","assets/car-chevrolet-cobalt-black-3.webp","assets/car-chevrolet-cobalt-showroom.webp"],
 "Chevrolet:Tracker":["assets/car-chevrolet-tracker-gallery.webp","assets/car-chevrolet-tracker-2.webp"],
 "Chevrolet:Trax":"assets/car-chevrolet-trax.jpg",
 "Chevrolet:Equinox":["assets/car-chevrolet-equinox.jpg","assets/car-chevrolet-equinox-2.webp","assets/car-chevrolet-equinox-showroom.png","assets/car-chevrolet-equinox-cutout.png","assets/car-chevrolet-equinox-dealer.webp"],
 "Chevrolet:Malibu":["assets/car-chevrolet-malibu-red.jpg","assets/car-chevrolet-malibu-white-1.webp","assets/car-chevrolet-malibu-2.webp"],
 "Chevrolet:Damas":["assets/car-chevrolet-damas-market.webp","assets/car-chevrolet-damas-showroom.webp","assets/car-chevrolet-damas-cutout.png"],
 "Chevrolet:Lacetti":["assets/car-chevrolet-lacetti-1.webp","assets/car-chevrolet-lacetti-front.webp","assets/car-chevrolet-lacetti-2.webp"],
 "Chevrolet:Matiz":"assets/car-chevrolet-matiz.webp",
 "Chevrolet:Onix":"assets/car-chevrolet-onix.webp",
 "Chevrolet:Labo":"assets/car-chevrolet-labo.webp",
 "Chevrolet:N400 Max":"assets/car-chevrolet-n400-max.png",
 "Chevrolet:Captiva":"assets/car-chevrolet-captiva.jpg",
 "Chevrolet:Traverse":["assets/car-chevrolet-traverse.jpg","assets/car-chevrolet-traverse-cutout.png"],
 "Chevrolet:Suburban":["assets/car-chevrolet-suburban.jpg","assets/car-chevrolet-suburban-white.png"],
 "Chevrolet:Tahoe":"assets/car-chevrolet-tahoe-black.png"
};
function getLocalCarPhoto(brand,model,variant){
 const photos=localCarPhotos[`${brand}:${model}`];
 return Array.isArray(photos)?photos[variant%photos.length]:photos||"";
}
function getBodyType(family){
 const model=family.toLowerCase();
 return model.includes("truck")||model.includes("transit")||model.includes("sprinter")||model.includes("promaster")||model.includes("damas")||model.includes("n400")? "Фургон":
  model.includes("raptor")||model.includes("tundra")||model.includes("tacoma")||model.includes("hilux")||model.includes("navara")||model.includes("1500")||model.includes("2500")||model.includes("3500")||model.includes("silverado")||model.includes("sierra")||model.includes("amarok")||model.includes("labo")? "Пикап":
  model.includes("gt")||model.includes("carrera")||model.includes("chiron")||model.includes("revuelto")||model.includes("huracán")||model.includes("mc20")||model.includes("sf90")||model.includes("mustang")||model.includes("corvette")||model.includes("gtr")||model.includes("roadster")? "Спорткар":
  model.includes("cabrio")||model.includes("dawn")? "Кабриолет":
  model.includes("phantom")||model.includes("ghost")||model.includes("sedan")||model.includes("series")||model.includes("class")||model.includes("camry")||model.includes("sonata")||model.includes("accord")||model.includes("es ")||model.includes("ls ")||model.includes("g90")||model.includes("g80")? "Седан":"SUV / Внедорожник";
}
const cars=[];
let id=1;
const imageVariants=new Map();
brandInfo.forEach((brand,bi)=>{
  for(let i=0;i<20;i++){
    const family=brand.models[i%brand.models.length];
    const trim=variants[i%variants.length];
    const body=getBodyType(family);
    const engine=engines[(bi+i)%engines.length];
    const year=2021+(i%5);
    const price=Math.round((basePrice[brand.name]*(0.82+(i%8)*0.075)+((i*bi)%11)*1350)/500)*500;
    const carId=id++;
    const imageKey=`${brand.name}:${family}`,imageVariant=imageVariants.get(imageKey)||0;
    imageVariants.set(imageKey,imageVariant+1);
    const mileage=Math.max(0,(i*bi*1700+i*920)%85000);
    const transmission=engine==="Электро"||engine==="Гибрид"||i%4!==0?"Автомат":"Механика";
    const localImage=getLocalCarPhoto(brand.name,family,imageVariant);
    cars.push({id:carId,brand:brand.name,model:family,trim,year,body,engine,transmission,drive:drives[(bi+i)%3],price,imageVariant,image:localImage,localImage,mileage,description:`${family} ${trim} — предложение из коллекции MAJESTÉ. Комплектация, история автомобиля, фактический пробег и доступность уточняются у менеджера.`});
  }
});
const additionalModels={
 "Aston Martin":["DBX707 AMR24","DBX S","DB12 Volante","DB11 AMR","V12 Vantage Roadster","Rapide S"],
 "Audi":["A3","A4 allroad","A5 Cabriolet","A6 Avant","Q4 e-tron","Q6 e-tron","R8"],
 "BMW":["M1","2 Series","4 Series","8 Series","X2","X4","XM"],
 "Bentley":["Bentayga EWB","Bentayga Speed","Flying Spur Mulliner","Continental GT Speed","Continental GTC Speed","Bacalar"],
 "Bugatti":["Veyron 16.4","Veyron Grand Sport Vitesse","Chiron Pur Sport","Chiron Super Sport 300+","Centodieci","La Voiture Noire"],
 "Brabus":["700 Widestar","G 800 Adventure XLP","900 Superblack","Rocket 900","800 XLP","750 Bodo Buschmann Edition"],
 "Cadillac":["CT4-V Blackwing","CT6","XT4","XT5","Escalade IQ","Optiq","Vistiq"],
 "Chevrolet":["Blazer","Colorado ZR2","Equinox EV","Express","Malibu","Trailblazer","Trax","Nexia","Spark","Cobalt","Tracker","Equinox","Damas","Lacetti","Matiz","Onix","Labo","N400 Max","Captiva"],
 "Dodge":["Charger Daytona","Dart","Journey","Grand Caravan","Magnum SRT8","Neon SRT-4","Viper ACR"],
 "Ferrari":["12Cilindri","296 Speciale","488 Pista","458 Italia","Enzo Ferrari","LaFerrari Aperta"],
 "Ford":["Escape","Expedition","Maverick","Edge","Focus RS","GT","Mustang Roush"],
 "Genesis":["Electrified GV70","Electrified G80","GV80 Coupe","G70 Shooting Brake","GV60 Magma","G90 Long Wheelbase","GV70"],
 "GMC":["Terrain","Savana","Sierra EV","Hummer EV SUV","Yukon XL","Acadia AT4","Canyon AT4X"],
 "Honda":["HR-V","Passport TrailSport","Civic Si","Civic Hybrid","S2000","Ridgeline","Insight"],
 "Hyundai":["Elantra N","Kona","Santa Cruz","Nexo","Venue","Ioniq 9","Grandeur"],
 "Jeep":["Cherokee","Wagoneer S","Avenger","Commander","Renegade","Compass Trailhawk","Grand Cherokee 4xe"],
 "McLaren":["P1","F1","675LT","600LT","MP4-12C","Speedtail"],
 "Land Rover":["Defender 90","Range Rover SV","Discovery Sport","Freelander 2","Range Rover Evoque Convertible","Range Rover SV Coupe","LR4"],
 "Lexus":["UX 300h","NX 450h+","IS 500","RC F","LC 500 Convertible","RZ 450e","TX 550h+"],
 "Maserati":["Ghibli","Quattroporte Trofeo","GranTurismo Folgore","Grecale Folgore","MC20 Cielo","MC12"],
 "Mercedes-Benz":["A-Class","CLA","C-Class","G-Class","EQS Sedan","EQE SUV","V-Class"],
 "Nissan":["Ariya","Leaf","Juke","Rogue","Murano","Kicks","Frontier Pro-4X"],
 "Porsche":["718 Boxster","718 Spyder RS","911 GT3 RS","911 Dakar","Macan","918 Spyder","Carrera GT"],
 "RAM":["1500 Classic","1500 Rebel","2500 Laramie","3500 Chassis Cab","ProMaster City","Dakota","TRX Final Edition"],
 "Rolls-Royce":["Silver Shadow","Silver Spirit","Corniche","Silver Seraph","Phantom Drophead Coupe","Boat Tail"],
 "Tesla":["Model S Long Range","Model 3 Long Range","Model Y Long Range","Model X Long Range","Semi","Roadster 2.0"],
 "Toyota":["Prius","RAV4","Highlander","Crown","GR86","4Runner","Sienna"],
 "Volkswagen":["Atlas","Jetta","Passat","Arteon","ID.4","ID.7","Golf GTI"],
 "Volvo":["XC40","EX40","ES90","C40 Recharge","S60","V60","V40"],
 "Zeekr":["007 Sedan","009 Grand","009 Glory","Mix","7X","X"]
};
brandInfo.forEach((brand,bi)=>{
 const models=additionalModels[brand.name];
 if(!models)return;
 const firstModelIndex=brand.models.length;
 brand.models.push(...models);
 models.forEach((family,i)=>{
  const modelIndex=firstModelIndex+i;
  const trim=variants[(i+3)%variants.length];
  const body=getBodyType(family);
  const engine=engines[(bi+modelIndex)%engines.length];
  const year=2021+(i%5);
  const price=Math.round((basePrice[brand.name]*(0.86+(i%8)*0.07)+((i*bi)%11)*1350)/500)*500;
  const carId=id++;
  const imageKey=`${brand.name}:${family}`,imageVariant=imageVariants.get(imageKey)||0;
  imageVariants.set(imageKey,imageVariant+1);
  const mileage=Math.max(0,(modelIndex*bi*1700+modelIndex*920)%85000);
  const transmission=engine==="Электро"||engine==="Гибрид"||i%4!==0?"Автомат":"Механика";
  const localImage=getLocalCarPhoto(brand.name,family,imageVariant);
  cars.push({id:carId,brand:brand.name,model:family,trim,year,body,engine,transmission,drive:drives[(bi+modelIndex)%3],price,imageVariant,image:localImage,localImage,mileage,description:`${family} ${trim} — демонстрационная позиция MAJESTÉ. Комплектация, история автомобиля, фактический пробег и наличие требуют подтверждения менеджером.`});
 });
});
const brandOfferCounts=new Map(brandInfo.map(brand=>[brand.name,cars.filter(car=>car.brand===brand.name).length]));
const fmt=n=>"$"+n.toLocaleString("en-US");
let favorites=new Set(), filtered=[], shown=18, activeBrand="", activeBody="", favoritesMode=false, activeCar=null;
const $=id=>document.getElementById(id);
const brandSelect=$("brandFilter");
const testDriveBrandSelect=$("testDriveBrand");
const testDriveModelSelect=$("testDriveModel");
brandInfo.forEach(b=>{brandSelect.add(new Option(b.name,b.name));testDriveBrandSelect.add(new Option(b.name,b.name))});
function populateTestDriveModels(){
 const brand=brandInfo.find(item=>item.name===testDriveBrandSelect.value),previousModel=testDriveModelSelect.value;
 testDriveModelSelect.innerHTML="";
 testDriveModelSelect.add(new Option(t("testDrive.chooseModel"),""));
 if(brand)brand.models.forEach(model=>testDriveModelSelect.add(new Option(model,model)));
 testDriveModelSelect.disabled=!brand;
 if(brand&&brand.models.includes(previousModel))testDriveModelSelect.value=previousModel;
}
function filterCars(){
 const q=$("search").value.toLowerCase().trim(),brand=brandSelect.value,body=$("bodyFilter").value,engine=$("engineFilter").value,transmission=$("transmissionFilter").value;
 const min=Number($("minPrice").value)||0,max=Number($("maxPrice").value)||Infinity,year=Number($("yearFilter").value)||0,drive=$("driveFilter").value;
 const minMileage=Number($("minMileage").value)||0,maxMileage=Number($("maxMileage").value)||Infinity;
 filtered=cars.filter(c=>(!q||`${c.brand} ${c.model} ${c.trim}`.toLowerCase().includes(q))&&(!brand||c.brand===brand)&&(!activeBrand||c.brand===activeBrand)&&(!body||c.body===body)&&(!activeBody||c.body===activeBody)&&(!engine||c.engine===engine)&&(!transmission||c.transmission===transmission)&&c.price>=min&&c.price<=max&&c.mileage>=minMileage&&c.mileage<=maxMileage&&(!year||c.year>=year)&&(!drive||c.drive===drive)&&(!favoritesMode||favorites.has(c.id)));
 const sort=$("sort").value;if(sort==="asc")filtered.sort((a,b)=>a.price-b.price);if(sort==="desc")filtered.sort((a,b)=>b.price-a.price);if(sort==="new")filtered.sort((a,b)=>b.year-a.year);
 shown=18;renderCars();
}
function renderCars(){
 $("resultCount").textContent=filtered.length.toLocaleString(language==="ru"?"ru-RU":"en-US")+" "+t("search.carCount");
 $("noResults").hidden=filtered.length!==0;
 $("carGrid").innerHTML=filtered.slice(0,shown).map(c=>`<article class="car-card" data-id="${c.id}"><div class="car-photo"><div class="car-photo-placeholder" aria-hidden="true">${c.brand}</div><img alt="${c.brand} ${c.model}" loading="lazy" data-car-id="${c.id}" data-photo-variant="${c.imageVariant}" data-photo-query="${encodeURIComponent(c.brand+" "+c.model+" car")}" data-photo-fallback="${encodeURIComponent(c.brand+" car")}"><span class="photo-label">${localizedValue(c.body).toLocaleUpperCase(language)}</span><button class="heart ${favorites.has(c.id)?"saved":""}" data-fav="${c.id}">${favorites.has(c.id)?"♥":"♡"}</button><a class="photo-credit" data-photo-credit href="#" target="_blank" rel="noopener noreferrer" hidden></a></div><div class="car-info"><div class="car-make">${c.brand.toUpperCase()}</div><h3>${c.model} ${c.trim}</h3><div class="car-meta"><span>${c.year}</span><span>${localizedValue(c.engine)}</span><span>${localizedValue(c.transmission)} ${t("transmission.word")}</span><span>${localizedValue(c.drive)} ${t("drive.word")}</span></div><div class="car-price-row"><span class="car-price">${fmt(c.price)}</span><span class="car-more">${t("search.details")} ↗</span></div></div></article>`).join("");
 observeCarPhotos($("carGrid"));
 $("loadMore").hidden=shown>=filtered.length;
 $("favCount").textContent=favorites.size;
}
function resetAll(){["search","minPrice","maxPrice","minMileage","maxMileage"].forEach(k=>$(k).value="");["brandFilter","bodyFilter","engineFilter","transmissionFilter","yearFilter","driveFilter"].forEach(k=>$(k).value="");$("sort").value="popular";activeBrand="";activeBody="";favoritesMode=false;document.querySelectorAll(".type-pill").forEach(x=>x.classList.toggle("active",!x.dataset.body));document.querySelectorAll(".brand-tile").forEach(x=>x.classList.remove("selected"));filterCars()}
function showBrand(name){activeBrand=name;brandSelect.value="";favoritesMode=false;document.querySelectorAll(".brand-tile").forEach(x=>x.classList.toggle("selected",x.dataset.brand===name));filterCars();$("catalog").scrollIntoView({behavior:"smooth"})}
function renderBrands(query=""){
 $("brandGrid").innerHTML=brandInfo.filter(b=>b.name.toLowerCase().includes(query.toLowerCase())).map((b)=>`<div class="brand-cell"><button class="brand-tile" data-brand="${b.name}" aria-label="${b.name}"><span class="brand-logo">${b.logo}</span><strong>${b.name}</strong><small>${brandOfferCounts.get(b.name)} ${t("brands.offers")}</small></button></div>`).join("");
}
function applyLanguage(){
 document.documentElement.lang=language;
 document.querySelectorAll("[data-i18n]").forEach(node=>{node.textContent=t(node.dataset.i18n)});
 document.querySelectorAll("[data-i18n-html]").forEach(node=>{node.innerHTML=t(node.dataset.i18nHtml)});
 document.querySelectorAll("[data-i18n-placeholder]").forEach(node=>{node.placeholder=t(node.dataset.i18nPlaceholder)});
 document.querySelectorAll("[data-i18n-title]").forEach(node=>{node.title=t(node.dataset.i18nTitle)});
 document.querySelectorAll("[data-i18n-alt]").forEach(node=>{node.alt=t(node.dataset.i18nAlt)});
 $("languageToggle").textContent=language.toUpperCase();
 $("languageToggle").setAttribute("aria-label",language==="ru"?"Текущий язык: русский. Переключить на английский":"Current language: English. Switch to Russian");
 $("hamb").title=language==="ru"?"Открыть меню":"Open menu";
 $("phoneText").textContent=language==="ru"?CONTACT.phoneDisplay:"Add a phone number";
 $("emailLink").href=`mailto:${CONTACT.email}`;
 populateTestDriveModels();
 const today=new Date();
 today.setMinutes(today.getMinutes()-today.getTimezoneOffset());
 $("testDriveDate").min=today.toISOString().split("T")[0];
 renderBrands($("brandSearch").value);
 filterCars();
 if(activeCar&&!$("modal").hidden)openDetail(activeCar,true);
}
function describeCar(car){
 if(language==="ru")return `${car.model} ${localizedValue(car.transmission).toLowerCase()}, ${car.year} года — демонстрационное предложение MAJESTÉ. Точные комплектация, история, пробег и наличие требуют подтверждения менеджером.`;
 return `${car.year} ${car.model} with ${localizedValue(car.transmission).toLowerCase()} transmission — a demonstration MAJESTÉ listing. Trim details, history, mileage and availability must be confirmed by a manager.`;
}
const paintColors=[
 {ru:"Чёрный обсидиан",en:"Obsidian Black",hex:"#17191b"},
 {ru:"Арктический белый",en:"Arctic White",hex:"#e6e5df"},
 {ru:"Британский гоночный зелёный",en:"British Racing Green",hex:"#183a31"},
 {ru:"Графитовый серый",en:"Graphite Grey",hex:"#55585b"},
 {ru:"Шампань",en:"Champagne Gold",hex:"#b39a70"},
 {ru:"Бордовый",en:"Burgundy",hex:"#632c32"},
 {ru:"Тёмно-синий",en:"Navy Blue",hex:"#1e3048"},
 {ru:"Серебристый металлик",en:"Silver Metallic",hex:"#a9acae"}
];
const interiorColors=[
 {ru:"Эспрессо",en:"Espresso",hex:"#49352b"},
 {ru:"Слоновая кость",en:"Ivory",hex:"#ded5c3"},
 {ru:"Чёрный",en:"Black",hex:"#191a19"},
 {ru:"Коньячный",en:"Cognac",hex:"#9a6040"},
 {ru:"Бордо",en:"Bordeaux",hex:"#542b32"},
 {ru:"Сланцевый серый",en:"Slate",hex:"#626a70"}
];
let selectedPaintIndex=0,selectedInteriorIndex=0;
const colorName=color=>color[language];
function selectPaintColor(index){
 selectedPaintIndex=index;
 document.querySelectorAll("#paintSwatches .swatch").forEach((button,i)=>{button.classList.toggle("active",i===index);button.setAttribute("aria-pressed",String(i===index))});
 $("paintName").textContent=colorName(paintColors[index]);
 $("paintPreview").style.backgroundColor=paintColors[index].hex;
}
function selectInteriorColor(index){
 selectedInteriorIndex=index;
 document.querySelectorAll("#interiorSwatches .swatch").forEach((button,i)=>{button.classList.toggle("active",i===index);button.setAttribute("aria-pressed",String(i===index))});
 $("interiorName").textContent=colorName(interiorColors[index]);
 $("interiorPreview").style.backgroundColor=interiorColors[index].hex;
}
function openDetail(car,preserveColors=false){
 const detailId=car.id;
 activeCar=car;
 if(!preserveColors){selectedPaintIndex=0;selectedInteriorIndex=0}
 $("detailImage").style.backgroundImage=(car.localImage||car.image)?`url("${car.localImage||car.image}")`:"";
 $("detailImage").style.removeProperty("filter");
 if(!car.localImage)findCarPhoto(`${car.brand} ${car.model} car`,car.imageVariant).then(photo=>photo||findCarPhoto(`${car.brand} car`,car.imageVariant)).then(photo=>{if(photo&&$("modal").dataset.carId===String(detailId)){$("detailImage").style.backgroundImage=`url("${photo.url}")`;car.image=photo.url}});
 $("detailBrand").textContent=car.brand.toUpperCase()+" · MAJESTÉ COLLECTION";
 $("detailName").textContent=car.model+" "+car.trim;
 $("detailPrice").textContent=fmt(car.price);
 $("detailSpecs").innerHTML=[[t("detail.year"),car.year],[t("detail.body"),localizedValue(car.body)],[t("detail.engine"),localizedValue(car.engine)],[t("detail.drive"),`${localizedValue(car.drive)} ${t("drive.word")}`],[t("detail.mileage"),car.mileage.toLocaleString(language==="ru"?"ru-RU":"en-US")+" "+(language==="ru"?"км":"km")],[t("detail.offer"),t("detail.selection")]].map(x=>`<div>${x[0]}<strong>${x[1]}</strong></div>`).join("");
 $("detailDesc").textContent=describeCar(car);
 $("paintSwatches").innerHTML=paintColors.map((p,i)=>{const name=colorName(p);return `<button class="swatch ${i===selectedPaintIndex?"active":""}" type="button" title="${name}" aria-label="${name}" aria-pressed="${i===selectedPaintIndex}" data-color="${i}" style="background-color:${p.hex}"></button>`}).join("");
 $("interiorSwatches").innerHTML=interiorColors.map((p,i)=>{const name=colorName(p);return `<button class="swatch ${i===selectedInteriorIndex?"active":""}" type="button" title="${name}" aria-label="${name}" aria-pressed="${i===selectedInteriorIndex}" data-interior="${i}" style="background-color:${p.hex}"></button>`}).join("");
 selectPaintColor(selectedPaintIndex);selectInteriorColor(selectedInteriorIndex);
 $("paintSwatches").onclick=e=>{const b=e.target.closest("[data-color]");if(b)selectPaintColor(+b.dataset.color)};
 $("interiorSwatches").onclick=e=>{const b=e.target.closest("[data-interior]");if(b)selectInteriorColor(+b.dataset.interior)};
 $("requestLink").href=`mailto:${CONTACT.email}?subject=${encodeURIComponent(language==="ru"?"Запрос автомобиля MAJESTÉ":"MAJESTÉ vehicle inquiry")}&body=${encodeURIComponent(`${language==="ru"?"Здравствуйте! Интересует":"Hello, I am interested in"} ${car.brand} ${car.model} ${car.trim}.`)}`;
 $("modal").dataset.carId=String(detailId);$("modal").hidden=false;document.body.style.overflow="hidden";
}
function closeDetail(){$("modal").hidden=true;$("modal").dataset.carId="";activeCar=null;document.body.style.overflow="";}
$("carGrid").addEventListener("click",e=>{if(e.target.closest("[data-photo-credit]"))return;let f=e.target.closest("[data-fav]");if(f){let id=+f.dataset.fav;favorites.has(id)?favorites.delete(id):favorites.add(id);renderCars();return}let c=e.target.closest("[data-id]");if(c){let car=cars.find(x=>x.id===+c.dataset.id);openDetail(car)}});
$("brandGrid").addEventListener("click",e=>{let b=e.target.closest("[data-brand]");if(b)showBrand(b.dataset.brand)});
$("footerBrandGrid").addEventListener("click",e=>{let b=e.target.closest("[data-brand]");if(b)showBrand(b.dataset.brand)});
$("showFavorites").onclick=()=>{favoritesMode=true;activeBrand="";activeBody="";brandSelect.value="";filterCars();$("catalog").scrollIntoView({behavior:"smooth"})};
$("quickTypes").onclick=e=>{let b=e.target.closest("[data-body]");if(!b)return;activeBody=b.dataset.body;$("bodyFilter").value="";document.querySelectorAll(".type-pill").forEach(x=>x.classList.toggle("active",x===b));favoritesMode=false;filterCars()};
["search","brandFilter","bodyFilter","engineFilter","transmissionFilter","minPrice","maxPrice","minMileage","maxMileage","yearFilter","driveFilter","sort"].forEach(k=>$(k).addEventListener(k==="search"||k==="minPrice"||k==="maxPrice"||k==="minMileage"||k==="maxMileage"?"input":"change",()=>{activeBrand="";activeBody="";favoritesMode=false;document.querySelectorAll(".brand-tile").forEach(x=>x.classList.remove("selected"));filterCars()}));
$("clearFilters").onclick=resetAll;$("resetSearch").onclick=resetAll;
$("loadMore").onclick=()=>{shown+=18;renderCars()};
$("brandSearch").addEventListener("input",e=>renderBrands(e.target.value));
$("languageToggle").onclick=()=>{language=language==="ru"?"en":"ru";applyLanguage()};
$("selectionForm").addEventListener("submit",e=>{
 e.preventDefault();
 const fields=new FormData(e.currentTarget);
 const subject=language==="ru"?"Запрос персонального подбора":"Personal vehicle selection request";
 const body=[
  `${language==="ru"?"Имя":"Name"}: ${fields.get("name")}`,
  `${language==="ru"?"Автомобиль":"Vehicle"}: ${fields.get("vehicle")}`,
  `${language==="ru"?"Бюджет":"Budget"}: ${fields.get("budget")||"—"}`,
  `${language==="ru"?"Контакт":"Contact"}: ${fields.get("contact")}`
 ].join("\n");
 window.location.href=`mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
$("testDriveBrand").addEventListener("change",populateTestDriveModels);
$("testDriveForm").addEventListener("submit",e=>{
 e.preventDefault();
 const fields=new FormData(e.currentTarget);
 const subject=language==="ru"?"Запрос тест-драйва MAJESTÉ":"MAJESTÉ test-drive request";
 const body=[
  `${language==="ru"?"Автомобиль":"Vehicle"}: ${fields.get("brand")} ${fields.get("model")}`,
  `${language==="ru"?"Дата":"Date"}: ${fields.get("date")}`,
  `${language==="ru"?"Время":"Time"}: ${fields.get("time")}`,
  `${language==="ru"?"Имя":"Name"}: ${fields.get("name")}`,
  `${language==="ru"?"Контакт":"Contact"}: ${fields.get("contact")}`
 ].join("\n");
 window.location.href=`mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
$("closeModal").onclick=closeDetail;$("modal").addEventListener("click",e=>{if(e.target.id==="modal")closeDetail()});document.addEventListener("keydown",e=>{if(e.key==="Escape")closeDetail()});
$("hamb").onclick=()=>$("mainNav").classList.toggle("open");
if(CONTACT.phoneHref){$("phoneLink").href="tel:"+CONTACT.phoneHref;$("phoneLink").target="_self"}else $("phoneLink").onclick=e=>{e.preventDefault();alert("Добавьте номер телефона в объект CONTACT в файле app.js")};
$("instagramText").textContent="@"+CONTACT.instagram;$("instagramLink").href=CONTACT.instagram==="your_instagram"?"#":`https://instagram.com/${CONTACT.instagram.replace("@","")}`;
$("telegramText").textContent="@"+CONTACT.telegram;$("telegramLink").href=CONTACT.telegram==="your_telegram"?"#":`https://t.me/${CONTACT.telegram.replace("@","")}`;
observeCarPhotos(document.querySelector(".team-grid"));

function addAiMessage(text,type="bot"){
 const message=document.createElement("div");
 message.className=`ai-message ${type}`;
 message.textContent=text;
 $("aiMessages").appendChild(message);
 $("aiMessages").scrollTop=$("aiMessages").scrollHeight;
}
function openAiAssistant(){
 $("aiPanel").hidden=false;
 $("aiLauncher").setAttribute("aria-expanded","true");
 if(!$("aiMessages").dataset.started){
  $("aiMessages").dataset.started="true";
  addAiMessage(t("ai.welcome"));
 }
 setTimeout(()=>{$("aiInput").focus()},50);
}
function closeAiAssistant(){
 $("aiPanel").hidden=true;
 $("aiLauncher").setAttribute("aria-expanded","false");
}
const aiBodyAliases={
 suv:["suv","внедорожник","кроссовер"],
 внедорожник:["suv","внедорожник","кроссовер"],
 кроссовер:["suv","внедорожник","кроссовер"],
 sedan:["sedan","седан"],
 седан:["sedan","седан"],
 coupe:["coupe","купе"],
 купе:["coupe","купе"],
 convertible:["convertible","кабриолет"],
 кабриолет:["convertible","кабриолет"]
};
const normalizeAiText=value=>String(value).toLocaleLowerCase().replace(/ё/g,"е");
function showAiCarResults(query){
 const terms=normalizeAiText(query).trim().split(/\s+/).filter(Boolean);
 const matches=cars.filter(car=>{
  const text=normalizeAiText(`${car.brand} ${car.model} ${localizedValue(car.body)}`);
  return terms.every(term=>(aiBodyAliases[term]||[term]).some(alias=>text.includes(alias)));
 }).slice(0,5);
 if(!matches.length){addAiMessage(t("ai.noResults"));return}
 const names=matches.map(car=>`${car.brand} ${car.model}`).join(", ");
 addAiMessage(`${t("ai.results")} ${names}`);
 const first=matches[0];
 showBrand(first.brand);
}
$("aiLauncher").onclick=()=>{$("aiPanel").hidden?openAiAssistant():closeAiAssistant()};
$("aiClose").onclick=closeAiAssistant;
$("aiQuickActions").addEventListener("click",event=>{
 const button=event.target.closest("[data-ai-action]");
 if(!button)return;
 if(button.dataset.aiAction==="porsche"){
  addAiMessage(t("ai.porsche"),"user");showAiCarResults("Porsche");
 }else if(button.dataset.aiAction==="suv"){
  addAiMessage(t("ai.suv"),"user");showAiCarResults("suv");
 }else if(button.dataset.aiAction==="search"){
  const query=button.dataset.aiQuery;
  const label=button.querySelector(language==="ru"?".nav-ru":".nav-en");
  addAiMessage(label?label.textContent:query,"user");
  showAiCarResults(query);
 }else{
  addAiMessage(t("ai.manager"),"user");
  addAiMessage(t("ai.managerReply"));
  const subject=encodeURIComponent(t("ai.managerSubject"));
  const body=encodeURIComponent(`${t("ai.managerBody")}\n\n${language==="ru"?"Менеджер":"Manager"}: Abdulaziz Karimov`);
  window.location.href=`mailto:${CONTACT.email}?subject=${subject}&body=${body}`;
 }
});
$("aiForm").addEventListener("submit",event=>{
 event.preventDefault();
 const input=$("aiInput");
 const query=input.value.trim();
 if(!query)return;
 addAiMessage(query,"user");
 input.value="";
 showAiCarResults(query);
});
applyLanguage();
const showroomFeature=document.querySelector(".showroom-feature");
if(showroomFeature)showroomFeature.dataset.country="uk";
const showroomCountryByTitle={
 "showroom.audiTitle":"de",
 "showroom.rollsTitle":"hk",
 "showroom.porscheTitle":"de"
};
document.querySelectorAll(".showroom-card").forEach(card=>{
 const title=card.querySelector("[data-i18n]");
 if(title&&showroomCountryByTitle[title.dataset.i18n])card.dataset.country=showroomCountryByTitle[title.dataset.i18n];
});
const showroomCountryButtons=[...document.querySelectorAll("[data-country-filter]")];
const showroomCountryItems=[...document.querySelectorAll(".showroom-card, .showroom-feature")];
const showroomGalleries=[...document.querySelectorAll(".showroom-gallery")];
function filterShowrooms(country){
 showroomCountryItems.forEach(item=>{item.hidden=country!=="all"&&item.dataset.country!==country});
 showroomCountryButtons.forEach(button=>button.setAttribute("aria-pressed",String(button.dataset.countryFilter===country)));
 showroomGalleries.forEach(gallery=>{
  gallery.hidden=!gallery.querySelector(".showroom-card:not([hidden])");
 });
 const hasLocation=showroomCountryItems.some(item=>!item.hidden);
 $("countryEmpty").hidden=country==="all"||hasLocation;
}
showroomCountryButtons.forEach(button=>{
 button.addEventListener("click",()=>filterShowrooms(button.dataset.countryFilter));
});

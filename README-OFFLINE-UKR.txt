Миколаїв: доставка — офлайн-карта

ЩО Є В ЦЬОМУ НАБОРІ
- mykolaiv-delivery-offline.html — гра, яка не звертається до Overpass.
- prepare_mykolaiv_map.py — одноразовий генератор локальної карти з офіційного витягу Geofabrik/OSM.

ОДНОРАЗОВА ПІДГОТОВКА КАРТИ (потрібен інтернет)
1. Встанови Python 3.10+ з https://www.python.org/downloads/ (під час інсталяції познач Add Python to PATH).
2. Відкрий папку набору в Провіднику.
3. У адресному рядку Провідника введи cmd і натисни Enter.
4. Виконай:
   py -m pip install osmium
   py prepare_mykolaiv_map.py --radius 1400
5. Скрипт завантажить Ukraine-latest.osm.pbf з Geofabrik (не Overpass), вибере локальні OSM-об'єкти навколо центру Миколаєва та створить mykolaiv-map.json.

ЗАПУСК ГРИ
1. Відкрий mykolaiv-delivery-offline.html у Chrome або Edge.
2. Натисни «Нова гра (відкрити локальну карту)».
3. Вибери створений mykolaiv-map.json.
4. Гра працюватиме без запитів до Overpass. Можна також зберігати прогрес і карту штатною кнопкою гри.

ОНОВЛЕННЯ
Щоб оновити локальну карту, запусти скрипт знову (він повторно використовує наявний ukraine-latest.osm.pbf). Для свіжого витягу видали старий PBF перед запуском.

ДЖЕРЕЛО ТА ЛІЦЕНЗІЯ
Дані: OpenStreetMap contributors, витяг Geofabrik Ukraine.
OpenStreetMap data © OpenStreetMap contributors, доступні за ODbL 1.0.
https://www.openstreetmap.org/copyright
https://download.geofabrik.de/europe/ukraine.html

ВАЖЛИВО
Цей набір не містить готового mykolaiv-map.json: він створюється один раз на твоєму комп'ютері зі свіжого PBF-витягу. Після створення JSON гра не потребує інтернету для карти.

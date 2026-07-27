(() => {
    'use strict';

    const CATEGORIES = [
        {
            name: 'Электроника',
            subCategories: ['Смартфоны', 'Ноутбуки', 'Наушники', 'Смарт-часы'],
            sellers: ['TechStore', 'DigitalPro', 'ElectroWorld', 'SmartHub', 'GadgetLine'],
            names: {
                'Смартфоны': ['iPhone 16 Pro Max', 'Samsung Galaxy S25 Ultra', 'Xiaomi 15 Pro', 'Google Pixel 10 Pro', 'OnePlus 13 Pro'],
                'Ноутбуки': ['MacBook Air M4', 'ASUS Zenbook S 16', 'Lenovo Legion 9i', 'Dell XPS 16', 'HP EliteBook 860'],
                'Наушники': ['Apple AirPods Pro 3', 'Sony WF-1000XM6', 'Bose QC Ultra Earbuds', 'Sennheiser MTW 5', 'Samsung Galaxy Buds 4 Pro'],
                'Смарт-часы': ['Apple Watch Series 11', 'Samsung Galaxy Watch 8 Pro', 'Garmin Venu 4', 'Huawei Watch GT 5 Pro', 'Amazfit Falcon']
            },
            priceRange: [5000, 300000]
        },
        {
            name: 'Одежда',
            subCategories: ['Верхняя одежда', 'Платья', 'Обувь', 'Аксессуары'],
            sellers: ['ModaClassic', 'StyleLab', 'TrendHouse', 'UrbanFashion', 'VogueLine'],
            names: {
                'Верхняя одежда': ['Пуховик зимний', 'Куртка демисезонная', 'Пальто шерстяное', 'Бомбер утеплённый', 'Парка городская'],
                'Платья': ['Платье вечернее', 'Платье офисное', 'Сарафан летний', 'Платье-рубашка', 'Платье трикотажное'],
                'Обувь': ['Кроссовки Nike Air Max 2025', 'Ботинки зимние кожаные', 'Туфли кожаные', 'Кеды Converse', 'Сапоги резиновые'],
                'Аксессуары': ['Сумка кожаная', 'Рюкзак городской', 'Кошелёк кожаный', 'Ремень кожаный', 'Перчатки кожаные']
            },
            priceRange: [500, 85000]
        },
        {
            name: 'Товары для дома',
            subCategories: ['Мебель', 'Посуда', 'Освещение', 'Декор'],
            sellers: ['HomeComfort', 'DecoHouse', 'InteriorPro', 'SmartHomeStyle', 'ComfortLine'],
            names: {
                'Мебель': ['Диван угловой', 'Кровать двуспальная', 'Шкаф-купе', 'Стол письменный', 'Стул офисный'],
                'Посуда': ['Набор кастрюль', 'Сковорода антипригарная', 'Сервиз тарелок', 'Набор стаканов', 'Ножи кухонные'],
                'Освещение': ['Люстра LED', 'Торшер дизайнерский', 'Лампа настольная', 'Бра настенное', 'Лента светодиодная'],
                'Декор': ['Картина модульная', 'Часы настенные', 'Ваза декоративная', 'Зеркало в раме', 'Подушки декоративные']
            },
            priceRange: [300, 150000]
        },
        {
            name: 'Спорт',
            subCategories: ['Тренажёры', 'Спортивная одежда', 'Бег', 'Фитнес'],
            sellers: ['SportMaster', 'FitnessPro', 'ActiveLife', 'SportLine', 'PowerFit'],
            names: {
                'Тренажёры': ['Беговая дорожка', 'Велотренажёр', 'Эллиптический тренажёр', 'Набор гантелей', 'Скамья для жима'],
                'Спортивная одежда': ['Лосины для бега', 'Футболка спортивная', 'Шорты тренировочные', 'Толстовка', 'Костюм спортивный'],
                'Бег': ['Кроссовки ASICS Gel', 'Куртка беговая', 'Пояс для телефона', 'Бутылка для воды', 'Налобный фонарь'],
                'Фитнес': ['Коврик для йоги', 'Скакалка', 'Эспандер', 'Массажный ролик', 'Фитнес-браслет']
            },
            priceRange: [300, 200000]
        },
        {
            name: 'Красота',
            subCategories: ['Косметика', 'Уход за лицом', 'Уход за волосами', 'Парфюмерия'],
            sellers: ['BeautyBoutique', 'GlamourPro', 'CosmoStore', 'LuxBeauty', 'NaturalLook'],
            names: {
                'Косметика': ['Тональный крем', 'Помада матовая', 'Тушь для ресниц', 'Палетка теней', 'Консилер'],
                'Уход за лицом': ['Крем увлажняющий', 'Сыворотка гиалуроновая', 'Тоник очищающий', 'Маска для лица', 'Крем для глаз'],
                'Уход за волосами': ['Шампунь профессиональный', 'Кондиционер для волос', 'Маска для волос', 'Спрей термозащита', 'Масло для волос'],
                'Парфюмерия': ['Bleu de Chanel', 'Dior Sauvage', 'YSL Libre', 'Tom Ford Black Orchid', 'Creed Aventus']
            },
            priceRange: [150, 25000]
        },
        {
            name: 'Книги',
            subCategories: ['Художественная', 'Деловая', 'Детская', 'Научная'],
            sellers: ['BookWorm', 'ReaderHouse', 'BiblioShop', 'SmartBook', 'PaperWorld'],
            names: {
                'Художественная': ['Мастер и Маргарита', '1984', 'Убить пересмешника', 'Сто лет одиночества', 'Война и мир'],
                'Деловая': ['7 навыков высокоэффективных людей', 'Думай медленно... решай быстро', 'Атомные привычки', 'От нуля к единице', 'Богатый папа бедный папа'],
                'Детская': ['Гарри Поттер и философский камень', 'Маленький принц', 'Винни-Пух', 'Приключения Буратино', 'Малыш и Карлсон'],
                'Научная': ['Краткая история времени', 'Эгоистичный ген', 'Космос Карл Саган', 'Sapiens', 'Почему мы спим']
            },
            priceRange: [100, 3000]
        }
    ];

    let allProducts = [];
    let filteredProducts = [];
    let charts = {};

    function randomInt(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    function randomFloat(min, max) {
        return Math.random() * (max - min) + min;
    }

    function clamp(v, min, max) {
        return Math.max(min, Math.min(max, v));
    }

    function formatNum(n) {
        return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    }

    function formatDate(d) {
        const dd = String(d.getDate()).padStart(2, '0');
        const mm = String(d.getMonth() + 1).padStart(2, '0');
        const yyyy = d.getFullYear();
        return `${yyyy}-${mm}-${dd}`;
    }

    function generateAllProducts(count) {
        const products = [];
        let id = 0;
        const perCat = Math.ceil(count / CATEGORIES.length);
        CATEGORIES.forEach((cat, ci) => {
            const n = ci < CATEGORIES.length - 1 ? perCat : count - id;
            for (let i = 0; i < n && id < count; i++) {
                const subIdx = i % cat.subCategories.length;
                const subCat = cat.subCategories[subIdx];
                const sellerIdx = (i + ci * 2) % cat.sellers.length;
                const seller = cat.sellers[sellerIdx];
                const name = cat.names[subCat][i % cat.names[subCat].length];
                const t = n > 1 ? i / (n - 1) : 0.5;
                const price = Math.round(cat.priceRange[0] + (cat.priceRange[1] - cat.priceRange[0]) * t * (0.55 + 0.5 * Math.random()));
                const rating = clamp(Math.round((3.0 + t * 2.0 + randomFloat(-0.25, 0.25)) * 10) / 10, 1, 5);
                const sales = Math.round(20 + t * 700 + randomInt(-15, 15));
                const discount = i % 3 === 0 ? 0 : [5, 10, 15, 20, 25, 30, 40, 50][i % 8];
                const stock = i % 4 === 0 ? 0 : randomInt(3, 60);
                const reviews = Math.max(0, Math.round(sales * randomFloat(0.02, 0.07)));
                const dayOffset = Math.floor((id / count) * 175) + randomInt(-4, 4);
                const date = new Date();
                date.setDate(date.getDate() - Math.max(0, dayOffset));
                products.push({
                    id: id + 1, name, category: cat.name, subCategory: subCat, seller,
                    price, rating, reviews, sales, stock, inStock: stock > 0,
                    discount, dateAdded: formatDate(date)
                });
                id++;
            }
        });
        return products;
    }

    function getUniqueValues(data, field) {
        return [...new Set(data.map(p => p[field]))].sort();
    }

    function initDropdown(containerId, filterKey, allLabel) {
        const container = document.getElementById(containerId);
        if (!container) return null;
        const wrapper = container.closest('.dropdown');
        const trigger = wrapper.querySelector('.dropdown-trigger');
        const selectedEl = wrapper.querySelector('.dropdown-selected');
        const panel = wrapper.querySelector('.dropdown-panel');
        let values = [];

        function render(options) {
            values = options;
            panel.innerHTML = '';
            const allOpt = document.createElement('div');
            allOpt.className = 'dropdown-option all-option';
            allOpt.innerHTML = `<input type="checkbox" value="all" checked id="${containerId}-all"><label for="${containerId}-all">${allLabel}</label>`;
            panel.appendChild(allOpt);
            options.forEach(opt => {
                const div = document.createElement('div');
                div.className = 'dropdown-option';
                div.innerHTML = `<input type="checkbox" value="${opt}" checked id="${containerId}-${opt}"><label for="${containerId}-${opt}">${opt}</label>`;
                panel.appendChild(div);
            });
            updateText();
        }

        function updateText() {
            const checked = [...panel.querySelectorAll('input[type="checkbox"]:checked')].map(cb => cb.value);
            if (checked.includes('all') || checked.length >= values.length) {
                selectedEl.textContent = allLabel;
            } else if (checked.length === 0) {
                selectedEl.textContent = 'Не выбрано';
            } else {
                selectedEl.textContent = `${checked.length} выбрано`;
            }
        }

        function getSelected() {
            const checked = [...panel.querySelectorAll('input[type="checkbox"]:checked')].map(cb => cb.value);
            if (checked.includes('all') || checked.length >= values.length) return [];
            return checked;
        }

        trigger.addEventListener('click', (e) => {
            e.stopPropagation();
            wrapper.classList.toggle('open');
        });

        panel.addEventListener('change', (e) => {
            const cb = e.target;
            if (cb.value === 'all') {
                const checked = cb.checked;
                panel.querySelectorAll('input[type="checkbox"]').forEach(c => c.checked = checked);
            } else {
                const allCb = panel.querySelector('input[value="all"]');
                const allChecked = [...panel.querySelectorAll('input[type="checkbox"]')]
                    .filter(c => c.value !== 'all').every(c => c.checked);
                allCb.checked = allChecked;
            }
            updateText();
            applyFilters();
        });

        document.addEventListener('click', (e) => {
            if (!wrapper.contains(e.target)) wrapper.classList.remove('open');
        });

        return { render, getSelected };
    }

    function applyFilters() {
        const cats = filterDropdowns.category.getSelected();
        const sellers = filterDropdowns.seller.getSelected();
        const priceMin = parseFloat(document.getElementById('filter-price-min').value) || null;
        const priceMax = parseFloat(document.getElementById('filter-price-max').value) || null;
        const ratingMin = parseFloat(document.getElementById('filter-rating-min').value) || null;
        const ratingMax = parseFloat(document.getElementById('filter-rating-max').value) || null;
        const discMin = parseFloat(document.getElementById('filter-discount-min').value) || null;
        const discMax = parseFloat(document.getElementById('filter-discount-max').value) || null;
        const inStock = document.getElementById('filter-instock').checked;
        const dateFrom = document.getElementById('filter-date-from').value || null;
        const dateTo = document.getElementById('filter-date-to').value || null;

        filteredProducts = allProducts.filter(p => {
            if (cats.length && !cats.includes(p.category)) return false;
            if (sellers.length && !sellers.includes(p.seller)) return false;
            if (priceMin !== null && p.price < priceMin) return false;
            if (priceMax !== null && p.price > priceMax) return false;
            if (ratingMin !== null && p.rating < ratingMin) return false;
            if (ratingMax !== null && p.rating > ratingMax) return false;
            if (discMin !== null && p.discount < discMin) return false;
            if (discMax !== null && p.discount > discMax) return false;
            if (inStock && !p.inStock) return false;
            if (dateFrom !== null && p.dateAdded < dateFrom) return false;
            if (dateTo !== null && p.dateAdded > dateTo) return false;
            return true;
        });

        updateStats(filteredProducts);
        updateCharts(filteredProducts);
    }

    function resetFilters() {
        document.getElementById('filter-price-min').value = '';
        document.getElementById('filter-price-max').value = '';
        document.getElementById('filter-rating-min').value = '';
        document.getElementById('filter-rating-max').value = '';
        document.getElementById('filter-discount-min').value = '';
        document.getElementById('filter-discount-max').value = '';
        document.getElementById('filter-instock').checked = true;
        document.getElementById('filter-date-from').value = '';
        document.getElementById('filter-date-to').value = '';

        filterDropdowns.category.render(allCategories);
        filterDropdowns.seller.render(allSellers);

        applyFilters();
    }

    function initRangeFilters() {
        document.querySelectorAll('.filter-input').forEach(el => {
            el.addEventListener('input', () => applyFilters());
            el.addEventListener('change', () => applyFilters());
        });
        document.getElementById('filter-instock').addEventListener('change', () => applyFilters());
        document.getElementById('filters-reset').addEventListener('click', resetFilters);
    }

    function updateStats(data) {
        const total = data.length;
        const avgPrice = total ? Math.round(data.reduce((s, p) => s + p.price, 0) / total) : 0;
        const avgRating = total ? Math.round(data.reduce((s, p) => s + p.rating, 0) / total * 10) / 10 : 0;
        const totalSales = data.reduce((s, p) => s + p.sales, 0);
        const avgDisc = total ? Math.round(data.reduce((s, p) => s + p.discount, 0) / total) : 0;
        const sellers = new Set(data.map(p => p.seller)).size;

        document.getElementById('stat-total').textContent = formatNum(total);
        document.getElementById('stat-avg-price').textContent = formatNum(avgPrice) + ' \u20BD';
        document.getElementById('stat-avg-rating').textContent = avgRating.toFixed(1);
        document.getElementById('stat-total-sales').textContent = formatNum(totalSales);
        document.getElementById('stat-avg-discount').textContent = avgDisc + '%';
        document.getElementById('stat-sellers').textContent = sellers;
    }

    function getThemeColors() {
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        return {
            isDark,
            tooltipBg: isDark ? '#131a2b' : '#ffffff',
            tooltipBorder: isDark ? '#1e2a4a' : '#e0e3eb',
            tooltipText: isDark ? '#e6f1ff' : '#1a1d2e',
            labelPrimary: isDark ? '#e6f1ff' : '#1a1d2e',
            labelSecondary: isDark ? '#8892b0' : '#5a6075',
            labelMuted: isDark ? '#4a5680' : '#a0a5b8',
            border: isDark ? '#1e2a4a' : '#e0e3eb',
            axisLine: isDark ? '#1e2a4a' : '#d0d3db',
            cats: isDark
                ? ['#00f0ff', '#ff6b6b', '#ffd93d', '#6bff6b', '#c084fc', '#fb923c']
                : ['#0099cc', '#dc3545', '#e8950a', '#28a745', '#7c3aed', '#ea580c'],
            calendarColors: isDark
                ? ['#0a0e17', '#0d2440', '#0a3d5c', '#00668a', '#00a0c0', '#00f0ff']
                : ['#f0f2f5', '#d4e8f0', '#a8d0e8', '#6bb8d8', '#3a9fc4', '#0088b0']
        };
    }

    function catColor(cat, colors) {
        const idx = CATEGORIES.findIndex(c => c.name === cat);
        return colors[idx >= 0 ? idx : 0];
    }

    function renderSankey(chart, data) {
        if (!data.length) {
            chart.setOption({ series: [] }, true);
            return;
        }
        const T = getThemeColors();
        const catList = [...new Set(data.map(p => p.category))];
        const subs = [...new Set(data.map(p => p.subCategory))];
        const sels = [...new Set(data.map(p => p.seller))];

        const nodes = [
            ...catList.map(c => ({ name: c, itemStyle: { color: catColor(c, T.cats) } })),
            ...subs.map(s => ({ name: s })),
            ...sels.map(s => ({ name: s }))
        ];

        const linkMap = {};
        data.forEach(p => {
            const k1 = `${p.category}|${p.subCategory}`;
            linkMap[k1] = (linkMap[k1] || 0) + 1;
            const k2 = `${p.subCategory}|${p.seller}`;
            linkMap[k2] = (linkMap[k2] || 0) + 1;
        });
        const links = Object.entries(linkMap).map(([k, v]) => {
            const [src, tgt] = k.split('|');
            return { source: src, target: tgt, value: v };
        });

        chart.setOption({
            tooltip: { trigger: 'item', triggerOn: 'mousemove', backgroundColor: T.tooltipBg, borderColor: T.tooltipBorder, textStyle: { color: T.tooltipText, fontSize: 12 } },
            series: [{
                type: 'sankey',
                layout: 'none',
                layoutIterations: 24,
                nodeAlign: 'justify',
                nodeWidth: 16,
                nodeGap: 10,
                data: nodes,
                links: links,
                lineStyle: { color: 'gradient', curveness: 0.5, opacity: 0.3 },
                emphasis: { focus: 'adjacency', lineStyle: { opacity: 0.6 } },
                label: { color: T.labelSecondary, fontSize: 10 }
            }]
        }, true);
    }

    function renderParallel(chart, data) {
        if (!data.length) {
            chart.setOption({ series: [] }, true);
            return;
        }
        const T = getThemeColors();
        const sampled = data.length > 300 ? data.filter(() => Math.random() < 300 / data.length) : data;
        const maxPrice = Math.max(...sampled.map(p => p.price));
        const maxSales = Math.max(...sampled.map(p => p.sales));
        const maxReviews = Math.max(...sampled.map(p => p.reviews));
        const colorList = sampled.map(p => catColor(p.category, T.cats));
        const nameList = sampled.map(p => p.name);

        chart.setOption({
            tooltip: {
                padding: 10,
                backgroundColor: T.tooltipBg,
                borderColor: T.tooltipBorder,
                textStyle: { color: T.tooltipText, fontSize: 12 },
                formatter: (params) => {
                    const v = params.value;
                    const idx = params.dataIndex;
                    return `<strong>${nameList[idx]}</strong><br/>
                    Цена: ${formatNum(v[0])} ₽<br/>
                    Рейтинг: ${v[1]}<br/>
                    Продажи: ${formatNum(v[2])}<br/>
                    Скидка: ${v[3]}%<br/>
                    Отзывы: ${formatNum(v[4])}`;
                }
            },
            parallelAxis: [
                { dim: 0, name: 'Цена, ₽', max: maxPrice, axisLabel: { color: T.labelSecondary, fontSize: 10 }, nameTextStyle: { color: T.labelSecondary, fontSize: 10 } },
                { dim: 1, name: 'Рейтинг', min: 1, max: 5, axisLabel: { color: T.labelSecondary, fontSize: 10 }, nameTextStyle: { color: T.labelSecondary, fontSize: 10 } },
                { dim: 2, name: 'Продажи', max: maxSales, axisLabel: { color: T.labelSecondary, fontSize: 10 }, nameTextStyle: { color: T.labelSecondary, fontSize: 10 } },
                { dim: 3, name: 'Скидка %', max: 100, axisLabel: { color: T.labelSecondary, fontSize: 10 }, nameTextStyle: { color: T.labelSecondary, fontSize: 10 } },
                { dim: 4, name: 'Отзывы', max: maxReviews, axisLabel: { color: T.labelSecondary, fontSize: 10 }, nameTextStyle: { color: T.labelSecondary, fontSize: 10 } }
            ],
            parallel: {
                left: 50, right: 60, top: 16, bottom: 20,
                axisLine: { lineStyle: { color: T.axisLine } },
                axisTick: { lineStyle: { color: T.axisLine } }
            },
            series: [{
                type: 'parallel',
                smooth: true,
                lineStyle: { width: 1, opacity: 0.25 },
                data: sampled.map((p, i) => ({
                    value: [p.price, p.rating, p.sales, p.discount, p.reviews],
                    name: p.name,
                    lineStyle: { color: colorList[i], opacity: 0.35 },
                    itemStyle: { color: colorList[i] }
                }))
            }]
        }, true);
    }

    function renderCalendar(chart, data) {
        if (!data.length) {
            chart.setOption({ series: [] }, true);
            return;
        }
        const T = getThemeColors();
        const salesByDate = {};
        data.forEach(p => {
            salesByDate[p.dateAdded] = (salesByDate[p.dateAdded] || 0) + p.sales;
        });

        const now = new Date();
        const start = new Date(now);
        start.setDate(start.getDate() - 180);
        const startStr = formatDate(start);
        const endStr = formatDate(now);

        const calendarData = Object.entries(salesByDate).map(([d, v]) => [d, v]);
        const maxVal = Math.max(...calendarData.map(d => d[1]), 1);

        chart.setOption({
            tooltip: {
                backgroundColor: T.tooltipBg,
                borderColor: T.tooltipBorder,
                textStyle: { color: T.tooltipText, fontSize: 12 },
                formatter: (p) => {
                    return `${p.data[0]}<br/>Продажи: <strong>${formatNum(p.data[1])}</strong>`;
                }
            },
            visualMap: {
                min: 0,
                max: maxVal,
                type: 'piecewise',
                orient: 'horizontal',
                left: 'center',
                bottom: 8,
                textStyle: { color: T.labelSecondary, fontSize: 10 },
                inRange: { color: T.calendarColors }
            },
            calendar: {
                range: [startStr, endStr],
                cellSize: ['auto', 14],
                left: 20,
                right: 20,
                top: 16,
                bottom: 48,
                splitLine: { lineStyle: { color: T.border, width: 1 } },
                itemStyle: { color: T.isDark ? '#0a0e17' : '#f0f2f5', borderWidth: 2, borderColor: T.isDark ? '#0a0e17' : '#ffffff' },
                dayLabel: { color: T.labelMuted, fontSize: 9, nameMap: ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'] },
                monthLabel: { color: T.labelSecondary, fontSize: 10 },
                yearLabel: { show: true, color: T.labelSecondary, fontSize: 10 }
            },
            series: [{
                type: 'heatmap',
                coordinateSystem: 'calendar',
                data: calendarData,
                label: { show: false }
            }]
        }, true);
    }

    function renderChord(chart, data) {
        if (!data.length) {
            chart.setOption({ series: [] }, true);
            return;
        }
        const T = getThemeColors();
        const catList = [...new Set(data.map(p => p.category))];
        const sels = [...new Set(data.map(p => p.seller))];

        const nodes = [
            ...catList.map(c => ({ name: c, itemStyle: { color: catColor(c, T.cats) }, symbolSize: 22, label: { show: true, color: T.labelPrimary, fontSize: 11 } })),
            ...sels.map(s => ({ name: s, symbolSize: 14, label: { show: true, color: T.labelSecondary, fontSize: 9 } }))
        ];

        const edgeMap = {};
        data.forEach(p => {
            const k = `${p.category}|${p.seller}`;
            edgeMap[k] = (edgeMap[k] || 0) + 1;
        });
        const edges = Object.entries(edgeMap).map(([k, v]) => {
            const [src, tgt] = k.split('|');
            return { source: src, target: tgt, value: v };
        });

        const maxEdge = Math.max(...edges.map(e => e.value), 1);

        chart.setOption({
            tooltip: {
                backgroundColor: T.tooltipBg,
                borderColor: T.tooltipBorder,
                textStyle: { color: T.tooltipText, fontSize: 12 },
                formatter: (p) => {
                    if (p.dataType === 'edge') {
                        return `${p.data.source} → ${p.data.target}<br/>Товаров: <strong>${p.data.value}</strong>`;
                    }
                    return `${p.name}`;
                }
            },
            series: [{
                type: 'graph',
                layout: 'circular',
                data: nodes,
                links: edges,
                circular: {
                    rotateLabel: false,
                    radius: ['20%', '70%']
                },
                roam: false,
                draggable: false,
                focusNodeAdjacency: true,
                edgeSymbol: ['none', 'none'],
                lineStyle: {
                    color: 'source',
                    curveness: 0.3,
                    width: 1,
                    opacity: 0.25
                },
                emphasis: {
                    lineStyle: { width: 2, opacity: 0.7 }
                },
                label: {
                    show: true,
                    color: T.labelSecondary,
                    fontSize: 10
                },
                itemStyle: {
                    borderColor: T.border,
                    borderWidth: 1
                }
            }]
        }, true);
    }

    function renderTreemap(chart, data) {
        if (!data.length) {
            chart.setOption({ series: [] }, true);
            return;
        }
        const T = getThemeColors();
        const catList = [...new Set(data.map(p => p.category))];
        const treemapData = catList.map(cat => {
            const items = data.filter(p => p.category === cat);
            const subs = [...new Set(items.map(p => p.subCategory))];
            return {
                name: cat,
                itemStyle: { color: catColor(cat, T.cats) },
                children: subs.map(sub => {
                    const count = items.filter(p => p.subCategory === sub).length;
                    return { name: sub, value: count };
                })
            };
        });

        const borderColor = T.isDark ? '#0a0e17' : '#ffffff';

        chart.setOption({
            tooltip: {
                backgroundColor: T.tooltipBg,
                borderColor: T.tooltipBorder,
                textStyle: { color: T.tooltipText, fontSize: 12 },
                formatter: (p) => `<strong>${p.name}</strong><br/>Товаров: <strong>${p.value}</strong>`
            },
            series: [{
                type: 'treemap',
                roam: false,
                nodeClick: false,
                width: '96%',
                height: '92%',
                top: '4%',
                left: '2%',
                data: treemapData,
                breadcrumb: { show: false },
                label: {
                    show: true,
                    formatter: (p) => {
                        if (p.name && p.value != null) return `${p.name}\n${p.value} шт`;
                        return p.name || '';
                    },
                    color: T.labelPrimary,
                    fontSize: 10,
                    fontWeight: 'bold'
                },
                itemStyle: {
                    borderColor: borderColor,
                    borderWidth: 2
                },
                levels: [
                    {
                        colorSaturation: [0.3, 0.6],
                        itemStyle: { borderColor: borderColor, borderWidth: 3, gapWidth: 2 }
                    },
                    {
                        colorSaturation: [0.4, 0.7],
                        itemStyle: { borderColor: borderColor, borderWidth: 2, gapWidth: 1 }
                    }
                ],
                animationDuration: 600,
                animationEasing: 'cubicOut'
            }]
        }, true);
    }

    let allCategories = [];
    let allSellers = [];
    let filterDropdowns = {};

    function initCharts(theme) {
        const eTheme = theme === 'dark' ? 'dark' : undefined;
        charts.sankey = echarts.init(document.getElementById('chart-sankey'), eTheme);
        charts.parallel = echarts.init(document.getElementById('chart-parallel'), eTheme);
        charts.calendar = echarts.init(document.getElementById('chart-calendar'), eTheme);
        charts.chord = echarts.init(document.getElementById('chart-chord'), eTheme);
        charts.treemap = echarts.init(document.getElementById('chart-treemap'), eTheme);

        if (!window.__chartResizeBound) {
            window.addEventListener('resize', () => {
                Object.values(charts).forEach(ch => {
                    if (ch && !ch.isDisposed()) ch.resize();
                });
            });
            window.__chartResizeBound = true;
        }
    }

    function updateCharts(data) {
        renderSankey(charts.sankey, data);
        renderParallel(charts.parallel, data);
        renderCalendar(charts.calendar, data);
        renderChord(charts.chord, data);
        renderTreemap(charts.treemap, data);
    }

    function escapeCSV(val) {
        const s = String(val);
        if (s.includes(';') || s.includes('"') || s.includes('\n') || s.includes('\r')) {
            return '"' + s.replace(/"/g, '""') + '"';
        }
        return s;
    }

    function encodeCP1251(str) {
        const buf = [];
        for (const ch of str) {
            const cp = ch.charCodeAt(0);
            if (cp < 128) {
                buf.push(cp);
            } else if (cp >= 0x410 && cp <= 0x42F) {
                buf.push(cp - 0x410 + 0xC0);
            } else if (cp >= 0x430 && cp <= 0x44F) {
                buf.push(cp - 0x430 + 0xE0);
            } else if (cp === 0x401) {
                buf.push(0xA8);
            } else if (cp === 0x451) {
                buf.push(0xB8);
            } else if (cp === 0x2116) {
                buf.push(0xB9);
            } else if (cp === 0x2014 || cp === 0x2015) {
                buf.push(0x97);
            } else if (cp === 0x2018 || cp === 0x2019) {
                buf.push(0x27);
            } else if (cp === 0x201C || cp === 0x201D) {
                buf.push(0x22);
            } else {
                buf.push(0x3F);
            }
        }
        return new Uint8Array(buf);
    }

    function exportCSV() {
        const data = filteredProducts;
        if (!data.length) return;
        const headers = ['ID', 'Название', 'Категория', 'Подкатегория', 'Продавец', 'Цена', 'Рейтинг', 'Продажи', 'Остаток', 'Скидка %', 'Дата'];
        let csv = headers.map(escapeCSV).join(';') + '\r\n';
        data.forEach(p => {
            const row = [p.id, p.name, p.category, p.subCategory, p.seller, p.price, p.rating, p.sales, p.stock, p.discount, p.dateAdded];
            csv += row.map(escapeCSV).join(';') + '\r\n';
        });
        const body = encodeCP1251(csv);
        const blob = new Blob([body], { type: 'text/csv' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'products.csv';
        a.click();
        URL.revokeObjectURL(url);
    }

    function exportExcel() {
        const data = filteredProducts;
        if (!data.length) return;
        try {
            if (typeof XLSX === 'undefined' || !XLSX.utils || !XLSX.writeFile) {
                exportCSV();
                return;
            }
            const rows = data.map(p => ({
                'ID': p.id,
                'Название': p.name,
                'Категория': p.category,
                'Подкатегория': p.subCategory,
                'Продавец': p.seller,
                'Цена': p.price,
                'Рейтинг': p.rating,
                'Продажи': p.sales,
                'Остаток': p.stock,
                'В наличии': p.inStock ? 'Да' : 'Нет',
                'Скидка %': p.discount,
                'Дата добавления': p.dateAdded
            }));
            const wb = XLSX.utils.book_new();
            const ws = XLSX.utils.json_to_sheet(rows);
            ws['!cols'] = [
                { wch: 6 }, { wch: 40 }, { wch: 16 }, { wch: 18 },
                { wch: 18 }, { wch: 10 }, { wch: 8 }, { wch: 10 },
                { wch: 8 }, { wch: 10 }, { wch: 8 }, { wch: 14 }
            ];
            XLSX.utils.book_append_sheet(wb, ws, 'Товары');
            XLSX.writeFile(wb, 'products.xlsx');
        } catch (e) {
            console.warn('Excel export failed, falling back to CSV:', e);
            exportCSV();
        }
    }

    function exportJSON() {
        const data = filteredProducts;
        if (!data.length) return;
        const json = JSON.stringify(data, null, 2);
        const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'products.json';
        a.click();
        URL.revokeObjectURL(url);
    }

    const exportHandlers = { csv: exportCSV, excel: exportExcel, json: exportJSON };

    function initExportButtons() {
        document.querySelectorAll('.export-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const type = btn.dataset.export;
                if (exportHandlers[type]) exportHandlers[type]();
            });
        });
    }

    function applyChartTheme(theme) {
        Object.values(charts).forEach(ch => {
            if (ch) ch.dispose();
        });
        charts = {};
        initCharts(theme);
        if (filteredProducts.length) updateCharts(filteredProducts);
    }

    function initThemeToggle() {
        const saved = localStorage.getItem('theme') || 'light';
        document.documentElement.setAttribute('data-theme', saved);
        applyChartTheme(saved);

        document.getElementById('theme-toggle').addEventListener('click', () => {
            const current = document.documentElement.getAttribute('data-theme') || 'light';
            const next = current === 'light' ? 'dark' : 'light';
            document.documentElement.setAttribute('data-theme', next);
            localStorage.setItem('theme', next);
            applyChartTheme(next);
        });
    }

    function init() {
        allProducts = generateAllProducts(50);
        filteredProducts = [...allProducts];

        allCategories = getUniqueValues(allProducts, 'category');
        allSellers = getUniqueValues(allProducts, 'seller');

        const catDD = initDropdown('dropdown-category', 'category', 'Все категории');
        const selDD = initDropdown('dropdown-seller', 'seller', 'Все продавцы');
        filterDropdowns.category = catDD;
        filterDropdowns.seller = selDD;

        catDD.render(allCategories);
        selDD.render(allSellers);

        initRangeFilters();
        initThemeToggle();
        initExportButtons();

        applyFilters();
    }

    document.addEventListener('DOMContentLoaded', init);
})();

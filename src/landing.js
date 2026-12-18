const translations = {
            en: {
                currentLang: "English",
                badgeText: "Free to Play • No Ads • No Sign-Up",
                heroTitle: "Guess the code.<br>Using logic.",
                heroSubtitle: "A hidden code of 3 to 6 unique digits. After every guess you see which digits are right, which are misplaced, and which are not in the code.",
                ctaText: "Play",
                feature1Title: "Progressive Difficulty",
                feature1Desc: "Codes of 3 to 6 digits, and three levels that change how many attempts you get.",
                feature2Title: "Instant Feedback",
                feature2Desc: "Green, yellow or gray for every digit, right after you submit.",
                feature3Title: "Track Your Progress",
                feature3Desc: "Past guesses stay on screen, so you can work out what is left.",
                feature4Title: "Plain Interface",
                feature4Desc: "Black, white and three colors. Nothing else on the page.",
                stat1: "Game Modes",
                stat2: "Difficulty Levels",
                stat3: "Random Codes"
            },
            ru: {
                currentLang: "Русский",
                badgeText: "Бесплатно • Без рекламы • Без регистрации",
                heroTitle: "Угадай код.<br>Логикой.",
                heroSubtitle: "Загаданный код из 3–6 разных цифр. После каждой попытки видно, какие цифры верны, какие стоят не на месте, а каких в коде нет.",
                ctaText: "Играть",
                feature1Title: "Прогрессивная сложность",
                feature1Desc: "Коды из 3–6 цифр и три уровня, от которых зависит число попыток.",
                feature2Title: "Мгновенная обратная связь",
                feature2Desc: "Зелёный, жёлтый или серый для каждой цифры сразу после ответа.",
                feature3Title: "Отслеживайте прогресс",
                feature3Desc: "Прошлые попытки остаются на экране, и легче понять, что осталось.",
                feature4Title: "Простой интерфейс",
                feature4Desc: "Чёрный, белый и три цвета. Больше ничего на странице.",
                stat1: "Игровых режимов",
                stat2: "Уровней сложности",
                stat3: "Случайных кодов"
            },
            ro: {
                currentLang: "Română",
                badgeText: "Gratuit • Fără reclame • Fără înregistrare",
                heroTitle: "Ghicește codul.<br>Cu logică.",
                heroSubtitle: "Un cod ascuns de 3 până la 6 cifre diferite. După fiecare încercare vezi ce cifre sunt corecte, care sunt pe alt loc și care nu sunt în cod.",
                ctaText: "Joacă",
                feature1Title: "Dificultate progresivă",
                feature1Desc: "Coduri de 3 până la 6 cifre și trei nivele care schimbă numărul de încercări.",
                feature2Title: "Feedback instant",
                feature2Desc: "Verde, galben sau gri pentru fiecare cifră, imediat după ce trimiți.",
                feature3Title: "Urmărește-ți progresul",
                feature3Desc: "Încercările de până acum rămân pe ecran, deci îți e mai ușor să deduci ce a rămas.",
                feature4Title: "Interfață simplă",
                feature4Desc: "Alb, negru și trei culori. Nimic altceva pe pagină.",
                stat1: "Moduri de joc",
                stat2: "Nivele de dificultate",
                stat3: "Coduri aleatorii"
            }
        };

        const urlParams = new URLSearchParams(window.location.search);
        let currentLang = urlParams.get('lang') || localStorage.getItem('selectedLang') || 'en';
        if (urlParams.get('lang')) {
            localStorage.setItem('selectedLang', urlParams.get('lang'));
        }

        function setLanguage(lang) {
            currentLang = lang;
            localStorage.setItem('selectedLang', lang);
            const t = translations[lang];
            
            document.getElementById('currentLang').textContent = t.currentLang;
            document.getElementById('badgeText').textContent = t.badgeText;
            document.getElementById('heroTitle').innerHTML = t.heroTitle;
            document.getElementById('heroSubtitle').textContent = t.heroSubtitle;
            document.getElementById('ctaText').textContent = t.ctaText;
            document.getElementById('feature1Title').textContent = t.feature1Title;
            document.getElementById('feature1Desc').textContent = t.feature1Desc;
            document.getElementById('feature2Title').textContent = t.feature2Title;
            document.getElementById('feature2Desc').textContent = t.feature2Desc;
            document.getElementById('feature4Title').textContent = t.feature4Title;
            document.getElementById('feature4Desc').textContent = t.feature4Desc;
            document.getElementById('stat1').textContent = t.stat1;
            document.getElementById('stat2').textContent = t.stat2;
            document.getElementById('stat3').textContent = t.stat3;
        }

        document.getElementById('langBtn').addEventListener('click', (e) => {
            e.stopPropagation();
            document.getElementById('langMenu').classList.toggle('active');
        });

        document.querySelectorAll('.lang-option').forEach(option => {
            option.addEventListener('click', (e) => {
                e.stopPropagation();
                const lang = option.getAttribute('data-lang');
                setLanguage(lang);
                document.getElementById('langMenu').classList.remove('active');
                
                document.querySelectorAll('.lang-option').forEach(opt => {
                    opt.classList.remove('selected');
                });
                option.classList.add('selected');
            });
        });

        document.addEventListener('click', (e) => {
            const langBtn = document.getElementById('langBtn');
            const langMenu = document.getElementById('langMenu');
            if (!langBtn.contains(e.target) && !langMenu.contains(e.target)) {
                langMenu.classList.remove('active');
            }
        });

        document.getElementById('startGameBtn').addEventListener('click', () => {
            window.location.href = `play.html?lang=${currentLang}`;
        });

        setLanguage(currentLang);
        document.querySelectorAll('.lang-option').forEach(opt => {
            opt.classList.remove('selected');
            if (opt.getAttribute('data-lang') === currentLang) {
                opt.classList.add('selected');
            }
        });
// Shared by the homepage and the listing pages: card data and card templates.
// To add an item, add one object to the matching array.

// ---------- Card data (keys point into TEXT) ----------
const ROOT = location.pathname.includes("/pages/") ? "../" : "";

const PLAYS = [
    {
        id: "waiting-for-godot",
        tag: "t1",
        buy: "https://taaghche.com/book/23147/%D8%AF%D8%B1-%D8%A7%D9%86%D8%AA%D8%B8%D8%A7%D8%B1-%DA%AF%D9%88%D8%AF%D9%88",
        image: "assets/images/waiting-for-Godot.webp",
        fa: { title: "انتظار برای گدوت", author: "ساموئل بکت", year: "۱۹۵۲", desc: "دو مرد کنار یک درخت منتظر کسی به نام گدوت‌اند که هرگز از راه نمی‌رسد." },
        en: { title: "Waiting for Godot", author: "Samuel Beckett", year: "1952", desc: "Two men wait by a tree for someone named Godot, who never arrives." }
    },
    {
        id: "death-of-a-salesman",
        tag: "t2",
        buy: "https://taaghche.com/book/83635/%D9%85%D8%B1%DA%AF-%D9%81%D8%B1%D9%88%D8%B4%D9%86%D8%AF%D9%87",
        image: "../assets/images/death-of-a-salesman.webp",
        fa: { title: "مرگ یک فروشنده", author: "آرتور میلر", year: "۱۹۴۹", desc: "نمایشنامه مرگ فروشنده روایت مرد فروشنده‌ای است که سال‌ها به همسرش خیانت می‌کند و حالا در واپسین روزهای زندگی از این کار پشیمان می‌شود و قصد دارد به همسرش بگوید." },
        en: { title: "Death of a salesman", author: "Arthur Miller", year: "1949", desc: "The play *Death of a Salesman* tells the story of a salesman who has been unfaithful to his wife for years; now, in the final days of his life, he regrets his actions and intends to confess to her." }
    },
    {
        id: "amiz-ghalamdon",
        tag: "t3",
        buy: "https://taaghche.com/book/201159/%D8%A2%D9%85%DB%8C%D8%B2-%D9%82%D9%84%D9%85%D8%AF%D9%88%D9%86",
        image: "../assets/images/amiz-ghalamdon.webp",
        fa: { title: "آمیز قلمدون", author: "اکبر ‌رادی", year: "۱۳۹۷", desc: "نمایشنامهٔ آمیز قلمدون حاوی داستان زندگی «آقای شکوهی»، پیرمردی بازنشسته و اهل فرهنگ و ادب و همسرش «شوکت خانم» است. آقای شکوهی و همسرش زندگی ساده‌ای دارند." },
        en: { title: "Amiz Ghalamdon", author: "Akbar Radi", year: "1397", desc: "The play *Amiz Ghalamdun* tells the story of the lives of Mr. Shokuhi—an elderly, retired man with an appreciation for culture and literature—and his wife, Shokat Khanum. Mr. Shokuhi and his wife lead a simple life." }

    },

    {
        id: "oedipus-rex",
        tag: "t1",
        buy: "https://taaghche.com/book/203475/%D8%A7%D8%AF%DB%8C%D9%BE",
        image: "../assets/images/oedipus-rex_poster.webp",
        fa: { title: "ادیپ شهریار", author: "سوفوکل", year: "۲۰۱۵", desc: "«اودیپ شهریار» قسمت اول از یک سه‌گانه با عنوان «افسانه‌های تبای» نوشتهٔ نمایشنامه‌نویس یونانی، سوفوکل است که در ۴۲۹ پیش از میلاد به روی صحنه رفت. این تراژدی دنیای دوگانه و ناهم‌ساز خدایان و آدمیان را نشان داده که هر یک قوانین خاص خود را دارد؛ به عبارت دیگر مسئله‌ای که در این تراژدی مطرح می‌شود، برخورد بشر است با تقدیر." },
        en: { title: "Oedipus Rex", author: "Sophocles", year: "2015", desc: "*Oedipus the King* is the first part of a trilogy titled *The Theban Plays*, written by the Greek playwright Sophocles and first staged in 429 BC. This tragedy depicts a dual and discordant world—comprising both gods and humans—where each realm operates under its own distinct laws; in other words, the central issue explored in this tragedy is humanity’s encounter with fate." }

    },
    {
        id: "the-pillowman",
        tag: "t2",
        buy: "https://www.iranketab.ir/book/748-the-pillowman",
        image: "../assets/images/the-pillowman.webp",
        fa: { title: "مرد بالشی", author: "مارتین مکدوناق", year: "۲۰۰۳", desc: "کتاب مرد بالشی، نمایشنامه ای نوشته ی مارتین مک دونا است که برای نخستین بار در سال 2003 به چاپ رسید." },
        en: { title: "The Pillowman", author: "Martin McDonagh", year: "2003", desc: "*The Pillowman* is a play written by Martin McDonagh, which was first published in 2003." }

    },
    {
        id: "night-on-the-wet-pavement",
        tag: "t3",
        buy: "https://taaghche.com/book/201153/%D8%B4%D8%A8-%D8%B1%D9%88%DB%8C-%D8%B3%D9%86%DA%AF%D9%81%D8%B1%D8%B4-%D8%AE%DB%8C%D8%B3",
        image: "../assets/images/night-on-the-wet-pavement.webp",
        fa: { title: "شب روی سنگفرش خیس", author: "اکبر رادی", year: "۱۴۰۲", desc: "کتاب شب روی سنگفرش خیس نمایشنامه‌ای است که توسط «غلامحسین مجلسی»، استاد بازنشستۀ ادبیات روایت می­‌شود و وقایع داستان حول محور خانوادۀ او، دخترش «نوشین» و خواهرش «رخساره» پیش می‌رود." },
        en: { title: "Night on the Wet Pavement", author: "Akbar Radi", year: "1402", desc: "The book *Night on the Wet Pavement* is a play narrated by Gholamhossein Majlesi, a retired literature professor; the events of the story revolve around his family—his daughter, Nooshin, and his sister, Rokhsareh." }

    }
];
const PERFORMANCES = [
    {
        id: "haversham",
        status: "now",
        genre: "g3",
        tiwall: "https://www.tiwall.com/p/ghatl.emarat6",
        image: "../assets/images/the-murder-of-mr-haversham.webp",
        fa: { title: "قتل آقای هاورشام", director: "فراز ‌غلامی", venue: "پردیس تئاتر موسیقی شهرزاد", when: "از ۴ شهریور · ساعت ۱۸:۰۰", desc: "وقتی در یک شب همه چیز برای یک گروه تئاتر و مخاطبانش به بدترین شکل ممکن پیش می رود.", address: "خیابان حافظ، خیابان نوفل‌لوشاتو،‌ بعد از سفارت ایتالیا، شماره ۷۶" },
        en: { title: "The Murder of Mr Haversham", director: "Faraz Gholami", venue: "Shahrzad theater", when: "From 26 Aug · 18:00", desc: "One night, everything goes wrong in the worst possible way for a theatre company and its audience.", address: "No. 76, Neauphle-le-Château St., Hafez St., after the Italian Embassy" },
        gallery: [
            "../assets/images/haversham-1.webp",
            "../assets/images/haversham-2.webp",
            "../assets/images/haversham-3.webp",
            "../assets/images/haversham-4.webp"
        ],
        teaser: "../assets/videos/haversham.mp4"
    },
    {
        id: "moonwalk",
        status: "soon",
        genre: "g2",
        tiwall: "https://www.tiwall.com/p/moonwalk",
        image: "../assets/images/moonwalk.webp",
        fa: { title: "مون‌واک", director: "سجاد ‌داغستانی", venue: "تئاتر هامون", when: "از ۱۴ آذر · ساعت ۲۱:۰۰", desc: "نمایش «مون‌واک» روایت انسان‌هایی است که سال‌ها برای رسیدن به رویاهایشان تلاش کرده‌اند، اما با برداشتن هر قدم، بیشتر از آن‌ها دور شده‌اند.", address: "خیابان فلسطین، پایین تر از خیابان انقلاب، پلاک ۲۹۲/۱" },
        en: { title: "Moonwalk", director: "Sajad Daghestani", venue: "Hamoon theatre", when: "From 5 Dec · 21:00", desc: "The play 'Moonwalk' tells the story of individuals who have spent years striving to achieve their dreams, yet with every step they take, they find themselves drifting further away from them.", address: "292/1 Palestine Street, below Enghelab Street" },
        gallery: [
            "../assets/images/moonwalk-1.webp",
            "../assets/images/moonwalk-2.webp",
            "../assets/images/moonwalk-3.webp",
            "../assets/images/moonwalk-4.webp"
        ]

    },
    {
        id: "Shoolbasi",
        status: "now",
        genre: "g1",
        tiwall: "https://www.tiwall.com/p/shoul2",
        image: "../assets/images/shoulbasi.webp",
        fa: { title: "شولباسی", director: "عقیل ‌زمانی", venue: "تئاتر هامون", when: "از ۴ آبان تا ۱۵ آبان · ساعت ۱۸:۳۰", desc: "در سبد لباس یک خانه، لباس‌هایی زندگی مخفی و کاملا انسانی خودشان را دارند. عاشق می‌شوند، رقابت می‌کنند، می‌ترسند و به هم پناه می‌برند. وقتی ماشین لباس‌شویی مثل موجودی اسرار‌آمیز و ترسناک وارد دنیای‌شان می‌شود، این جمع کوچک باید بین وحشت از ناشناخته و کشف صمیمیتی تازه دست و پا بزنند.", address: "خیابان فلسطین، پایین تر از خیابان انقلاب، پلاک ۲۹۲/۱" },
        en: { title: "Shoolbasi", director: "Aghil Zamani", venue: "Hamoon theatre", when: "From 25 Dec Until 6 Nov · 18:30", desc: "Inside a household laundry basket, garments lead their own secret, distinctly human lives. They fall in love, compete, experience fear, and seek refuge in one another. When a washing machine—like some mysterious and terrifying creature—enters their world, this small community must navigate the tension between the dread of the unknown and the discovery of a newfound intimacy.", address: "Palestine Street, below Enghelab Street, No. 292/1" },
        gallery: [
            "../assets/images/Shoolbasi-1.webp",
            "../assets/images/Shoolbasi-2.webp",
            "../assets/images/Shoolbasi-3.webp",
            "../assets/images/Shoolbasi-4.webp"
        ]
    },
    {
        id: "shahrag",
        status: "soon",
        genre: "g2",
        tiwall: "https://www.tiwall.com/p/shahrag2",
        image: "../assets/images/shahrag.webp",
        fa: { title: "شاه رگ", director: "شادی ‌امیری", venue: "تئاتر هامون", when: "از ۸ آذر · ساعت ۱۹:۰۰", desc: "در شبی طوفانی مردی که به دختر کوچکِ لیدی مالوری علاقمند شده برای ضیافت شام به عمارت آنها میاید ، اما اینجا یک شام ساده ، تبدیل به صحنه ای می‌شود که هیچ کس برای آن آماده نیست.", address: "خیابان فلسطین، پایین تر از خیابان انقلاب، پلاک ۲۹۲/۱" },
        en: { title: "Life Line", director: "Shadi Amiri", venue: "Hamoon theatre", when: "From 29 Nov · 19:00", desc: "On a stormy night, a man who has taken an interest in Lady Mallory’s young daughter arrives at their mansion for dinner—but what begins as a simple meal turns into a scene for which no one is prepared.", address: "292/1 Palestine Street, below Enghelab Street" },
        gallery: [
            "../assets/images/shahrag-1.webp",
            "../assets/images/shahrag-2.webp",
            "../assets/images/shahrag-3.webp",
            "../assets/images/shahrag-4.webp"
        ]
    },
    {
        id: "ibehtwoautumn",
        status: "soon",
        genre: "g2",
        tiwall: "https://www.tiwall.com/p/paeiz8",
        image: "../assets/images/paeiz.webp",
        fa: { title: "من، بیه‌دو، پاییز", director: "زهره ‌یحیایی", venue: "تماشاخانه ‌جوانمرد", when: "از ۱۵ آذر · ساعت ۱۹:۰۰", desc: "نه، گمان نمی‌کنم عشق پایدار بماند...عشق هم به کوتاهی‌اش، به شورانگیزی و تلاطم‌اش عشق می‌شود وگرنه همه‌اش می‌شود همین روزمرگی‌هایی که ما می‌گذرانیم. از پس روزها و شب‌های تکراری و بوسه‌های از سر وظیفه و گفتگوهای کسالت‌بار...", address: "خیابان نجات‌الهی، خیابان سمیه، پلاک ۲۶۰" },
        en: { title: "I, Beh Two, Autumn", director: "Zohreh Yahyaie", venue: "Tamashakhaneh theatre", when: "From 6 Nov · 19:00", desc: "No, I don’t think love is meant to last... It is precisely in its brevity, its intensity, and its turbulence that love truly becomes love; otherwise, it would just devolve into the same mundane routine we live through—endless, repetitive days and nights, kisses given out of mere obligation, and tedious conversations...", address: "260 Somayyeh Street, Nejatollahi Street" }
    },
    {
        id: "lotteries",
        status: "now",
        genre: "g4",
        tiwall: "https://www.tiwall.com/p/lutriha",
        image: "../assets/images/lutriha.webp",
        fa: { title: "لوتری‌ها", director: "سیما ‌شکری", venue: "تئاتر آبی", when: "از ۴ آبان تا ۱۵ آبان · ساعت ۱۸:۳۰", desc: "زنی در طول دوران جنگ‌های مذهبی آلمان، دو پسر خود را از دست می‌دهد و برای زنده ماندن تنها دخترش تلاش می‌کند.", address: "خیابان ولیعصر بالاتر از چهارراه طالقانی، بعد از کوچه ریاض، پلاک ۱۵۹۵" },
        en: { title: "lotteries", director: "Sima Shokri", venue: "Blue theatre", when: "From 25 Dec Until 6 Nov · 18:30", desc: "During the German religious wars, a woman loses her two sons and struggles to keep her only daughter alive.", address: "Valiasr Street, above Taleghani Intersection, past Riaz Alley, No. 1595" },
        gallery: [
            "../assets/images/lotteries-1.webp",
            "../assets/images/lotteries-2.webp",
            "../assets/images/lotteries-3.webp",
            "../assets/images/lotteries-4.webp"
        ]
    },
    {
        id: "sahrahSuzanne",
        status: "now",
        genre: "g2",
        tiwall: "https://www.tiwall.com/p/saherehsoozan",
        image: "../assets/images/saherehsoozan.webp",
        fa: { title: "ساحره سوزان", director: "ستاره ‌افشون", venue: "تئاتر مرکزی", when: "از ۴ آبان تا ۱۵ آبان · ساعت ۱۸:۳۰", desc: "اتفاقات نمایش برگرفته از وقایع تاریخی در شهر سْیلِم ایالت ماساچوست آمریکاست.", address: "رشت، بلوار انصاری، بلوار احمدزاده، جنب بوستان ملت" },
        en: { title: "Sahrah Suzanne", director: "Setareh Afshon", venue: "Center theatre", when: "From 25 Dec Until 6 Nov · 18:30", desc: "The events in the play are based on historical occurrences in the town of Salem, Massachusetts, USA.", address: "Rasht, Ansari Blvd., Ahmadzadeh Blvd., next to Mellat Park" },
        gallery: [
            "../assets/images/sahrahSuzanne-1.webp",
            "../assets/images/sahrahSuzanne-2.webp",
            "../assets/images/sahrahSuzanne-3.webp",
            "../assets/images/sahrahSuzanne-4.webp"
        ]
    },

];
const ARTICLES = [
    {
        id: "godot",
        tag: "k0",
        image: "../assets/images/k0.webp",
        fa: {
            kind: "مقاله", title: "در انتظار گودو", date: "۱۴۰۵", mins: "۸",
            body: ["در انتظار گودو، اثر برجسته ساموئل بکت، یکی از مهم‌ترین نمایشنامه‌های ادبیات ابزورد (پوچ‌گرا) در قرن بیستم است. این نمایشنامه داستان دو شخصیت به نام‌های ولادیمیر و استراگون را روایت می‌کند که در مکانی نامشخص، زیر درختی خشک، منتظر آمدن فردی به نام گودو هستند. آن‌ها نمی‌دانند گودو دقیقاً چه کسی است یا چرا باید منتظر او بمانند، اما همچنان به آمدنش امید دارند. این انتظار بی‌پایان، محور اصلی داستانی است که در ظاهر اتفاق چندانی در آن رخ نمی‌دهد، اما در لایه‌های عمیق‌تر، پرسش‌های مهمی درباره معنای زندگی و ماهیت انسان مطرح می‌کند.", "بکت در این اثر، تصویری از وضعیت انسان در جهانی نامطمئن و گاه بی‌معنا ارائه می‌دهد. گفت‌وگوهای تکراری، سکوت‌های طولانی، فراموشی، شوخی‌های تلخ و اتفاقات روزمره، همگی نشان‌دهنده تلاش انسان برای فرار از تنهایی و مواجهه با پوچی هستند. شخصیت‌های نمایشنامه با وجود خستگی و ناامیدی، نمی‌توانند از انتظار دست بکشند؛ زیرا امید به آمدن گودو، تنها چیزی است که به روزهای تکراری آن‌ها معنا می‌بخشد. از این منظر، گودو می‌تواند نمادی از نجات، خوشبختی، خداوند یا هر هدف دست‌نیافتنی دیگری باشد که انسان رسیدن به آن را به آینده موکول می‌کند.", "اهمیت نمایشنامه «در انتظار گودو» در این است که مخاطب را با پرسشی اساسی روبه‌رو می‌کند: آیا زندگی چیزی جز انتظار کشیدن برای اتفاقی است که شاید هرگز رخ ندهد؟ بکت پاسخی قطعی به این پرسش نمی‌دهد و همین ابهام، اثر را به تجربه‌ای تأمل‌برانگیز تبدیل می‌کند. شاید تلخ‌ترین حقیقت نمایشنامه این باشد که انسان‌ها گاهی آن‌قدر در انتظار تغییر شرایط، رسیدن خوشبختی یا ظهور یک نجات‌دهنده غرق می‌شوند که فراموش می‌کنند زمان حال نیز بخشی از زندگی آن‌هاست. «در انتظار گودو» در نهایت اثری درباره امید و ناامیدی، گذر زمان و تلاش انسان برای یافتن معنا در جهانی است که لزوماً معنای مشخصی به او ارائه نمی‌دهد."]
        },
        en: {
            kind: "Article", title: "Waiting for Godot", date: "2026", mins: "8",
            body: ["Waiting for Godot, a remarkable play by Samuel Beckett, is one of the most significant works of absurdist literature in the twentieth century. The play tells the story of two characters, Vladimir and Estragon, who are waiting for a man named Godot in an unknown place, beneath a tree. They do not know exactly who Godot is or why they must wait for him, yet they continue to hope that he will arrive. This endless waiting is the central theme of a play in which very little seems to happen on the surface, while deeper layers raise important questions about the meaning of life and the human condition.", "Through this work, Beckett presents a picture of human existence in an uncertain and seemingly meaningless world. Repetitive conversations, long silences, forgetfulness, dark humor, and ordinary daily events all reflect humanity's struggle to escape loneliness and confront the absurdity of existence. Despite their exhaustion and disappointment, the two characters cannot bring themselves to stop waiting, because the hope of Godot's arrival is the only thing that gives meaning to their repetitive days. From this perspective, Godot can be interpreted as a symbol of salvation, happiness, God, or any other unattainable goal that people constantly postpone their lives in expectation of.", "The significance of Waiting for Godot lies in the fundamental question it presents to its audience: Is life anything more than waiting for something that may never happen? Beckett offers no definite answer, and this ambiguity is what makes the play such a thought-provoking experience. Perhaps the most painful truth of the play is that people sometimes become so absorbed in waiting for circumstances to change, happiness to arrive, or a savior to appear that they forget the present moment is also part of their lives. Ultimately, Waiting for Godot is a work about hope and despair, the passage of time, and humanity's endless search for meaning in a world that does not necessarily provide one."]
        }
    },
    {
        id: "death-of-a-salesman",
        tag: "k1",
        image: "../assets/images/k1.webp",
        fa: {
            kind: "نقد", title: "مرگ فروشنده؛ فروپاشی رؤیای آمریکایی روی صحنه", date: "۱۴۰۵", mins: "۲",
            body: ["مرگ فروشنده، اثر برجسته آرتور میلر، یکی از تأثیرگذارترین نمایشنامه‌های قرن بیستم است که به نقد رؤیای آمریکایی و پیامدهای آن بر زندگی انسان می‌پردازد. داستان درباره ویلی لومان، فروشنده‌ای سالخورده است که تمام عمر خود را صرف تلاش برای رسیدن به موفقیت، ثروت و جایگاه اجتماعی بهتر کرده است. او باور دارد که محبوبیت و ظاهر موفق، کلید خوشبختی هستند؛ اما با گذشت زمان، متوجه می‌شود که زندگی‌اش با آرزوهایی که در سر داشته فاصله زیادی پیدا کرده است. ویلی در مواجهه با شکست‌های شغلی و خانوادگی، به گذشته پناه می‌برد و میان خاطرات، واقعیت و خیال سرگردان می‌شود.", "آرتور میلر در این نمایشنامه، تصویری تلخ از جامعه‌ای ارائه می‌دهد که ارزش انسان‌ها را با میزان درآمد، موفقیت اقتصادی و جایگاه اجتماعی آن‌ها می‌سنجد. ویلی لومان قربانی باورهایی است که سال‌ها به آن‌ها اعتقاد داشته و اکنون نمی‌تواند شکست خود را بپذیرد. رابطه پیچیده او با همسر و فرزندانش، به‌ویژه پسرش بیف، نشان می‌دهد که چگونه انتظارات غیرواقع‌بینانه و فشار برای موفقیت می‌توانند روابط خانوادگی را تخریب کنند. نمایشنامه همچنین به شکاف میان نسل‌ها و تفاوت میان آرزوهای فردی و انتظارات جامعه می‌پردازد.", "اهمیت مرگ فروشنده در این است که نشان می‌دهد رؤیای موفقیت، اگر بر پایه توهمات و معیارهای نادرست بنا شود، می‌تواند به جای خوشبختی، به ناامیدی و فروپاشی انسان منجر شود. ویلی لومان نمادی از افرادی است که در تلاش برای رسیدن به تصویری ایده‌آل از موفقیت، ارزش واقعی خود و زندگی‌شان را فراموش می‌کنند. میلر با روایت تراژدی ویلی، مخاطب را به بازنگری در مفهوم موفقیت وادار می‌کند و این پرسش را مطرح می‌سازد که آیا ارزش یک انسان واقعاً با دستاوردهای مالی و تأیید دیگران تعیین می‌شود؟"]
        },
        en: {
            kind: "Critique", title: "Death of a Salesman: The Collapse of the American Dream on Stage", date: "2026", mins: "2",
            body: ["Death of a Salesman, a remarkable play by Arthur Miller, is one of the most influential dramatic works of the twentieth century. It explores the American Dream and its impact on human life. The story follows Willy Loman, an aging salesman who has spent his entire life pursuing success, wealth, and a better social position. He believes that popularity and appearance are the keys to happiness. However, as time passes, he realizes that his life is far removed from the dreams he once had. Faced with professional and family failures, Willy escapes into the past, becoming increasingly lost between memories, reality, and imagination.", "In this play, Arthur Miller presents a tragic picture of a society that measures human worth through income, financial success, and social status. Willy Loman becomes a victim of the beliefs he has followed for years, yet he is unable to accept his own failures. His complicated relationships with his wife and children, particularly his son Biff, reveal how unrealistic expectations and the constant pressure to succeed can destroy family relationships. The play also explores the generation gap and the conflict between personal dreams and society's expectations.", "The significance of Death of a Salesman lies in its portrayal of how the pursuit of success, when built on illusions and false values, can lead not to happiness but to disappointment and personal destruction. Willy Loman represents those who become so consumed by the pursuit of an ideal image of success that they forget their true worth and the value of their lives. Through Willy's tragedy, Miller encourages the audience to reconsider the meaning of success and raises an essential question: Is a person's worth truly determined by financial achievements and the approval of others?"]
        }

    },
    {
        id: "the-world-of-a-theater-director",
        tag: "k2",
        image: "../assets/images/k2.webp",
        fa: {
            kind: "گفت‌وگو", title: "جهان کارگردان تئاتر", date: "۱۴۰۵",
            body: ["کارگردانی تئاتر یکی از مهم‌ترین و پیچیده‌ترین نقش‌ها در هنرهای نمایشی است. کارگردان فردی است که با تکیه بر خلاقیت، دانش هنری و درک عمیق از متن، تمام عناصر یک نمایش را در مسیری هماهنگ هدایت می‌کند. او نه‌تنها مسئول تفسیر نمایشنامه و انتقال مفهوم آن به مخاطب است، بلکه باید بازیگران، طراحان صحنه، نور، لباس و موسیقی را نیز در کنار یکدیگر قرار دهد تا اثری منسجم و تأثیرگذار خلق شود. در واقع، کارگردان با نگاه منحصربه‌فرد خود به یک متن مکتوب جان می‌بخشد و آن را به تجربه‌ای زنده روی صحنه تبدیل می‌کند.", "جهان یک کارگردان تئاتر، دنیایی سرشار از تصمیم‌گیری، چالش و خلاقیت است. او باید شخصیت‌ها را به‌درستی تحلیل کند، روابط میان آن‌ها را بشناسد و برای هر صحنه، میزانسن و شیوه اجرایی مناسبی انتخاب کند. ارتباط مؤثر با بازیگران و توانایی انتقال ایده‌ها به گروه اجرایی، از مهم‌ترین مهارت‌های یک کارگردان موفق به شمار می‌رود. علاوه بر این، کارگردان باید بتواند میان دیدگاه هنری خود، امکانات اجرایی و انتظارات مخاطب تعادل برقرار کند. هر انتخاب، از نحوه حرکت یک بازیگر تا تغییر نور در یک لحظه حساس، می‌تواند بر احساس و برداشت تماشاگر تأثیر بگذارد.", "در نهایت، کارگردانی تئاتر فراتر از مدیریت یک اجرای صحنه‌ای است؛ این هنر نوعی خلق جهان‌های تازه و ارائه دیدگاه‌های متفاوت درباره زندگی و انسان است. هر کارگردان با سبک، تجربه و جهان‌بینی خود، تفسیری متفاوت از یک داستان ارائه می‌دهد و به مخاطب فرصت می‌دهد تا واقعیت را از زاویه‌ای تازه ببیند. قدرت یک کارگردان تنها در اجرای دقیق نمایشنامه نیست، بلکه در توانایی او برای ایجاد ارتباطی عمیق میان اثر هنری و تماشاگر نهفته است. به همین دلیل، کارگردانی را می‌توان ترکیبی از هنر، رهبری، تفکر و تخیل دانست."]
        },
        en: {
            kind: "Interview", title: "The World of a Theater Director", date: "2026",
            body: ["Theatre directing is one of the most important and complex roles in the performing arts. A director is an artist who uses creativity, artistic knowledge, and a deep understanding of the script to guide all the elements of a theatrical production toward a unified vision. The director is not only responsible for interpreting the play and communicating its meaning to the audience but also for bringing together actors, set designers, lighting, costumes, and music to create a coherent and powerful performance. In essence, a director brings a written text to life through a unique artistic perspective, transforming it into a living experience on stage.", "The world of a theatre director is filled with decision-making, challenges, and creativity. A director must carefully analyze the characters, understand their relationships, and choose appropriate staging techniques and movements for every scene. Effective communication with actors and the ability to convey artistic ideas to the production team are among the most essential qualities of a successful director. Furthermore, a director must maintain a balance between personal artistic vision, practical limitations, and audience expectations. Every choice, from an actor's movement to a lighting change during an emotional moment, can influence the audience's feelings and interpretation of the performance.", "Ultimately, theatre directing goes beyond managing a stage production; it is an art of creating new worlds and presenting different perspectives on life and human nature. Every director brings a unique style, experience, and worldview to a production, offering a different interpretation of a story and allowing the audience to see reality from a new perspective. A director's strength lies not only in presenting the script accurately but also in creating a meaningful connection between the artistic work and its audience. For this reason, theatre directing can be considered a combination of art, leadership, intellectual insight, and imagination."]
        }

    },
    {
        id: "from-taziyeh-to-modern-theater",
        tag: "k3",
        image: "../assets/images/k3.webp",
        fa: {
            kind: "تاریخچه", title: "از تعزیه تا تئاتر مدرن؛ روایت شکل‌گیری تئاتر ایران", date: "۱۴۰۵",
            body: ["تئاتر ایران ریشه در سنت‌ها، آیین‌ها و مراسم نمایشی کهن دارد. یکی از مهم‌ترین جلوه‌های نمایشی در تاریخ ایران، تعزیه است؛ نوعی نمایش آیینی و مذهبی که با روایت واقعه کربلا و شهادت امام حسین (ع) شکل گرفت و به‌تدریج به یکی از شناخته‌شده‌ترین اشکال نمایش سنتی ایران تبدیل شد. تعزیه با استفاده از موسیقی، آواز، لباس‌های نمادین و حرکات نمایشی، داستان‌های مذهبی را برای تماشاگران بازگو می‌کرد. این شیوه نمایشی علاوه بر جنبه مذهبی، نقش مهمی در حفظ سنت‌های نمایشی و ایجاد ارتباط میان اجراکنندگان و مخاطبان داشت.", "با ورود اندیشه‌های جدید و گسترش ارتباط ایران با کشورهای اروپایی در دوره قاجار، زمینه‌های شکل‌گیری تئاتر مدرن در ایران فراهم شد. سفرهای ناصرالدین‌شاه به اروپا و آشنایی ایرانیان با شیوه‌های جدید نمایش، در این تحول تأثیرگذار بود. در همین دوره، ترجمه و اقتباس نمایشنامه‌های خارجی، تأسیس گروه‌های نمایشی و شکل‌گیری سالن‌های تئاتر گسترش یافت. میرزا فتحعلی آخوندزاده و میرزا آقا تبریزی از چهره‌های تأثیرگذار در آغاز نمایشنامه‌نویسی مدرن ایران بودند. به‌تدریج، موضوعات اجتماعی، سیاسی و انتقادی نیز وارد نمایشنامه‌های ایرانی شدند و تئاتر از قالب صرفاً آیینی و سنتی فاصله گرفت.", "در دوران معاصر، تئاتر ایران با حضور هنرمندان، نویسندگان و کارگردانان برجسته، مسیر تازه‌ای را تجربه کرد. افرادی مانند بهرام بیضایی، غلامحسین ساعدی و اکبر رادی با آثار خود به گسترش نمایشنامه‌نویسی و شکل‌گیری هویت مستقل تئاتر ایران کمک کردند. تئاتر امروز ایران ترکیبی از عناصر سنتی، شیوه‌های مدرن و تجربه‌های نوآورانه است و همچنان به موضوعاتی مانند هویت، جامعه، فرهنگ و مسائل انسانی می‌پردازد. مسیر تحول تئاتر ایران، از تعزیه و نمایش‌های آیینی تا اجراهای مدرن و تجربی، نشان‌دهنده توانایی این هنر در حفظ ریشه‌های فرهنگی و هم‌زمان سازگاری با تحولات جهان معاصر است."]
        },
        en: {
            kind: "History", title: "From Ta'ziyeh to Modern Theater: The Story of the Emergence of Iranian Theater", date: "2026",
            body: ["Iranian theatre has its roots in ancient traditions, rituals, and traditional performances. One of the most significant theatrical forms in Iranian history is Ta'zieh, a religious performance that developed around the events of Karbala and the martyrdom of Imam Hussein. Over time, it became one of the most recognizable forms of traditional Iranian theatre. Through music, singing, symbolic costumes, and dramatic movements, Ta'zieh presented religious stories to audiences. Beyond its religious significance, it also played an important role in preserving theatrical traditions and creating a strong connection between performers and spectators.", "With the introduction of new ideas and the expansion of Iran's cultural connections with European countries during the Qajar period, the foundations of modern theatre began to emerge. Naser al-Din Shah's visits to Europe and the exposure of Iranian intellectuals to new theatrical styles contributed to this transformation. During this period, the translation and adaptation of foreign plays, the establishment of theatrical groups, and the development of theatre venues became increasingly common. Mirza Fath-Ali Akhundzadeh and Mirza Aqa Tabrizi were among the influential figures in the early development of modern Iranian playwriting. Gradually, social, political, and critical themes became part of Iranian plays, allowing theatre to move beyond its traditional and exclusively ritualistic forms.", "In the contemporary era, Iranian theatre entered a new phase through the contributions of influential artists, playwrights, and directors. Figures such as Bahram Beyzai, Gholam-Hossein Saedi, and Akbar Radi played significant roles in developing Iranian playwriting and establishing a distinct theatrical identity. Today, Iranian theatre combines traditional elements, modern techniques, and innovative approaches while continuing to explore themes such as identity, society, culture, and human experience. The evolution of Iranian theatre, from Ta'zieh and ritual performances to modern and experimental productions, demonstrates how this art form has preserved its cultural roots while adapting to the changes of the contemporary world."]
        }
    }
];
// ---------- Card templates ----------
const playCard = (t, play) => {
    const info = play[state.lang];
    const cover = play.image
        ? `<img src="${ROOT}${play.image}" alt="${info.title}" loading="lazy">`
        : t.cv;
    const title = info ? info.title : t.pt;
    const credit = info ? `${info.author} · ${info.year}` : t.pa;
    return `<a class="card v" href="${ROOT ? "" : "pages/"}play.html?id=${play.id}"><div class="ph cover">${cover}</div><div class="bd"><span class="tag">${t[play.tag]}</span><h3 class="hd">${title}</h3><span class="mu">${credit}</span><span class="more">${t.more}</span></div></a>`;
};
const performanceCard = (t, show) => {
    const info = show[state.lang];
    const poster = show.image
        ? `<img src="${show.image}" alt="${info.title}" loading="lazy">`
        : t.pp;
    const title = info ? info.title : t.ft;
    const credit = info ? `${info.director} · ${info.venue}` : t.fd;
    const when = info ? info.when : t.fc;
    return `<a class="card" href="${ROOT ? "" : "pages/"}performance.html?id=${show.id}"><div class="ph poster">${poster}</div><div class="bd"><span class="tag">${t[show.status]}</span><h3 class="hd">${title}</h3><span class="mu">${credit}</span><span class="mu">${when}</span><span class="more">${t.more}</span></div></a>`;
};
const articleCard = (t, article) => {
    const info = article[state.lang];
    const thumb = article.image
        ? `<img src="${article.image}" alt="${info.title}" loading="lazy">`
        : t.im;
    const label = info ? `${info.kind} · ${info.date}` : t[article.tag];

    const title = info ? info.title : t.at;
    return `<a class="card v" href="${ROOT ? "" : "pages/"}article.html?id=${article.id}"><div class="ph thumb">${thumb}</div><div class="bd"><span class="ct">${label}</span><h3 class="hd">${title}</h3></div></a>`;
};

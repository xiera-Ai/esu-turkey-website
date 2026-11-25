(()=>{
const D=document,$=s=>D.querySelector(s),$$=s=>[...D.querySelectorAll(s)];
const EN={
"الخريطة":"Map","الخدمات":"Services","الفعاليات":"Events","التقارير":"Reports","الشكاوى":"Complaints","قدّم شكوى":"Submit a complaint","جديد":"New",
"باب الترشح للمكتب المركزي مفتوح ←":"Central office candidacy is open →","اتحاد الطلاب المصريين":"Egyptian Students’ Union",
"خريطة اتحادات الولايات، وشكاوى تُتابع حتى تُحل، وتقرير شهري من كل منطقة. كل ما يخص الطالب المصري في تركيا في مكان واحد.":"A map of city unions, complaints tracked until they’re solved, and a monthly report from every region. Everything an Egyptian student in Türkiye needs, in one place.",
"شاهد نظام التقارير":"See the reports system","مدينة جامعية على الخريطة":"university cities on the map","مناطق ومنسق لكل منطقة":"regions, one officer each","متابع لصفحة الاتحاد":"followers of the union’s page",
"دليل الاتحاد · خريطة المدن":"Union directory · City map","مباشر":"Live","مركز منطقة":"Region hub","مدينة جامعية":"University city","صفحات اتحادات الولايات تُضاف بعد الانتخابات":"City union pages are added after the elections",
"متابع على إنستجرام":"followers on Instagram","منشور وفعالية":"posts and events","فعالية رئيسية موثقة":"documented main events","حالات لفرز كل مشكلة":"statuses to sort every issue",
"منصة واحدة":"One platform","كل خدمات الاتحاد":"Every union service","في شاشة واحدة.":"on one screen.",
"من أول يوم في مدينتك حتى التخرج: تعرف اتحادك، تشتكي، وتتابع ما يحدث كل شهر.":"From your first day in your city to graduation: find your union, file a complaint, and follow what happens every month.",
"مشكلة في السكن · إسطنبول":"Housing issue · Istanbul","تم الحل":"Solved","تأخير أوراق الجامعة · أنقرة":"University paperwork delay · Ankara","جاري الحل":"In progress","دعم لفعالية رمضان · قونية":"Support for a Ramadan event · Konya","تحتاج دعمًا":"Needs support","شكوى ضد عضو بالاتحاد":"Dispute inside a branch union","المجلس الرقابي":"Oversight committee",
"شكوى تُتابع حتى تُغلق":"Complaints tracked until closed","كل شكوى لها حالة واضحة، وتبقى في الملخص الشهري حتى تُحل. ويمكنك إرسالها بدون اسم.":"Every complaint has a clear status and stays in the monthly summary until it’s solved. You can send it anonymously.",
"تقرير شهري من كل اتحاد":"A monthly report from every union","عشر دقائق لكل اتحاد، وملخص مفروز للمكتب المركزي.":"Ten minutes per union, and a sorted summary for the central union.",
"إسطنبول":"Istanbul","منطقة":"Region","الغرب":"West","الوسط":"Central","الشرق":"East","منسق لكل منطقة":"An officer for every region","أقرب شخص لاتحاد مدينتك، يحل ما يستطيع ويرفع الباقي.":"The closest person to your city’s union: solves what they can and escalates the rest.",
"فيديو أول كل شهر":"A video every month","30 ثانية: ما وصل، وما قُدّم من دعم، وما حُلّ.":"30 seconds: what came in, what support was given, and what was solved.",
"باب الترشح مفتوح":"Candidacy is open","نماذج الاتحاد":"Union forms","على الموقع":"On the site","إعلانات ونماذج الاتحاد":"Union announcements and forms","كل نموذج جديد يظهر لك أول ما تفتح الموقع.":"Every new form shows up the moment you open the site.",
"فعاليات تجمعنا في الغربة.":"Events that bring us together abroad.","حفل التخرج، والدوري المصري، وإفطار رمضان، والملتقيات. كل فعالية موثقة على صفحة الاتحاد.":"Graduation, the Egyptian League, Ramadan iftar and our forums. Every event is documented on the union’s page.",
"نظام التقرير الشهري":"Monthly report system","شهر كامل":"A whole month","في خمس محطات.":"in five stops.","ولا مشكلة تُنسى: كل مشكلة تُفرز، وتُتابع، وتظهر نتيجتها للطلاب.":"No issue is forgotten: every issue is sorted, followed up, and its outcome shown to students.",
"اليوم 1":"Day 1","رابط التقرير يصل للجميع":"The report link reaches everyone","بريد تلقائي لرئيس كل اتحاد ولاية ومنسق كل رابطة، فيه رابط نموذج التقرير. عشر دقائق ويكون جاهزًا.":"An automatic email to every branch union officer with the report form link. Ten minutes and it’s done.",
"اليوم 3":"Day 3","تذكير لمن تأخر":"A reminder for late unions","النظام يعرف من رفع ومن لم يرفع، ويرسل تذكيرًا للمتأخرين فقط.":"The system knows who submitted and who didn’t, and reminds only the late ones.",
"اليوم 4":"Day 4","الفرز في خمس حالات":"Sorted into five statuses","منسق المنطقة يحل ما يستطيع، ثم يفرز مسؤول المناطق كل مشكلة في حالتها.":"The region officer solves what they can, then the Regions Officer sorts every issue into its status.",
"اليوم 7":"Day 7","ملخص للمكتب المركزي":"A summary for the central union","ملخص مقسم بالحالات، مع قائمة الاتحادات المتأخرة، وما يحتاج تدخل المجلس الرقابي يصله مباشرة.":"A summary split by status, with the list of late unions. Anything that needs the oversight committee goes straight to it.",
"اليوم 10":"Day 10","النشر للطلاب":"Published for students","الجزء العام من كل تقرير يُنشر على الموقع، بدون أي بيانات شخصية.":"The public part of every report goes on the site, with no personal data.",
"بريد جديد":"New email","من:":"From:","نظام تقارير الاتحاد":"Union reports system","إلى:":"To:","رئيس اتحاد ولاية إزمير":"İzmir city union officer","الموضوع:":"Subject:","تقرير الشهر · يُرفع خلال 3 أيام":"This month’s report · due within 3 days",
"السلام عليكم، حان موعد تقرير الشهر. املأ النموذج: الفعاليات، الإنجازات، المشكلات وطلبات الدعم.":"Hello, it’s time for this month’s report. Fill in the form: events, achievements, issues and support requests.",
"افتح نموذج التقرير":"Open the report form","حالة التقارير":"Report status","رُفع":"Submitted","أنقرة":"Ankara","إزمير":"İzmir","قونية":"Konya","أُرسل تذكير":"Reminder sent","طرابزون":"Trabzon",
"مشكلة من اتحاد أنقرة":"Issue from the Ankara union","تأخير في أوراق الإقامة لعدد من الطلاب الجدد":"Residence paperwork delays for several new students","تعليق منسق المنطقة:":"Region officer’s note:","تواصلنا مع مكتب الطلاب الأجانب":"We contacted the international students office","لا يمكن حلها":"Can’t be solved",
"ملخص الشهر · للمكتب المركزي":"Monthly summary · central union","تقرير اتحاد إزمير · منشور":"İzmir union report · published","فعاليات الشهر":"Events this month","مشكلات حُلّت":"Issues solved",
"قدّم شكواك":"Submit your complaint","وتابعها حتى تُحل.":"and follow it until it’s solved.","١":"1","٢":"2","٣":"3","اكتب شكواك":"Write your complaint","المدينة ونوع المشكلة والتفاصيل. الاسم اختياري.":"City, type of issue and details. Your name is optional.",
"تصل لمسؤول منطقتك":"It reaches your region officer","يرد عليك خلال 48 ساعة إن تركت وسيلة تواصل.":"They reply within 48 hours if you leave a contact.","تتابَع حتى تُغلق":"Followed until closed","تبقى في كل ملخص شهري حتى تُحل أو يُذكر السبب.":"It stays in every monthly summary until it’s solved or the reason is given.",
"المدينة":"City","نوع الشكوى":"Complaint type","اختر النوع":"Choose a type","سكن":"Housing","جامعة ودراسة":"University and studies","إقامة وأوراق":"Residence and papers","الاتحاد الفرعي":"Branch union","أخرى":"Other",
"تفاصيل الشكوى":"Complaint details","إرسال بدون اسم":"Send anonymously","الاسم":"Name","رقم واتساب أو بريد للرد":"WhatsApp or email for a reply","إرسال الشكوى":"Send complaint",
"اتحاد واحد لكل طالب مصري":"One union for every Egyptian student","في تركيا.":"in Türkiye.","إنستجرام":"Instagram","© 2026 اتحاد الطلاب المصريين – تركيا":"© 2026 Egyptian Students’ Union – Türkiye",
"إعلان من الاتحاد":"Union announcement","باب الترشح للمكتب المركزي مفتوح":"Central office candidacy is open","يفتح الاتحاد العام باب الترشح لشغل مناصب المكتب المركزي. اقرأ اللائحة واملأ النموذج.":"The union has opened candidacy for central office positions. Read the bylaws and fill in the form.",
"ترشّح الآن":"Apply now","لاحقًا":"Later","الرئيسية":"Home","القائمة":"Menu","تبديل الوضع الفاتح والغامق":"Switch light and dark mode","ابحث عن مدينتك":"Search your city","المناطق":"Regions","خريطة تركيا بالمدن الجامعية وخطوط الربط بينها":"Map of Türkiye with university cities and the links between them","روابط":"Links","إغلاق":"Close",
"الكل":"All","مركز المنطقة":"Region hub","من جامعاتها:":"Universities include:","صفحة اتحاد الولاية تُضاف بعد الانتخابات.":"The city union page is added after the elections.",
"أكمل: ":"Complete: ","نسخة تجريبية: سيُربط النموذج بنظام الشكاوى قبل الإطلاق، ولم تُرسل الشكوى.":"Preview version: the form will be connected to the complaints system before launch. Your complaint was not sent.",
"حفل التخرج":"Graduation","الدوري المصري":"Egyptian League","الأيام الثقافية":"Cultural Days","عيد الأضحى":"Eid al-Adha","رمضان":"Ramadan","فعالية أرض كنعان":"Land of Canaan event","الملتقى الأول":"First Forum","الملتقى الثاني":"Second Forum","الزيارات":"Visits","دوري كرة القدم":"Football League","إفطار رمضان":"Ramadan Iftar",
"جامعة إسطنبول":"Istanbul University","جامعة بورصة أولوداغ":"Bursa Uludağ University","جامعة إيجه":"Ege University","جامعة سكاريا":"Sakarya University","جامعة كوجالي":"Kocaeli University","جامعة إسكي شهير عثمان غازي":"Eskişehir Osmangazi University","جامعة باموكالي":"Pamukkale University","جامعة أكدنيز":"Akdeniz University","جامعة أنقرة":"Ankara University","جامعة سلجوق":"Selçuk University","جامعة أرجيس":"Erciyes University","جامعة كارابوك":"Karabük University","جامعة سيواس جمهوريت":"Sivas Cumhuriyet University","جامعة أون دوكوز مايس":"Ondokuz Mayıs University","جامعة البحر الأسود التقنية":"Karadeniz Technical University","جامعة أتاتورك":"Atatürk University","جامعة غازي عنتاب":"Gaziantep University","جامعة إينونو":"İnönü University",
"العربية":"العربية"
};
Object.assign(EN,{"كل شكوى تمر بأربع مراحل. في كل مرحلة، المسؤول يحلها، أو يرفعها للمرحلة التالية، أو يرفعها مع تقرير.":"Every complaint moves through four levels. At each level, the officer solves it, escalates it, or escalates it with a report.",
"المكتب الفرعي":"Branch office","أول من يستلم شكواك في مدينتك":"The first to receive your complaint in your city","منسق المنطقة":"Region officer","يتابع اتحادات منطقته":"Oversees the unions in their region","مسؤول المناطق":"Regions Officer","يفرز ويقرر على مستوى تركيا":"Sorts and decides across Türkiye","الاتحاد العام":"Central union","القرار الأخير والدعم والمجلس الرقابي":"Final decision, support and the oversight committee",
"يحلها":"Solves it","يرفعها":"Escalates","يرفعها مع تقرير":"Escalates with a report","يحيلها للمجلس الرقابي":"Refers to oversight committee","مسار الشكوى":"The complaint’s path","٤":"4"});

const TR={
"الخريطة":"Harita","الخدمات":"Hizmetler","الفعاليات":"Etkinlikler","التقارير":"Raporlar","الشكاوى":"Şikâyetler","قدّم شكوى":"Şikâyet gönder","جديد":"Yeni",
"باب الترشح للمكتب المركزي مفتوح ←":"Merkez ofis adaylık başvuruları açık →","اتحاد الطلاب المصريين":"Mısırlı Öğrenciler Birliği",
"خريطة اتحادات الولايات، وشكاوى تُتابع حتى تُحل، وتقرير شهري من كل منطقة. كل ما يخص الطالب المصري في تركيا في مكان واحد.":"Şehir birliklerinin haritası, çözülene kadar takip edilen şikâyetler ve her bölgeden aylık rapor. Türkiye’deki Mısırlı öğrencinin ihtiyacı olan her şey tek yerde.",
"شاهد نظام التقارير":"Rapor sistemini gör","مدينة جامعية على الخريطة":"haritadaki üniversite şehri","مناطق ومنسق لكل منطقة":"bölge, her birinin sorumlusu var","متابع لصفحة الاتحاد":"birlik sayfası takipçisi",
"دليل الاتحاد · خريطة المدن":"Birlik rehberi · Şehir haritası","مباشر":"Canlı","مركز منطقة":"Bölge merkezi","مدينة جامعية":"Üniversite şehri","صفحات اتحادات الولايات تُضاف بعد الانتخابات":"Şehir birliklerinin sayfaları seçimlerden sonra eklenecek",
"متابع على إنستجرام":"Instagram takipçisi","منشور وفعالية":"gönderi ve etkinlik","فعالية رئيسية موثقة":"belgelenmiş ana etkinlik","حالات لفرز كل مشكلة":"her sorunu sınıflandırmak için durum",
"منصة واحدة":"Tek platform","كل خدمات الاتحاد":"Birliğin tüm hizmetleri","في شاشة واحدة.":"tek ekranda.",
"من أول يوم في مدينتك حتى التخرج: تعرف اتحادك، تشتكي، وتتابع ما يحدث كل شهر.":"Şehrindeki ilk günden mezuniyete kadar: birliğini tanı, şikâyetini ilet ve her ay olanları takip et.",
"مشكلة في السكن · إسطنبول":"Barınma sorunu · İstanbul","تم الحل":"Çözüldü","تأخير أوراق الجامعة · أنقرة":"Üniversite evrak gecikmesi · Ankara","جاري الحل":"Çözülüyor","دعم لفعالية رمضان · قونية":"Ramazan etkinliği için destek · Konya","تحتاج دعمًا":"Destek gerekli","شكوى ضد عضو بالاتحاد":"Şube birliği içinde anlaşmazlık","المجلس الرقابي":"Denetim kurulu",
"شكوى تُتابع حتى تُغلق":"Kapanana kadar takip edilen şikâyet","كل شكوى لها حالة واضحة، وتبقى في الملخص الشهري حتى تُحل. ويمكنك إرسالها بدون اسم.":"Her şikâyetin net bir durumu vardır ve çözülene kadar aylık özette kalır. İsimsiz de gönderebilirsin.",
"تقرير شهري من كل اتحاد":"Her birlikten aylık rapor","عشر دقائق لكل اتحاد، وملخص مفروز للمكتب المركزي.":"Her birlik için on dakika ve genel birlik için sınıflandırılmış bir özet.",
"إسطنبول":"İstanbul","منطقة":"Bölge","الغرب":"Batı","الوسط":"Merkez","الشرق":"Doğu","منسق لكل منطقة":"Her bölgeye bir sorumlu","أقرب شخص لاتحاد مدينتك، يحل ما يستطيع ويرفع الباقي.":"Şehir birliğine en yakın kişi: çözebildiğini çözer, kalanı üste iletir.",
"فيديو أول كل شهر":"Her ayın başında video","30 ثانية: ما وصل، وما قُدّم من دعم، وما حُلّ.":"30 saniye: neler geldi, hangi destek verildi, neler çözüldü.",
"باب الترشح مفتوح":"Adaylık açık","نماذج الاتحاد":"Birlik formları","على الموقع":"Sitede","إعلانات ونماذج الاتحاد":"Birlik duyuruları ve formları","كل نموذج جديد يظهر لك أول ما تفتح الموقع.":"Her yeni form, siteyi açtığın anda karşına çıkar.",
"فعاليات تجمعنا في الغربة.":"Gurbette bizi bir araya getiren etkinlikler.","حفل التخرج، والدوري المصري، وإفطار رمضان، والملتقيات. كل فعالية موثقة على صفحة الاتحاد.":"Mezuniyet töreni, Mısır Ligi, Ramazan iftarı ve buluşmalar. Her etkinlik birliğin sayfasında belgelenmiştir.",
"نظام التقرير الشهري":"Aylık rapor sistemi","شهر كامل":"Koca bir ay","في خمس محطات.":"beş durakta.","ولا مشكلة تُنسى: كل مشكلة تُفرز، وتُتابع، وتظهر نتيجتها للطلاب.":"Hiçbir sorun unutulmaz: her sorun sınıflandırılır, takip edilir ve sonucu öğrencilere gösterilir.",
"اليوم 1":"1. gün","رابط التقرير يصل للجميع":"Rapor bağlantısı herkese ulaşır","بريد تلقائي لرئيس كل اتحاد ولاية ومنسق كل رابطة، فيه رابط نموذج التقرير. عشر دقائق ويكون جاهزًا.":"Her şube birliği sorumlusuna rapor formu bağlantısıyla otomatik e-posta. On dakikada hazır.",
"اليوم 3":"3. gün","تذكير لمن تأخر":"Gecikenlere hatırlatma","النظام يعرف من رفع ومن لم يرفع، ويرسل تذكيرًا للمتأخرين فقط.":"Sistem kimin gönderip kimin göndermediğini bilir ve yalnızca gecikenlere hatırlatma yollar.",
"اليوم 4":"4. gün","الفرز في خمس حالات":"Beş duruma göre sınıflandırma","منسق المنطقة يحل ما يستطيع، ثم يفرز مسؤول المناطق كل مشكلة في حالتها.":"Bölge sorumlusu çözebildiğini çözer, ardından bölgeler sorumlusu her sorunu durumuna göre sınıflandırır.",
"اليوم 7":"7. gün","ملخص للمكتب المركزي":"Genel birliğe özet","ملخص مقسم بالحالات، مع قائمة الاتحادات المتأخرة، وما يحتاج تدخل المجلس الرقابي يصله مباشرة.":"Durumlara göre ayrılmış bir özet ve geciken birliklerin listesi. Denetim kurulunu gerektiren konular doğrudan kurula gider.",
"اليوم 10":"10. gün","النشر للطلاب":"Öğrencilere yayın","الجزء العام من كل تقرير يُنشر على الموقع، بدون أي بيانات شخصية.":"Her raporun kamuya açık kısmı, hiçbir kişisel veri olmadan sitede yayımlanır.",
"بريد جديد":"Yeni e-posta","من:":"Kimden:","نظام تقارير الاتحاد":"Birlik rapor sistemi","إلى:":"Kime:","رئيس اتحاد ولاية إزمير":"İzmir şehir birliği sorumlusu","الموضوع:":"Konu:","تقرير الشهر · يُرفع خلال 3 أيام":"Bu ayın raporu · 3 gün içinde gönderilmeli",
"السلام عليكم، حان موعد تقرير الشهر. املأ النموذج: الفعاليات، الإنجازات، المشكلات وطلبات الدعم.":"Merhaba, bu ayın rapor zamanı geldi. Formu doldurun: etkinlikler, başarılar, sorunlar ve destek talepleri.",
"افتح نموذج التقرير":"Rapor formunu aç","حالة التقارير":"Rapor durumu","رُفع":"Gönderildi","أنقرة":"Ankara","إزمير":"İzmir","قونية":"Konya","أُرسل تذكير":"Hatırlatma gönderildi","طرابزون":"Trabzon",
"مشكلة من اتحاد أنقرة":"Ankara birliğinden bir sorun","تأخير في أوراق الإقامة لعدد من الطلاب الجدد":"Bazı yeni öğrencilerin ikamet evraklarında gecikme","تعليق منسق المنطقة:":"Bölge sorumlusunun notu:","تواصلنا مع مكتب الطلاب الأجانب":"Uluslararası öğrenci ofisiyle iletişime geçtik","لا يمكن حلها":"Çözülemez",
"ملخص الشهر · للمكتب المركزي":"Aylık özet · genel birlik","تقرير اتحاد إزمير · منشور":"İzmir birliği raporu · yayımlandı","فعاليات الشهر":"Bu ayın etkinlikleri","مشكلات حُلّت":"Çözülen sorunlar",
"قدّم شكواك":"Şikâyetini gönder","وتابعها حتى تُحل.":"ve çözülene kadar takip et.","١":"1","٢":"2","٣":"3","٤":"4",
"المدينة":"Şehir","نوع الشكوى":"Şikâyet türü","اختر النوع":"Bir tür seç","سكن":"Barınma","جامعة ودراسة":"Üniversite ve eğitim","إقامة وأوراق":"İkamet ve evrak","الاتحاد الفرعي":"Şube birliği","أخرى":"Diğer",
"تفاصيل الشكوى":"Şikâyet ayrıntıları","إرسال بدون اسم":"İsimsiz gönder","الاسم":"Ad","رقم واتساب أو بريد للرد":"Yanıt için WhatsApp veya e-posta","إرسال الشكوى":"Şikâyeti gönder",
"اتحاد واحد لكل طالب مصري":"Her Mısırlı öğrenci için tek birlik","في تركيا.":"Türkiye’de.","إنستجرام":"Instagram","© 2026 اتحاد الطلاب المصريين – تركيا":"© 2026 Mısırlı Öğrenciler Birliği – Türkiye",
"إعلان من الاتحاد":"Birlik duyurusu","باب الترشح للمكتب المركزي مفتوح":"Merkez ofis adaylık başvuruları açık","يفتح الاتحاد العام باب الترشح لشغل مناصب المكتب المركزي. اقرأ اللائحة واملأ النموذج.":"Genel birlik, merkez ofis görevleri için adaylık başvurularını açtı. Yönetmeliği okuyun ve formu doldurun.",
"ترشّح الآن":"Şimdi başvur","لاحقًا":"Sonra","الرئيسية":"Ana sayfa","القائمة":"Menü","تبديل الوضع الفاتح والغامق":"Açık ve koyu mod arasında geçiş","ابحث عن مدينتك":"Şehrini ara","المناطق":"Bölgeler","خريطة تركيا بالمدن الجامعية وخطوط الربط بينها":"Üniversite şehirleri ve aralarındaki bağlantılarla Türkiye haritası","روابط":"Bağlantılar","إغلاق":"Kapat",
"الكل":"Tümü","مركز المنطقة":"Bölge merkezi","من جامعاتها:":"Üniversitelerinden:","صفحة اتحاد الولاية تُضاف بعد الانتخابات.":"Şehir birliği sayfası seçimlerden sonra eklenecek.",
"أكمل: ":"Tamamla: ","نسخة تجريبية: سيُربط النموذج بنظام الشكاوى قبل الإطلاق، ولم تُرسل الشكوى.":"Ön izleme sürümü: form, yayından önce şikâyet sistemine bağlanacak. Şikâyetin gönderilmedi.",
"حفل التخرج":"Mezuniyet töreni","الدوري المصري":"Mısır Ligi","الأيام الثقافية":"Kültür Günleri","عيد الأضحى":"Kurban Bayramı","رمضان":"Ramazan","فعالية أرض كنعان":"Kenan Toprağı etkinliği","الملتقى الأول":"Birinci Buluşma","الملتقى الثاني":"İkinci Buluşma","الزيارات":"Ziyaretler","دوري كرة القدم":"Futbol Ligi","إفطار رمضان":"Ramazan İftarı",
"جامعة إسطنبول":"İstanbul Üniversitesi","جامعة بورصة أولوداغ":"Bursa Uludağ Üniversitesi","جامعة إيجه":"Ege Üniversitesi","جامعة سكاريا":"Sakarya Üniversitesi","جامعة كوجالي":"Kocaeli Üniversitesi","جامعة إسكي شهير عثمان غازي":"Eskişehir Osmangazi Üniversitesi","جامعة باموكالي":"Pamukkale Üniversitesi","جامعة أكدنيز":"Akdeniz Üniversitesi","جامعة أنقرة":"Ankara Üniversitesi","جامعة سلجوق":"Selçuk Üniversitesi","جامعة أرجيس":"Erciyes Üniversitesi","جامعة كارابوك":"Karabük Üniversitesi","جامعة سيواس جمهوريت":"Sivas Cumhuriyet Üniversitesi","جامعة أون دوكوز مايس":"Ondokuz Mayıs Üniversitesi","جامعة البحر الأسود التقنية":"Karadeniz Teknik Üniversitesi","جامعة أتاتورك":"Atatürk Üniversitesi","جامعة غازي عنتاب":"Gaziantep Üniversitesi","جامعة إينونو":"İnönü Üniversitesi",
"كل شكوى تمر بأربع مراحل. في كل مرحلة، المسؤول يحلها، أو يرفعها للمرحلة التالية، أو يرفعها مع تقرير.":"Her şikâyet dört aşamadan geçer. Her aşamada sorumlu kişi şikâyeti çözer, bir üst kademeye iletir ya da raporla birlikte iletir.",
"المكتب الفرعي":"Şube ofisi","أول من يستلم شكواك في مدينتك":"Şikâyetini şehrinde ilk alan birim","منسق المنطقة":"Bölge sorumlusu","يتابع اتحادات منطقته":"Bölgesindeki birlikleri takip eder","مسؤول المناطق":"Bölgeler sorumlusu","يفرز ويقرر على مستوى تركيا":"Türkiye genelinde sınıflandırır ve karar verir","الاتحاد العام":"Genel birlik","القرار الأخير والدعم والمجلس الرقابي":"Son karar, destek ve denetim kurulu",
"يحلها":"Çözer","يرفعها":"Üste iletir","يرفعها مع تقرير":"Raporla iletir","يحيلها للمجلس الرقابي":"Denetim kuruluna sevk eder","مسار الشكوى":"Şikâyetin yolu"
};

Object.assign(EN,{"مناطق ومنسق لكل منطقة":"regions, one coordinator each","منسق لكل منطقة":"A coordinator for every region","أقرب شخص لاتحاد ولايتك، يحل ما يستطيع ويرفع الباقي.":"A union president nominated by the Regions Officer and approved by the central office for one year. Follows the unions in the region, solves what it can and escalates the rest.","شكوى ضد عضو بالاتحاد":"Complaint against a union member","بريد تلقائي لرئيس كل اتحاد ولاية ومنسق كل رابطة، فيه رابط نموذج التقرير. عشر دقائق ويكون جاهزًا.":"An automatic email to every province union president and association coordinator with the report form link. Ten minutes and it’s done.","رئيس اتحاد ولاية إزمير":"İzmir province union president","ملخص مقسم بالحالات، مع قائمة الاتحادات المتأخرة، وما يحتاج تدخل المجلس الرقابي يصله مباشرة.":"A summary split by status, with the list of late unions. Member violations are referred to the Oversight Council.","ملخص الشهر · للمكتب المركزي":"Monthly summary · central office","ملخص للمكتب المركزي":"Summary for the central office","عشر دقائق لكل اتحاد، وملخص مفروز للمكتب المركزي.":"Ten minutes per union, and a sorted summary for the central office.","مكتب اتحاد الولاية":"Province union office","أول من يستلم شكواك في ولايتك، أو منسق الرابطة إن لم يكتمل الاتحاد بعد":"The first to receive your complaint in your province, or the association coordinator if the union isn’t formed yet","المكتب المركزي":"Central office","القرار الأخير والدعم والمجلس الرقابي":"Final decision and support; member violations go to the Oversight Council","يحيلها للمجلس الرقابي":"Refers to the Oversight Council","المجلس الرقابي":"Oversight Council","اتحاد الولاية":"Province union","منسق المنطقة":"Region coordinator","تعليق منسق المنطقة:":"Region coordinator’s note:","منسق المنطقة يحل ما يستطيع، ثم يفرز مسؤول المناطق كل مشكلة في حالتها.":"The region coordinator solves what they can, then the Regions Officer sorts each issue into its status.","ولا مشكلة تُنسى: كل مشكلة تُفرز، وتُتابع، وتظهر نتيجتها للطلاب.":"No issue is forgotten: every issue is sorted, followed up, and its outcome shown to students. As set out in Article 9 of the bylaws.","باب الترشح لمناصب المكتب المركزي مفتوح. اقرأ اللائحة واملأ النموذج.":"Candidacy for central office posts is open. Under Article 49 you must be a full member with at least two academic years left.","اقرأ اللائحة":"Read the bylaws"});
Object.assign(TR,{"مناطق ومنسق لكل منطقة":"bölge, her birine bir koordinatör","منسق لكل منطقة":"Her bölgeye bir koordinatör","أقرب شخص لاتحاد ولايتك، يحل ما يستطيع ويرفع الباقي.":"Bölgeler sorumlusunun aday gösterdiği ve merkez ofisin bir yıllığına onayladığı bir birlik başkanı. Bölgesindeki birlikleri takip eder, çözebildiğini çözer, gerisini üste iletir.","شكوى ضد عضو بالاتحاد":"Birlik üyesi hakkında şikâyet","بريد تلقائي لرئيس كل اتحاد ولاية ومنسق كل رابطة، فيه رابط نموذج التقرير. عشر دقائق ويكون جاهزًا.":"Her il birliği başkanına ve her topluluk koordinatörüne rapor formu bağlantısıyla otomatik e-posta. On dakikada hazır.","رئيس اتحاد ولاية إزمير":"İzmir il birliği başkanı","ملخص مقسم بالحالات، مع قائمة الاتحادات المتأخرة، وما يحتاج تدخل المجلس الرقابي يصله مباشرة.":"Durumlara göre ayrılmış özet ve geciken birliklerin listesi. Üye ihlalleri Denetim Kuruluna sevk edilir.","ملخص الشهر · للمكتب المركزي":"Aylık özet · merkez ofis","ملخص للمكتب المركزي":"Merkez ofise özet","عشر دقائق لكل اتحاد، وملخص مفروز للمكتب المركزي.":"Birlik başına on dakika ve merkez ofis için sınıflandırılmış bir özet.","مكتب اتحاد الولاية":"İl birliği ofisi","أول من يستلم شكواك في ولايتك، أو منسق الرابطة إن لم يكتمل الاتحاد بعد":"Şikâyetini ilinde ilk alan birim; birlik henüz kurulmadıysa topluluk koordinatörü","المكتب المركزي":"Merkez ofis","القرار الأخير والدعم والمجلس الرقابي":"Son karar ve destek; üye ihlalleri Denetim Kuruluna gider","يحيلها للمجلس الرقابي":"Denetim Kuruluna sevk eder","المجلس الرقابي":"Denetim Kurulu","اتحاد الولاية":"İl birliği","منسق المنطقة":"Bölge koordinatörü","تعليق منسق المنطقة:":"Bölge koordinatörünün notu:","منسق المنطقة يحل ما يستطيع، ثم يفرز مسؤول المناطق كل مشكلة في حالتها.":"Bölge koordinatörü çözebildiğini çözer, ardından Bölgeler sorumlusu her sorunu durumuna göre sınıflandırır.","ولا مشكلة تُنسى: كل مشكلة تُفرز، وتُتابع، وتظهر نتيجتها للطلاب.":"Hiçbir sorun unutulmaz: her sorun sınıflandırılır, takip edilir ve sonucu öğrencilere gösterilir. Tüzüğün 9. maddesi gereği.","باب الترشح لمناصب المكتب المركزي مفتوح. اقرأ اللائحة واملأ النموذج.":"Merkez ofis görevleri için adaylık açık. 49. maddeye göre tam üye olmalı ve en az iki eğitim yılın kalmalı.","اقرأ اللائحة":"Tüzüğü oku"});
Object.assign(EN,{"ولا مشكلة تُنسى: كل مشكلة تُفرز، وتُتابع، وتظهر نتيجتها للطلاب.":"No issue is forgotten: every issue is sorted, followed up, and its outcome shown to students.","باب الترشح لمناصب المكتب المركزي مفتوح. اقرأ اللائحة واملأ النموذج.":"Candidacy for central office posts is open. Read the bylaws and fill in the form.","أقرب شخص لاتحاد ولايتك، يحل ما يستطيع ويرفع الباقي.":"The closest person to your province union: solves what they can and escalates the rest.","ملخص مقسم بالحالات، مع قائمة الاتحادات المتأخرة، وما يحتاج تدخل المجلس الرقابي يصله مباشرة.":"A summary split by status, with the list of late unions. Anything that needs the Oversight Council goes straight to it.","القرار الأخير والدعم والمجلس الرقابي":"Final decision, support and the Oversight Council"});
Object.assign(TR,{"ولا مشكلة تُنسى: كل مشكلة تُفرز، وتُتابع، وتظهر نتيجتها للطلاب.":"Hiçbir sorun unutulmaz: her sorun sınıflandırılır, takip edilir ve sonucu öğrencilere gösterilir.","باب الترشح لمناصب المكتب المركزي مفتوح. اقرأ اللائحة واملأ النموذج.":"Merkez ofis görevleri için adaylık açık. Tüzüğü oku ve formu doldur.","أقرب شخص لاتحاد ولايتك، يحل ما يستطيع ويرفع الباقي.":"İl birliğine en yakın kişi: çözebildiğini çözer, gerisini üste iletir.","ملخص مقسم بالحالات، مع قائمة الاتحادات المتأخرة، وما يحتاج تدخل المجلس الرقابي يصله مباشرة.":"Durumlara göre ayrılmış özet ve geciken birliklerin listesi. Denetim Kurulu gerektirenler doğrudan ona gider.","القرار الأخير والدعم والمجلس الرقابي":"Son karar, destek ve Denetim Kurulu"});
Object.assign(EN,{"خريطة اتحادات الولايات، وشكاوى تُتابع حتى تُحل، وتقرير شهري من كل منطقة. كل ما يخص الطالب المصري في تركيا في مكان واحد.":"A map of province unions, complaints tracked until they’re solved, and a monthly report from every region. Everything an Egyptian student in Türkiye needs, in one place.","صفحات اتحادات الولايات تُضاف بعد الانتخابات":"Province union pages are added after the elections","صفحة اتحاد الولاية تُضاف بعد الانتخابات.":"The province union page is added after the elections.","الولاية":"Province","شؤون الطالبات":"Female students’ affairs"});
Object.assign(TR,{"خريطة اتحادات الولايات، وشكاوى تُتابع حتى تُحل، وتقرير شهري من كل منطقة. كل ما يخص الطالب المصري في تركيا في مكان واحد.":"İl birliklerinin haritası, çözülene kadar takip edilen şikâyetler ve her bölgeden aylık rapor. Türkiye’deki Mısırlı öğrencinin ihtiyacı olan her şey tek yerde.","صفحات اتحادات الولايات تُضاف بعد الانتخابات":"İl birliği sayfaları seçimlerden sonra eklenir","صفحة اتحاد الولاية تُضاف بعد الانتخابات.":"İl birliği sayfası seçimlerden sonra eklenir.","الولاية":"İl","شؤون الطالبات":"Kız öğrenci işleri"});
Object.assign(EN,{"دخول المسؤولين": "Officials sign in", "لغات: العربية · English · Türkçe": "languages: Arabic · English · Turkish", "الحالات والأرقام في هذا القسم أمثلة توضيحية.": "The cases and numbers in this section are illustrative examples.", "بياناتك تُستخدم فقط لمتابعة شكواك. يراها المسؤول المختص وحده ولا تُنشر أبدًا، وفق قانون حماية البيانات الشخصية التركي (KVKK). يمكنك الإرسال بدون اسم.": "Your details are used only to follow up on your complaint. Only the responsible official sees them and they are never published, in line with Türkiye’s personal data law (KVKK). You can send anonymously.", "نسخة تجريبية": "Preview version", "أهلًا بك في اتحاد الطلاب المصريين": "Welcome to the Egyptian Students’ Union", "تصفح الاتحادات والأفرع والفعاليات، أو قدّم شكوى. بدون تسجيل.": "Browse unions, branches and events, or send a complaint. No sign-up needed.", "تصفح كضيف": "Browse as a guest", "لوحة المسؤولين": "Officials’ dashboard", "متصل": "Connected", "اختر ولايتك": "Choose your province", "ولاية أخرى": "Another province", "جارٍ الإرسال…": "Sending…", "وصلت شكواك. رقم المتابعة:": "Your complaint was received. Reference:", "نسخة تجريبية: تظهر الشكوى في لوحة المسؤولين على هذا الجهاز فقط.": "Preview: the complaint shows in the officials’ dashboard on this device only.", "تعذّر الإرسال. تأكد من الإنترنت وحاول مرة أخرى.": "Couldn’t send. Check your connection and try again.", "أرسلت شكاوى كثيرة. حاول بعد ساعة.": "Too many complaints sent. Try again in an hour.", "الشكوى طويلة جدًا (الحد 2000 حرف).": "The complaint is too long (2,000 characters max).", "دخول تجريبي ببيانات وهمية. في النسخة الحقيقية يدخل كل مسؤول بحساب جوجل الخاص به.": "Demo sign-in with sample data. In the live version every official signs in with their own Google account.", "سجّل الدخول بحساب جوجل المسجّل لدى الاتحاد.": "Sign in with the Google account registered with the union.", "هذا الحساب ليس من مسؤولي الاتحاد.": "This account is not a union official.", "مسؤول فرع": "Branch officer", "منسق منطقة": "Region coordinator", "إدارة المسؤولين": "Manage officials", "خروج": "Sign out", "جديدة": "New", "مرفوعة": "Escalated", "المرحلة": "Level", "بدون اسم": "Anonymous", "حل": "Solve", "رفع": "Escalate", "رفع مع تقرير": "Escalate with report", "إحالة للمجلس الرقابي": "Refer to Oversight Council", "اكتب التقرير": "Write the report", "إرسال التقرير": "Send report", "لا توجد شكاوى في نطاقك الآن.": "No complaints in your scope right now.", "جارٍ التحميل…": "Loading…", "تعذّر التحميل.": "Couldn’t load.", "حاول مرة أخرى": "Try again", "تعذّر الحفظ. حاول مرة أخرى.": "Couldn’t save. Try again.", "أُنشئت": "Created", "حُلّت": "Solved", "رُفعت": "Escalated", "رُفعت مع تقرير": "Escalated with report", "أُحيلت للمجلس الرقابي": "Referred to Oversight Council", "البريد الإلكتروني": "Email", "الدور": "Role", "المنطقة": "Region", "إضافة مسؤول": "Add official", "حذف": "Remove", "أنت": "You", "بريد غير صحيح.": "Invalid email.", "تمت الإضافة.": "Added.", "هذا البريد مضاف بالفعل.": "This email is already added.", "كل تركيا": "All of Türkiye", "يضيف مسؤول المناطق مسؤولي الفروع والمناطق فقط.": "The Regions Officer can add branch officers and region coordinators only."});
Object.assign(TR,{"دخول المسؤولين": "Yetkili girişi", "لغات: العربية · English · Türkçe": "dil: Arapça · İngilizce · Türkçe", "الحالات والأرقام في هذا القسم أمثلة توضيحية.": "Bu bölümdeki durumlar ve sayılar örnek amaçlıdır.", "بياناتك تُستخدم فقط لمتابعة شكواك. يراها المسؤول المختص وحده ولا تُنشر أبدًا، وفق قانون حماية البيانات الشخصية التركي (KVKK). يمكنك الإرسال بدون اسم.": "Bilgilerin yalnızca şikâyetini takip etmek için kullanılır. KVKK kapsamında yalnızca ilgili yetkili görür ve asla yayımlanmaz. İsimsiz de gönderebilirsin.", "نسخة تجريبية": "Ön izleme sürümü", "أهلًا بك في اتحاد الطلاب المصريين": "Mısırlı Öğrenciler Birliği’ne hoş geldin", "تصفح الاتحادات والأفرع والفعاليات، أو قدّم شكوى. بدون تسجيل.": "Birlikleri, şubeleri ve etkinlikleri gez ya da şikâyet gönder. Kayıt gerekmez.", "تصفح كضيف": "Misafir olarak gez", "لوحة المسؤولين": "Yetkili paneli", "متصل": "Bağlı", "اختر ولايتك": "İlini seç", "ولاية أخرى": "Başka bir il", "جارٍ الإرسال…": "Gönderiliyor…", "وصلت شكواك. رقم المتابعة:": "Şikâyetin alındı. Takip numarası:", "نسخة تجريبية: تظهر الشكوى في لوحة المسؤولين على هذا الجهاز فقط.": "Ön izleme: şikâyet yalnızca bu cihazdaki yetkili panelinde görünür.", "تعذّر الإرسال. تأكد من الإنترنت وحاول مرة أخرى.": "Gönderilemedi. Bağlantını kontrol edip tekrar dene.", "أرسلت شكاوى كثيرة. حاول بعد ساعة.": "Çok fazla şikâyet gönderdin. Bir saat sonra tekrar dene.", "الشكوى طويلة جدًا (الحد 2000 حرف).": "Şikâyet çok uzun (en fazla 2.000 karakter).", "دخول تجريبي ببيانات وهمية. في النسخة الحقيقية يدخل كل مسؤول بحساب جوجل الخاص به.": "Örnek verilerle deneme girişi. Gerçek sürümde her yetkili kendi Google hesabıyla girer.", "سجّل الدخول بحساب جوجل المسجّل لدى الاتحاد.": "Birliğe kayıtlı Google hesabınla giriş yap.", "هذا الحساب ليس من مسؤولي الاتحاد.": "Bu hesap bir birlik yetkilisine ait değil.", "مسؤول فرع": "Şube sorumlusu", "منسق منطقة": "Bölge koordinatörü", "إدارة المسؤولين": "Yetkilileri yönet", "خروج": "Çıkış", "جديدة": "Yeni", "مرفوعة": "Üste iletildi", "المرحلة": "Aşama", "بدون اسم": "İsimsiz", "حل": "Çöz", "رفع": "İlet", "رفع مع تقرير": "Raporla ilet", "إحالة للمجلس الرقابي": "Denetim Kuruluna sevk et", "اكتب التقرير": "Raporu yaz", "إرسال التقرير": "Raporu gönder", "لا توجد شكاوى في نطاقك الآن.": "Şu anda kapsamında şikâyet yok.", "جارٍ التحميل…": "Yükleniyor…", "تعذّر التحميل.": "Yüklenemedi.", "حاول مرة أخرى": "Tekrar dene", "تعذّر الحفظ. حاول مرة أخرى.": "Kaydedilemedi. Tekrar dene.", "أُنشئت": "Oluşturuldu", "حُلّت": "Çözüldü", "رُفعت": "İletildi", "رُفعت مع تقرير": "Raporla iletildi", "أُحيلت للمجلس الرقابي": "Denetim Kuruluna sevk edildi", "البريد الإلكتروني": "E-posta", "الدور": "Rol", "المنطقة": "Bölge", "إضافة مسؤول": "Yetkili ekle", "حذف": "Kaldır", "أنت": "Sen", "بريد غير صحيح.": "Geçersiz e-posta.", "تمت الإضافة.": "Eklendi.", "هذا البريد مضاف بالفعل.": "Bu e-posta zaten ekli.", "كل تركيا": "Tüm Türkiye", "يضيف مسؤول المناطق مسؤولي الفروع والمناطق فقط.": "Bölgeler sorumlusu yalnızca şube sorumlusu ve bölge koordinatörü ekleyebilir."});
Object.assign(EN,{"دليل اتحادات الولايات، وفعاليات الاتحاد، وكل ما يحتاجه الطالب المصري في تركيا. في مكان واحد.": "The province unions directory, union events, and everything an Egyptian student in Türkiye needs. In one place.", "ابحث عن اتحاد ولايتك": "Find your province union", "→ العودة للرئيسية": "← Back to home", "نظام التقارير الشهرية · العرض الكامل": "Monthly report system · full view", "أربع مراحل": "Four levels", "حتى تُحل.": "until it’s solved.", "دليل الطالب المصري": "Egyptian student guide", "كل ما تحتاجه": "Everything you need", "من أول يوم حتى بعد التخرج.": "from day one to after graduation.", "معلومات عملية من مصادر رسمية، ومراجعة دورية. كل بطاقة عليها تاريخ آخر تحديث.": "Practical information from official sources, reviewed regularly. Every card shows when it was last updated.", "الطالب الجديد": "New students", "طلاب البعثات": "Scholarship students", "الخريجين": "Graduates", "الإقامة الطلابية وتجديدها": "Student residence permit and renewal", "التأمين الصحي": "Health insurance", "السكن": "Housing", "معادلة الشهادات": "Diploma recognition", "أرقام الطوارئ والسفارة": "Emergency numbers and the embassy", "نظام البعثات الحكومية": "The government scholarship system", "المطلوب من طالب البعثة": "What scholarship students must do", "المواعيد المهمة": "Key dates", "التواصل مع المكتب الثقافي": "Contacting the cultural office", "الإقامة بعد التخرج": "Residence after graduation", "البعثة بعد التخرج": "The scholarship after graduation", "مواعيد لا تفوّتها": "Deadlines not to miss", "يُضاف المحتوى قريبًا من المصادر الرسمية.": "Content from official sources is coming soon.", "فريق الاتحاد": "Union team", "تعرّف على": "Meet", "من يمثّلك.": "the people who represent you.", "أسماء الفريق وطرق التواصل معهم تُعلن بعد الانتخابات.": "Team names and contact details are announced after the elections.", "منسق منطقة إسطنبول": "Istanbul region coordinator", "منسق منطقة الغرب": "West region coordinator", "منسق منطقة الوسط": "Central region coordinator", "منسق منطقة الشرق": "East region coordinator", "رئاسة الاتحاد والقرار الأخير": "Union leadership and the final decision", "يتابع منسقي المناطق الأربع": "Oversees the four region coordinators", "يُعلن بعد الانتخابات": "Announced after the elections", "كل شهر،": "Every month,", "تقرير من كل اتحاد.": "a report from every union.", "شاهد النظام كامل ←": "See the full system →", "صوتك": "Your voice", "مسموع.": "is heard.", "عندك مشكلة في السكن أو الجامعة أو الأوراق؟ اكتبها هنا، باسمك أو بدون اسم.": "A problem with housing, university or paperwork? Write it here, with your name or anonymously.", "تصل لمسؤول ولايتك": "It reaches your province officer", "أول من يستلم شكواك ويحاول حلها.": "The first to receive your complaint and try to solve it.", "تُتابع في التقرير الشهري": "Followed in the monthly report", "تبقى في كل ملخص شهري حتى تُحل.": "It stays in every monthly summary until it’s solved.", "النتيجة تُنشر للطلاب": "The outcome is shared with students", "بدون أي بيانات شخصية.": "Without any personal data.", "الإعلانات والنماذج": "Announcements and forms", "آخر ما أعلنه": "The latest from", "الاتحاد.": "the union.", "اقرأ اللائحة واملأ نموذج الترشح.": "Read the bylaws and fill in the candidacy form.", "ترشّح الآن ←": "Apply now →", "مرجع": "Reference", "لائحة الاتحاد": "Union bylaws", "القواعد المنظمة للاتحاد والانتخابات والعضوية.": "The rules governing the union, elections and membership.", "اقرأ اللائحة ←": "Read the bylaws →", "متابعة": "Follow", "صفحة الاتحاد على إنستجرام": "The union on Instagram", "الأخبار والفعاليات أولًا بأول.": "News and events as they happen.", "تابع الصفحة ←": "Follow the page →", "دليل الطالب": "Student guide", "الفريق": "Team", "الإعلانات": "Announcements"});
Object.assign(TR,{"دليل اتحادات الولايات، وفعاليات الاتحاد، وكل ما يحتاجه الطالب المصري في تركيا. في مكان واحد.": "İl birlikleri rehberi, birlik etkinlikleri ve Türkiye’deki Mısırlı öğrencinin ihtiyacı olan her şey. Tek yerde.", "ابحث عن اتحاد ولايتك": "İl birliğini bul", "→ العودة للرئيسية": "← Ana sayfaya dön", "نظام التقارير الشهرية · العرض الكامل": "Aylık rapor sistemi · tam görünüm", "أربع مراحل": "Dört aşama", "حتى تُحل.": "çözülene kadar.", "دليل الطالب المصري": "Mısırlı öğrenci rehberi", "كل ما تحتاجه": "İhtiyacın olan her şey", "من أول يوم حتى بعد التخرج.": "ilk günden mezuniyet sonrasına kadar.", "معلومات عملية من مصادر رسمية، ومراجعة دورية. كل بطاقة عليها تاريخ آخر تحديث.": "Resmî kaynaklardan, düzenli olarak gözden geçirilen pratik bilgiler. Her kartta son güncelleme tarihi yer alır.", "الطالب الجديد": "Yeni öğrenciler", "طلاب البعثات": "Burslu öğrenciler", "الخريجين": "Mezunlar", "الإقامة الطلابية وتجديدها": "Öğrenci ikameti ve yenileme", "التأمين الصحي": "Sağlık sigortası", "السكن": "Barınma", "معادلة الشهادات": "Diploma denkliği", "أرقام الطوارئ والسفارة": "Acil numaralar ve büyükelçilik", "نظام البعثات الحكومية": "Devlet burs sistemi", "المطلوب من طالب البعثة": "Burslu öğrencinin yükümlülükleri", "المواعيد المهمة": "Önemli tarihler", "التواصل مع المكتب الثقافي": "Kültür ofisiyle iletişim", "الإقامة بعد التخرج": "Mezuniyet sonrası ikamet", "البعثة بعد التخرج": "Mezuniyet sonrası burs", "مواعيد لا تفوّتها": "Kaçırılmaması gereken tarihler", "يُضاف المحتوى قريبًا من المصادر الرسمية.": "Resmî kaynaklardan içerik yakında eklenecek.", "فريق الاتحاد": "Birlik ekibi", "تعرّف على": "Seni temsil edenlerle", "من يمثّلك.": "tanış.", "أسماء الفريق وطرق التواصل معهم تُعلن بعد الانتخابات.": "Ekip üyelerinin adları ve iletişim bilgileri seçimlerden sonra duyurulur.", "منسق منطقة إسطنبول": "İstanbul bölge koordinatörü", "منسق منطقة الغرب": "Batı bölge koordinatörü", "منسق منطقة الوسط": "Merkez bölge koordinatörü", "منسق منطقة الشرق": "Doğu bölge koordinatörü", "رئاسة الاتحاد والقرار الأخير": "Birlik yönetimi ve son karar", "يتابع منسقي المناطق الأربع": "Dört bölge koordinatörünü takip eder", "يُعلن بعد الانتخابات": "Seçimlerden sonra duyurulacak", "كل شهر،": "Her ay,", "تقرير من كل اتحاد.": "her birlikten bir rapor.", "شاهد النظام كامل ←": "Sistemin tamamını gör →", "صوتك": "Sesin", "مسموع.": "duyuluyor.", "عندك مشكلة في السكن أو الجامعة أو الأوراق؟ اكتبها هنا، باسمك أو بدون اسم.": "Barınma, üniversite ya da evrakla ilgili bir sorunun mu var? Buraya yaz; adınla ya da isimsiz.", "تصل لمسؤول ولايتك": "İl sorumluna ulaşır", "أول من يستلم شكواك ويحاول حلها.": "Şikâyetini ilk alan ve çözmeye çalışan kişi.", "تُتابع في التقرير الشهري": "Aylık raporda takip edilir", "تبقى في كل ملخص شهري حتى تُحل.": "Çözülene kadar her aylık özette kalır.", "النتيجة تُنشر للطلاب": "Sonuç öğrencilerle paylaşılır", "بدون أي بيانات شخصية.": "Hiçbir kişisel veri olmadan.", "الإعلانات والنماذج": "Duyurular ve formlar", "آخر ما أعلنه": "Birliğin", "الاتحاد.": "son duyuruları.", "اقرأ اللائحة واملأ نموذج الترشح.": "Tüzüğü oku ve adaylık formunu doldur.", "ترشّح الآن ←": "Şimdi başvur →", "مرجع": "Kaynak", "لائحة الاتحاد": "Birlik tüzüğü", "القواعد المنظمة للاتحاد والانتخابات والعضوية.": "Birliği, seçimleri ve üyeliği düzenleyen kurallar.", "اقرأ اللائحة ←": "Tüzüğü oku →", "متابعة": "Takip et", "صفحة الاتحاد على إنستجرام": "Birliğin Instagram sayfası", "الأخبار والفعاليات أولًا بأول.": "Haberler ve etkinlikler anında.", "تابع الصفحة ←": "Sayfayı takip et →", "دليل الطالب": "Öğrenci rehberi", "الفريق": "Ekip", "الإعلانات": "Duyurular"});
Object.assign(EN,{"اتحاد قائم":"Active union","بدون اتحاد بعد":"No union yet","اضغط على أي مدينة لتعرف اتحادها":"Tap any city to see its union","المسؤولون":"Officials","الفعاليات":"Events","رئيس الاتحاد":"Union president","الأمين العام":"Secretary general","مسؤولة الطالبات":"Female students officer","المسؤول المالي":"Finance officer","يُضاف بعد الانتخابات":"Added after the elections","تُضاف فعاليات الاتحاد هنا.":"The union’s events will appear here.","صفحة الاتحاد على إنستجرام":"Union page on Instagram","صفحة الاتحاد العام على إنستجرام":"Main union page on Instagram","اضغط لعرض المسؤولين والفعاليات":"Click to see officials and events","مركز منطقة":"Region hub"});
Object.assign(TR,{"اتحاد قائم":"Aktif birlik","بدون اتحاد بعد":"Henüz birlik yok","اضغط على أي مدينة لتعرف اتحادها":"Birliğini görmek için bir şehre dokun","المسؤولون":"Yöneticiler","الفعاليات":"Etkinlikler","رئيس الاتحاد":"Birlik başkanı","الأمين العام":"Genel sekreter","مسؤولة الطالبات":"Kız öğrenci sorumlusu","المسؤول المالي":"Mali sorumlu","يُضاف بعد الانتخابات":"Seçimlerden sonra eklenecek","تُضاف فعاليات الاتحاد هنا.":"Birliğin etkinlikleri burada görünecek.","صفحة الاتحاد على إنستجرام":"Birliğin Instagram sayfası","صفحة الاتحاد العام على إنستجرام":"Genel birliğin Instagram sayfası","اضغط لعرض المسؤولين والفعاليات":"Yöneticileri ve etkinlikleri görmek için tıkla","مركز منطقة":"Bölge merkezi"});
Object.assign(EN,{"ولاية فيها اتحاد":"Province with a union"});
Object.assign(TR,{"ولاية فيها اتحاد":"Birliği olan il"});
Object.assign(EN,{"لا يوجد اتحاد في هذه الولاية حتى الآن. لو أنت طالب هنا، تواصل معنا لنبدأ تأسيس اتحاد.":"There’s no union in this province yet. If you study here, get in touch and we’ll start founding one.","تواصل معنا على إنستجرام":"Contact us on Instagram"});
Object.assign(TR,{"لا يوجد اتحاد في هذه الولاية حتى الآن. لو أنت طالب هنا، تواصل معنا لنبدأ تأسيس اتحاد.":"Bu ilde henüz birlik yok. Burada okuyorsan bize ulaş, birlik kurmaya başlayalım.","تواصل معنا على إنستجرام":"Instagram’dan bize ulaş"});
Object.assign(EN,{"استكشف الخريطة":"Explore the map","اسحب للتحريك وقرّب بإصبعين":"Drag to move, pinch to zoom","الجامعات":"Universities"});
Object.assign(TR,{"استكشف الخريطة":"Haritayı keşfet","اسحب للتحريك وقرّب بإصبعين":"Sürükle ve iki parmakla yakınlaştır","الجامعات":"Üniversiteler"});
if(window.I18N_EXTRA){Object.assign(EN,I18N_EXTRA.en);Object.assign(TR,I18N_EXTRA.tr)}
const I18N={en:EN,tr:TR};
let LANG='ar';try{LANG=localStorage.getItem('mobt-lang')||'ar'}catch(e){}
if(!I18N[LANG])LANG='ar';
const DICT=I18N[LANG]||{};
const T=s=>DICT[s]!==undefined?DICT[s]:s;
if(LANG!=='ar'){const H=D.documentElement;H.lang=LANG;H.dir='ltr';D.title=LANG==='tr'?'Mısırlı Öğrenciler Birliği – Türkiye':'Egyptian Students’ Union in Türkiye';
 const w=D.createTreeWalker(D.body,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){const t=n.nodeValue.trim();if(t&&DICT[t]!==undefined)n.nodeValue=n.nodeValue.replace(t,DICT[t])}
 $$('[placeholder],[aria-label]').forEach(e=>['placeholder','aria-label'].forEach(a=>{const v=e.getAttribute(a);if(v&&DICT[v]!==undefined)e.setAttribute(a,DICT[v])}));}
$$('#langs button').forEach(b=>{b.setAttribute('aria-pressed',b.dataset.l===LANG);b.addEventListener('click',()=>{if(b.dataset.l===LANG)return;try{localStorage.setItem('mobt-lang',b.dataset.l)}catch(e){}location.reload()})});
let LEN=null;
const R=matchMedia('(prefers-reduced-motion: reduce)').matches,G=!!(window.gsap&&window.ScrollTrigger);
if(!G)D.documentElement.classList.add('nogsap');

/* theme */
$('#mode').addEventListener('click',()=>{const m=D.documentElement.dataset.mode==='dark'?'light':'dark';D.documentElement.dataset.mode=m;try{localStorage.setItem('mobt-mode',m)}catch(e){}});

/* ===== map ===== */
const REG={ist:'إسطنبول',west:'الغرب',center:'الوسط',east:'الشرق'};
const C=[
 ['ist','إسطنبول','İstanbul',41.01,28.98,'TR34','جامعة إسطنبول',1],
 ['west','بورصة','Bursa',40.19,29.06,'TR16','جامعة بورصة أولوداغ'],
 ['west','إزمير','İzmir',38.42,27.14,'TR35','جامعة إيجه',1],
 ['west','سكاريا','Sakarya',40.78,30.40,'TR54','جامعة سكاريا'],
 ['west','كوجالي','Kocaeli',40.77,29.94,'TR41','جامعة كوجالي',0,1],
 ['west','إسكي شهير','Eskişehir',39.78,30.52,'TR26','جامعة إسكي شهير عثمان غازي'],
 ['west','دنيزلي','Denizli',37.78,29.09,'TR20','جامعة باموكالي'],
 ['west','أنطاليا','Antalya',36.90,30.70,'TR07','جامعة أكدنيز'],
 ['center','أنقرة','Ankara',39.93,32.86,'TR06','جامعة أنقرة',1],
 ['center','قونية','Konya',37.87,32.48,'TR42','جامعة سلجوق'],
 ['center','قيصري','Kayseri',38.72,35.49,'TR38','جامعة أرجيس'],
 ['center','كارابوك','Karabük',41.20,32.62,'TR78','جامعة كارابوك'],
 ['center','سيواس','Sivas',39.75,37.02,'TR58','جامعة سيواس جمهوريت'],
 ['east','سامسون','Samsun',41.29,36.33,'TR55','جامعة أون دوكوز مايس'],
 ['east','طرابزون','Trabzon',41.00,39.72,'TR61','جامعة البحر الأسود التقنية'],
 ['east','أرضروم','Erzurum',39.90,41.27,'TR25','جامعة أتاتورك',1],
 ['east','غازي عنتاب','Gaziantep',37.07,37.38,'TR27','جامعة غازي عنتاب'],
 ['east','ملاطية','Malatya',38.35,38.31,'TR44','جامعة إينونو'],
].map(([r,ar,tr,lat,lon,pid,uni,hub,nl])=>({r,ar,tr,lat,lon,pid,uni,hub:!!hub,nl:!!nl}));
/* بيانات كل ولاية: u = فيها اتحاد، ig = رابط إنستجرام، team = [المنصب، الاسم]، ev = أسماء الفعاليات.
   تُستبدل بالبيانات الحقيقية لما توصل. */
const INFO={};
const MAIN_IG='https://www.instagram.com/mobt.turkiye/';
C.forEach(c=>{const d=INFO[c.tr]||{};c.u=d.u!==false;c.ig=d.ig||'';c.team=d.team||[];c.ev=d.ev||[];c.unis=d.unis||[]});
// projection fitted to the map's own reference points
const mer=l=>Math.log(Math.tan(Math.PI/4+l*Math.PI/360));
const ax=(909.1-90.9)/(43.84980616989612-26.620445987274163),bx=90.9-ax*26.620445987274163;
const ay=(39.2-384.7)/(mer(41.78483151389593)-mer(36.13372868983344)),by=384.7-ay*mer(36.13372868983344);
C.forEach(c=>{c.x=ax*c.lon+bx;c.y=ay*mer(c.lat)+by});
const NS='http://www.w3.org/2000/svg',mk=(t,a)=>{const e=D.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);return e};
const hub=C.find(c=>c.ar==='إسطنبول');
const hubs={ist:hub,west:C.find(c=>c.ar==='إزمير'),center:C.find(c=>c.ar==='أنقرة'),east:C.find(c=>c.ar==='أرضروم')};
const arc=(a,b,k=.18)=>{const mx=(a.x+b.x)/2,my=(a.y+b.y)/2,dx=b.x-a.x,dy=b.y-a.y;return `M${a.x.toFixed(1)} ${a.y.toFixed(1)}Q${(mx-dy*k).toFixed(1)} ${(my+dx*k).toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`};
const linesG=$('#lines'),citiesG=$('#cities');
const links=[];
Object.entries(hubs).forEach(([r,h])=>{if(h!==hub)links.push([hub,h,'ist-'+r,.22]);C.filter(c=>c.r===r&&c!==h).forEach(c=>links.push([h,c,r,.16]))});
const groups={};
links.forEach(([a,b,r,k],i)=>{const key=r.startsWith('ist-')?r.slice(4):r;const g=groups[key]||(groups[key]=linesG.appendChild(mk('g',{'data-r':key})));
  const d=arc(a,b,k);g.appendChild(mk('path',{d,class:'base'}));const f=mk('path',{d,class:'flow'});f.style.animationDelay=(-(i*0.37)%3.2)+'s';g.appendChild(f)});
C.forEach((c,i)=>{const g=mk('g',{class:'city'+(c.hub?' hub':'')+(c.u?'':' nu'),tabindex:0,role:'button','aria-label':c.ar,'data-i':i,'data-r':c.r,transform:`translate(${c.x.toFixed(1)} ${c.y.toFixed(1)})`});
  const h=mk('circle',{r:c.hub?6:4.5,class:'halo'});h.style.animationDelay=(i*.23%2.6)+'s';
  g.append(h,mk('circle',{r:c.hub?5:3.6,class:'core'}));
  if(!c.nl){const t=mk('text',{x:0,y:-10,'text-anchor':'middle'});t.textContent=LANG!=='ar'?c.tr:c.ar;g.appendChild(t)}
  citiesG.appendChild(g);const p=D.getElementById(c.pid);if(p&&c.u){p.classList.add('hot');p.parentNode.appendChild(p)}c.el=g;c.prov=p});
// tooltip
const tip=$('#tip'),stage=$('#stage'),svg=$('#svgmap');let pinned=null;
const IGI='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor"/></svg>';
const nm=c=>LANG!=='ar'?c.tr:c.ar;
const cHead=c=>`<div class="tt"><b>${nm(c)}</b>${LANG==='ar'&&c.ar!==c.tr?`<span class="tr">${c.tr}</span>`:''}</div>${c.r?`<span class="rg">${T('منطقة')}: ${T(REG[c.r])}${c.hub?' · '+T('مركز المنطقة'):''}</span>`:''}`;
/* ولاية من غير اتحاد: التواصل مع منسق منطقتها. الرقم من config.js (regionOfficers)، ولو لسه مش موجود يودّي لقسم الفريق */
const PHI='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>';
const regLink=c=>{const o=(((window.SITE||{}).regionOfficers)||{})[c.r]||{},w=String(o.whatsapp||'').replace(/\D/g,'');
 const lbl=T('تواصل مع منسق المنطقة')+(c.r?' · '+T(REG[c.r]):'');
 return w?`<a class="ig" href="https://wa.me/${w}" target="_blank" rel="noopener">${PHI}${lbl}</a>`:`<a class="ig" href="#team" data-close-tip>${PHI}${lbl}</a>`};
const full=c=>{if(c.empty)return `<button class="x2" aria-label="${T('إغلاق')}">×</button>${cHead(c)}<span class="st" style="--glow:var(--muted)"><i style="background:var(--muted);box-shadow:none"></i>${T('بدون اتحاد بعد')}</span><p style="margin-top:10px">${T('لا يوجد اتحاد في هذه الولاية حتى الآن. لو أنت طالب هنا، تواصل مع منسق منطقتك لنبدأ تأسيس اتحاد.')}</p>${regLink(c)}`;
  const roles=['رئيس الاتحاد','الأمين العام','مسؤولة الطالبات','المسؤول المالي'];
  const team=c.team.length?c.team.map(([r,n])=>`<li>${T(r)}<span>${n}</span></li>`).join(''):roles.map(r=>`<li>${T(r)}<span>${T('يُضاف بعد الانتخابات')}</span></li>`).join('');
  const ev=c.ev.length?`<div class="evc">${c.ev.map(e=>`<span>${T(e)}</span>`).join('')}</div>`:`<p>${T('تُضاف فعاليات الاتحاد هنا.')}</p>`;
  return `<button class="x2" aria-label="${T('إغلاق')}">×</button>${cHead(c)}<span class="st"><i></i>${T(c.u?'اتحاد قائم':'بدون اتحاد بعد')}</span>
  <div class="blk"><h4>${T('الجامعات')}</h4><div class="evc">${(c.unis.length?c.unis:[c.uni]).map(u=>`<span>${T(u)}</span>`).join('')}</div></div>
  <div class="blk"><h4>${T('المسؤولون')}</h4><ul>${team}</ul></div>
  <div class="blk"><h4>${T('الفعاليات')}</h4>${ev}</div>
  <a class="ig" href="${c.ig||MAIN_IG}" target="_blank" rel="noopener">${IGI}${T(c.ig?'صفحة الاتحاد على إنستجرام':'صفحة الاتحاد العام على إنستجرام')}</a>`};
const VB0=[40,0,920,422];let vbNow=VB0.slice(),zoomed=null;
const fitK=()=>{const w=svg.getBoundingClientRect().width;if(w)svg.style.setProperty('--k',(vbNow[2]/w).toFixed(3))};
const setVB=v=>{vbNow=v;svg.setAttribute('viewBox',v.map(n=>n.toFixed(1)).join(' '));fitK()};
const zoomTo=c=>{const w=c?560:VB0[2],h=w*VB0[3]/VB0[2];let x=c?c.x-w*.42:VB0[0],y=c?c.y-h/2:VB0[1];
  x=Math.min(Math.max(x,VB0[0]),VB0[0]+VB0[2]-w);y=Math.min(Math.max(y,VB0[1]),VB0[1]+VB0[3]-h);const to=[x,y,w,h];zoomed=c;
  if(!window.gsap||R){setVB(to);return}const o={a:vbNow[0],b:vbNow[1],c:vbNow[2],d:vbNow[3]};
  gsap.to(o,{a:to[0],b:to[1],c:to[2],d:to[3],duration:1,ease:'power3.inOut',onUpdate:()=>setVB([o.a,o.b,o.c,o.d])})};
const mark=c=>{$$('.city').forEach(e=>e.classList.toggle('on',!!c&&e===c.el));$$('.clist button').forEach(b=>b.classList.toggle('on',!!c&&+b.dataset.i===C.indexOf(c)));$$('#prov path.sel').forEach(p=>p.classList.remove('sel'));if(c&&c.prov)c.prov.classList.add('sel')};
const show=(c,big)=>{if(pinned&&!big)return;
  if(big){tip.classList.add('full');tip.innerHTML=full(c);tip.style.left='';tip.style.top='';tip.classList.add('show');mark(c);zoomTo(c);
    tip.querySelector('.x2').addEventListener('click',e=>{e.stopPropagation();pinned=null;hide()});const ct=tip.querySelector('[data-close-tip]');ct&&ct.addEventListener('click',()=>{pinned=null;hide();const b=D.getElementById('board');b&&b.classList.contains('exp')&&$('#xclose')&&$('#xclose').click()});return}
  tip.classList.remove('full');const vb=svg.viewBox.baseVal,r=svg.getBoundingClientRect(),sr=stage.getBoundingClientRect();
  const px=(c.x-vb.x)/vb.width*r.width+r.left-sr.left,py=(c.y-vb.y)/vb.height*r.height+r.top-sr.top;
  tip.innerHTML=cHead(c)+`<p>${T('اضغط لعرض المسؤولين والفعاليات')}</p>`;
  const w=tip.offsetWidth;let x=px;x=Math.min(Math.max(x,w/2+8),sr.width-w/2-8);
  tip.style.left=(x-w)+'px';tip.style.top=py+'px';tip.classList.add('show');mark(c)};
tip.addEventListener('click',e=>e.stopPropagation());
const hide=()=>{if(pinned)return;tip.classList.remove('show');tip.classList.remove('full');mark(null);if(zoomed)zoomTo(null)};
$$('.city').forEach(el=>{const c=C[+el.dataset.i];el.addEventListener('mouseenter',()=>show(c));el.addEventListener('mouseleave',hide);el.addEventListener('focus',()=>{if(!pinned)show(c)});
  el.addEventListener('click',e=>{e.stopPropagation();pinned=pinned===c?null:c;pinned?show(c,1):hide()});el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();el.click()}})});
D.addEventListener('click',()=>{if(pinned){pinned=null;hide()}});
D.addEventListener('keydown',e=>{if(e.key==='Escape'&&pinned){pinned=null;hide()}});
/* the province shapes are clickable too, not only the dots */
{const byPid={};C.forEach(c=>{if(c.pid)byPid[c.pid]=c});const empt={};
 $$('#prov path').forEach(p=>{const c=byPid[p.id];
  p.addEventListener('click',e=>{e.stopPropagation();let k=c;
    if(!k){if(!empt[p.id]){const b=p.getBBox();{const cx=b.x+b.width/2,cy=b.y+b.height/2;let nr=null,bd=1e9;C.forEach(q=>{const d=(q.x-cx)**2+(q.y-cy)**2;if(d<bd){bd=d;nr=q}});empt[p.id]={empty:1,tr:p.dataset.n||'',ar:p.dataset.n||'',r:nr?nr.r:'',x:cx,y:cy,prov:p,el:null,u:false,team:[],ev:[]}}}k=empt[p.id]}
    pinned=pinned===k?null:k;pinned?show(k,1):hide()});
  if(c){p.addEventListener('mouseenter',()=>show(c));p.addEventListener('mouseleave',hide)}})}
/* phones: tap the map to explore it full screen, drag to move, pinch to zoom */
{const board=$('#board'),xp=$('#xplore'),xc=$('#xclose'),mq=matchMedia('(max-width:760px)');
 const hint=D.createElement('span');hint.className='hint';hint.textContent=T('اسحب للتحريك وقرّب بإصبعين');
 const open=()=>{if(!mq.matches||board.classList.contains('exp'))return;board.classList.add('exp');stage.appendChild(hint);D.documentElement.classList.add('lock');LEN&&LEN.stop();
   const r=stage.getBoundingClientRect(),h=VB0[3],w=Math.min(VB0[2],h*r.width/r.height);setVB([VB0[0]+(VB0[2]-w)/2-60,VB0[1],w,h]);setTimeout(()=>hint.remove(),3500)};
 const close=()=>{pinned=null;hide();board.classList.remove('exp');hint.remove();D.documentElement.classList.remove('lock');LEN&&LEN.start();setVB(VB0.slice())};
 stage.addEventListener('click',e=>{if(mq.matches&&!board.classList.contains('exp')){e.stopPropagation();e.preventDefault();open()}},true);
 xc.addEventListener('click',e=>{e.stopPropagation();close()});
 D.addEventListener('keydown',e=>{if(e.key==='Escape'&&board.classList.contains('exp')&&!pinned)close()});
 mq.addEventListener('change',()=>{if(!mq.matches&&board.classList.contains('exp'))close()});
 const P=new Map();let g=null,moved=false;
 const snap=()=>{const pts=[...P.values()];g={vb:vbNow.slice(),pts:pts.map(p=>({...p})),r:svg.getBoundingClientRect()}};
 const clampVB=v=>{const W=VB0[2],H=VB0[3],w=Math.min(Math.max(v[2],160),W),h=w*v[3]/v[2];return[Math.min(Math.max(v[0],VB0[0]-w*.3),VB0[0]+W-w*.7),Math.min(Math.max(v[1],VB0[1]-h*.3),VB0[1]+H-h*.7),w,h]};
 stage.addEventListener('pointerdown',e=>{if(!board.classList.contains('exp'))return;P.set(e.pointerId,{x:e.clientX,y:e.clientY});moved=false;snap()});
 addEventListener('pointermove',e=>{if(!P.has(e.pointerId)||!g)return;P.set(e.pointerId,{x:e.clientX,y:e.clientY});const pts=[...P.values()],k=g.vb[2]/g.r.width;
   if(pts.length===1&&g.pts.length===1){const dx=pts[0].x-g.pts[0].x,dy=pts[0].y-g.pts[0].y;if(Math.hypot(dx,dy)>6)moved=true;if(moved)setVB(clampVB([g.vb[0]-dx*k,g.vb[1]-dy*k,g.vb[2],g.vb[3]]))}
   else if(pts.length>=2&&g.pts.length>=2){moved=true;const d0=Math.hypot(g.pts[0].x-g.pts[1].x,g.pts[0].y-g.pts[1].y)||1,d1=Math.hypot(pts[0].x-pts[1].x,pts[0].y-pts[1].y)||1;
     const m0x=(g.pts[0].x+g.pts[1].x)/2-g.r.left,m0y=(g.pts[0].y+g.pts[1].y)/2-g.r.top,m1x=(pts[0].x+pts[1].x)/2-g.r.left,m1y=(pts[0].y+pts[1].y)/2-g.r.top;
     const w=Math.min(Math.max(g.vb[2]*d0/d1,160),VB0[2]),h=w*g.vb[3]/g.vb[2],ux=g.vb[0]+m0x*k,uy=g.vb[1]+m0y*k,k2=w/g.r.width;
     setVB(clampVB([ux-m1x*k2,uy-m1y*k2,w,h]))}},{passive:true});
 const up=e=>{if(!P.has(e.pointerId))return;P.delete(e.pointerId);if(P.size)snap();else g=null};
 addEventListener('pointerup',up);addEventListener('pointercancel',up);
 stage.addEventListener('click',e=>{if(moved){e.stopPropagation();e.preventDefault();moved=false}},true);
 addEventListener('resize',fitK)}

// list + regions + search
let reg='all';const regs=$('#regs'),clist=$('#clist'),q=$('#q');
regs.innerHTML=[['all','الكل'],...Object.entries(REG)].map(([k,v])=>`<button data-r="${k}" aria-pressed="${k==='all'}">${T(v)}</button>`).join('');
const paint=()=>{const s=q.value.trim().toLowerCase();
  const vis=c=>(reg==='all'||c.r===reg)&&(!s||c.ar.includes(s)||c.tr.toLowerCase().includes(s));
  clist.innerHTML=C.map((c,i)=>vis(c)?`<li><button data-i="${i}"><i style="background:${c.u?'var(--red)':'var(--muted)'};${c.u?'box-shadow:0 0 8px var(--red)':''}"></i>${LANG!=='ar'?c.tr:c.ar}<small>${T(REG[c.r])}</small></button></li>`:'').join('');
  C.forEach(c=>{const on=vis(c);c.el.classList.toggle('dim',!on);c.prov&&c.prov.classList.toggle('dim',!on)});
  $$('#lines g').forEach(g=>g.classList.toggle('dim',reg!=='all'&&g.dataset.r!==reg));
  $$('.clist button').forEach(b=>{const c=C[+b.dataset.i];b.addEventListener('mouseenter',()=>show(c));b.addEventListener('mouseleave',hide);b.addEventListener('click',e=>{e.stopPropagation();pinned=c;show(c,1)})})};
regs.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;reg=b.dataset.r;$$('#regs button').forEach(x=>x.setAttribute('aria-pressed',x===b));pinned=null;hide();paint()});
q.addEventListener('input',()=>{paint();const s=q.value.trim().toLowerCase();if(!s)return hide();const m=C.find(c=>c.ar.includes(s)||c.tr.toLowerCase().includes(s));if(m){pinned=m;show(m,1)}});
paint();

/* events list */
const EV=[['حفل التخرج','2025'],['الدوري المصري','2025'],['الأيام الثقافية',''],['عيد الأضحى','2025'],['رمضان','2025'],['فعالية أرض كنعان',''],['الملتقى الأول',''],['الملتقى الثاني',''],['الزيارات',''],['دوري كرة القدم','2023'],['إفطار رمضان','2023']];
$('#evs').innerHTML=EV.map(([n,y])=>`<a href="https://www.instagram.com/mobt.turkiye/" data-rise>${T(n)}${y?`<small>${y}</small>`:''}</a>`).join('');

/* bento spotlight */
$$('.bx').forEach(b=>b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.setProperty('--mx',e.clientX-r.left+'px');b.style.setProperty('--my',e.clientY-r.top+'px')}));

/* report flow: mark the card in view */
const fcs=$$('.fc');
const fo=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)fcs.forEach(x=>x.classList.toggle('on',x===e.target))}),{rootMargin:'-40% 0px -55% 0px'});
fcs.forEach(f=>fo.observe(f));fcs[0].classList.add('on');

/* split titles */
$$('[data-split]').forEach(el=>{el.setAttribute('aria-label',el.textContent.trim());const walk=n=>[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=D.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(t=>{if(!t)return;if(!t.trim()){f.append(t);return}const m=D.createElement('span');m.className='sm';m.setAttribute('aria-hidden','true');const w=D.createElement('span');w.className='sw';w.textContent=t;m.append(w);f.append(m)});c.replaceWith(f)}else walk(c)});walk(el)});

/* nav state, menu */
const nl=$$('.links a'),no=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)nl.forEach(l=>l.toggleAttribute('aria-current',l.hash==='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});$$('main section[id]').forEach(s=>no.observe(s));
const bg=$('.burger'),sh=$('#sheet');bg.addEventListener('click',()=>{const o=sh.classList.toggle('open');bg.setAttribute('aria-expanded',o)});$$('#sheet a').forEach(a=>a.addEventListener('click',()=>{sh.classList.remove('open');bg.setAttribute('aria-expanded',false)}));

/* announcement: moved into the #news section */
const armAnn=()=>{};

/* ===== complaints + officials (guest / admin) ===== */
// Fill these two after deploying Code.gs as a web app. Empty = preview mode (sample data on this device only).
const CONFIG={API_URL:((window.SITE||{}).data||{}).complaintsEndpoint||'',GOOGLE_CLIENT_ID:((window.SITE||{}).data||{}).googleClientId||''};
const LIVE=!!CONFIG.API_URL;
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const store={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const api=async body=>{const r=await fetch(CONFIG.API_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(body)});if(!r.ok)throw new Error('http');const j=await r.json();if(!j.ok)throw new Error(j.error||'err');return j};
const today=()=>new Date().toISOString().slice(0,10);
const cityName=id=>{const c=C.find(c=>c.tr===id);return c?(LANG!=='ar'?c.tr:c.ar):T('ولاية أخرى')};
const regionOf=id=>{const c=C.find(c=>c.tr===id);return c?c.r:''};
const TYPES=['سكن','جامعة ودراسة','إقامة وأوراق','اتحاد الولاية','شؤون الطالبات','أخرى'];
const LV=['branch','region','regions','central'];
const LVN={branch:'مكتب اتحاد الولاية',region:'منسق المنطقة',regions:'مسؤول المناطق',central:'المكتب المركزي'};
const ROLES={branch:'مسؤول فرع',region:'منسق منطقة',regions:'مسؤول المناطق',central:'المكتب المركزي'};
const STATUS={open:['جديدة','c-r'],escalated:['مرفوعة','c-y'],resolved:['تم الحل','c-g'],oversight:['المجلس الرقابي','c-n']};
const ACT={created:'أُنشئت',resolve:'حُلّت',escalate:'رُفعت',escalate_report:'رُفعت مع تقرير',oversight:'أُحيلت للمجلس الرقابي'};
const canSee=(a,r)=>a.role==='branch'?r.level==='branch'&&r.city===a.city:a.role==='region'?LV.indexOf(r.level)>=1&&r.region===a.region:a.role==='regions'?LV.indexOf(r.level)>=2:a.role==='central'&&r.level==='central';
const canManage=(a,role)=>a.role==='central'||(a.role==='regions'&&(role==='branch'||role==='region'));
const scopeOf=a=>a.role==='branch'?cityName(a.city):a.role==='region'?T('منطقة')+' '+T(REG[a.region]||''):T('كل تركيا');

/* sample data for preview mode */
const SEED=[
 {id:'demo-a1',createdAt:'2026-11-18',city:'İstanbul',region:'ist',category:'سكن',message:'المالك يطلب زيادة في الإيجار في منتصف العقد، وعددنا 4 طلاب في نفس السكن.',name:'',contact:'',status:'open',level:'branch',history:[{at:'2026-11-18',by:'guest',action:'created'}]},
 {id:'demo-b2',createdAt:'2026-11-16',city:'Bursa',region:'west',category:'إقامة وأوراق',message:'موعد الإقامة اتأجل مرتين لثلاثة طلاب جدد.',name:'أحمد',contact:'واتساب',status:'escalated',level:'region',history:[{at:'2026-11-16',by:'guest',action:'created'},{at:'2026-11-17',by:'bursa.branch@demo',action:'escalate'}]},
 {id:'demo-c3',createdAt:'2026-11-12',city:'Ankara',region:'center',category:'جامعة ودراسة',message:'الجامعة لا تقبل شهادة اللغة لعدد من الطلاب المصريين.',name:'',contact:'',status:'escalated',level:'regions',history:[{at:'2026-11-12',by:'guest',action:'created'},{at:'2026-11-13',by:'ankara.branch@demo',action:'escalate'},{at:'2026-11-15',by:'center.region@demo',action:'escalate_report',report:'تواصلنا مع مكتب الطلاب الأجانب ولم يصل رد حتى الآن.'}]},
 {id:'demo-d4',createdAt:'2026-11-05',city:'Konya',region:'center',category:'أخرى',message:'طلب دعم مالي لفعالية إفطار رمضان في قونية.',name:'سارة',contact:'بريد',status:'escalated',level:'central',history:[{at:'2026-11-05',by:'guest',action:'created'},{at:'2026-11-06',by:'konya.branch@demo',action:'escalate'},{at:'2026-11-08',by:'center.region@demo',action:'escalate'},{at:'2026-11-10',by:'regions@demo',action:'escalate_report',report:'الطلب مستوفٍ ويحتاج قرار ميزانية من المكتب المركزي.'}]},
 {id:'demo-e5',createdAt:'2026-11-02',city:'İzmir',region:'west',category:'سكن',message:'مشكلة في سكن الطالبات تم حلها مع إدارة السكن.',name:'',contact:'',status:'resolved',level:'branch',history:[{at:'2026-11-02',by:'guest',action:'created'},{at:'2026-11-04',by:'izmir.branch@demo',action:'resolve'}]}
];
const SEED_ADMINS=[
 {email:'istanbul.branch@demo',role:'branch',city:'İstanbul',region:'ist'},
 {email:'bursa.branch@demo',role:'branch',city:'Bursa',region:'west'},
 {email:'west.region@demo',role:'region',city:'',region:'west'},
 {email:'center.region@demo',role:'region',city:'',region:'center'},
 {email:'regions@demo',role:'regions',city:'',region:''},
 {email:'central@demo',role:'central',city:'',region:''}
];
const demoC=()=>store.get('mobt-demo-c',null)||SEED;
const demoA=()=>store.get('mobt-demo-a',null)||SEED_ADMINS;

/* complaint form */
const form=$('#cform'),anon=$('#anon'),who=$('#who'),fs=$('#fs'),citySel=$('#city'),sendBtn=form.querySelector('button[type=submit]');
citySel.innerHTML=`<option value="">${esc(T('اختر ولايتك'))}</option>`+Object.entries(REG).map(([r,n])=>`<optgroup label="${esc(T('منطقة')+' '+T(n))}">`+C.filter(c=>c.r===r).map(c=>`<option value="${c.tr}">${esc(LANG!=='ar'?c.tr:c.ar)}</option>`).join('')+'</optgroup>').join('')+`<option value="other">${esc(T('ولاية أخرى'))}</option>`;
$$('#type option').forEach((o,i)=>{if(i)o.value=TYPES[i-1]});
anon.addEventListener('change',()=>{who.classList.toggle('hide',anon.checked);if(anon.checked){$('#name').value='';$('#contact').value=''}});
form.addEventListener('submit',async e=>{e.preventDefault();
 const req=$$('#cform [required]'),bad=req.filter(f=>!f.value.trim());req.forEach(f=>f.setAttribute('aria-invalid',bad.includes(f)));
 if(bad.length){fs.textContent=T('أكمل: ')+bad.map(f=>form.querySelector(`label[for=${f.id}]`).textContent).join(LANG!=='ar'?', ':'، ');bad[0].focus();return}
 const msg=$('#details').value.trim();if(msg.length>2000){fs.textContent=T('الشكوى طويلة جدًا (الحد 2000 حرف).');$('#details').focus();return}
 const body={action:'submit',city:citySel.value,category:$('#type').value,message:msg,anon:anon.checked,name:anon.checked?'':$('#name').value.trim(),contact:anon.checked?'':$('#contact').value.trim(),website:$('#hp').value};
 sendBtn.disabled=true;fs.textContent=T('جارٍ الإرسال…');
 try{
  let id;
  if(LIVE){id=(await api(body)).id}
  else{id='demo-'+Math.random().toString(36).slice(2,8);const list=demoC();list.unshift({id,createdAt:today(),city:body.city,region:regionOf(body.city),category:body.category,message:body.message,name:body.name,contact:body.contact,status:'open',level:'branch',history:[{at:today(),by:'guest',action:'created'}]});store.set('mobt-demo-c',list)}
  form.reset();who.classList.remove('hide');req.forEach(f=>f.removeAttribute('aria-invalid'));
  fs.textContent=T('وصلت شكواك. رقم المتابعة:')+' '+String(id).slice(-6).toUpperCase()+(LIVE?'':' · '+T('نسخة تجريبية: تظهر الشكوى في لوحة المسؤولين على هذا الجهاز فقط.'));
 }catch(err){fs.textContent=err.message==='too_many'?T('أرسلت شكاوى كثيرة. حاول بعد ساعة.'):T('تعذّر الإرسال. تأكد من الإنترنت وحاول مرة أخرى.')}
 finally{sendBtn.disabled=false}
});

/* entry gate + officials dashboard */
const gate=$('#gate'),adm=$('#adm'),admBody=$('#adm-body');
let me=null,token=null,tab='c',lastFocus=null;
const lock=on=>{D.documentElement.classList.toggle('lock',on);if(LEN)on?LEN.stop():LEN.start()};
const anyOpen=()=>!gate.hidden||!adm.hidden;
$('#adm-mode').textContent=LIVE?T('متصل'):T('نسخة تجريبية');$('#adm-mode').className='chip '+(LIVE?'c-g':'c-y');
const openAdm=()=>{lastFocus=D.activeElement;gate.hidden=true;adm.hidden=false;lock(true);render();setTimeout(()=>{const f=adm.querySelector('button,input,select');f&&f.focus()},50)};
const closeAdm=()=>{adm.hidden=true;lock(false);if(location.hash==='#admin')history.replaceState(null,'',location.pathname+location.search);lastFocus&&lastFocus.focus&&lastFocus.focus();armAnn()};
const toGuest=()=>{store.set('mobt-gate','guest');gate.hidden=true;lock(false);armAnn()};
$$('[data-guest]').forEach(b=>b.addEventListener('click',toGuest));
$$('[data-admin]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();openAdm()}));
$('#adm-x').addEventListener('click',closeAdm);
D.addEventListener('keydown',e=>{if(e.key==='Escape'&&!adm.hidden)closeAdm()});
if(location.hash==='#admin')openAdm();
else if(!store.get('mobt-gate',null)){gate.hidden=false;lock(true);setTimeout(()=>{const b=gate.querySelector('[data-guest]');b&&b.focus()},60)}

const loginView=()=>{
 if(LIVE&&CONFIG.GOOGLE_CLIENT_ID){
  admBody.innerHTML=`<div class="lg"><p>${esc(T('سجّل الدخول بحساب جوجل المسجّل لدى الاتحاد.'))}</p><div id="gbtn"></div><p class="fs" id="lerr" role="status"></p></div>`;
  const init=()=>{google.accounts.id.initialize({client_id:CONFIG.GOOGLE_CLIENT_ID,callback:r=>{token=r.credential;loadLive()}});google.accounts.id.renderButton($('#gbtn'),{theme:'outline',size:'large',shape:'pill',locale:LANG})};
  if(window.google&&google.accounts)init();else{const s=D.createElement('script');s.src='https://accounts.google.com/gsi/client';s.onload=init;s.onerror=()=>{$('#lerr').textContent=T('تعذّر التحميل.')};D.head.appendChild(s)}
  return}
 admBody.innerHTML=`<div class="lg"><p>${esc(T('دخول تجريبي ببيانات وهمية. في النسخة الحقيقية يدخل كل مسؤول بحساب جوجل الخاص به.'))}</p><div class="acc">`+
  demoA().filter((a,i,arr)=>arr.findIndex(x=>x.role===a.role)===i).map(a=>`<button class="btn btn--line" data-as="${esc(a.email)}"><b>${esc(T(ROLES[a.role]))}</b><small>${esc(scopeOf(a))}</small></button>`).join('')+`</div></div>`;
 admBody.querySelectorAll('[data-as]').forEach(b=>b.addEventListener('click',()=>{me=demoA().find(a=>a.email===b.dataset.as);tab='c';render()}))};

const head=()=>`<div class="who"><div><b>${esc(T(ROLES[me.role]))}</b><small>${esc(scopeOf(me))} · <span dir="ltr">${esc(me.email)}</span></small></div><button class="btn btn--line" id="out">${esc(T('خروج'))}</button></div>`+
 (canManage(me,'branch')?`<div class="tabs" role="tablist"><button role="tab" data-t="c" aria-selected="${tab==='c'}">${esc(T('الشكاوى'))}</button><button role="tab" data-t="a" aria-selected="${tab==='a'}">${esc(T('إدارة المسؤولين'))}</button></div>`:'');

const card=r=>{const [sn,sc]=STATUS[r.status]||STATUS.open;const done=r.status==='resolved'||r.status==='oversight';
 const acts=done?'':me.role==='central'?`<button class="btn btn--red" data-op="resolve">${esc(T('حل'))}</button><button class="btn btn--line" data-op="oversight">${esc(T('إحالة للمجلس الرقابي'))}</button>`:`<button class="btn btn--red" data-op="resolve">${esc(T('حل'))}</button><button class="btn btn--line" data-op="escalate">${esc(T('رفع'))}</button><button class="btn btn--line" data-op="report">${esc(T('رفع مع تقرير'))}</button>`;
 return `<article class="cp" data-id="${esc(r.id)}"><div class="cp-h"><b>${esc(T(r.category))} · ${esc(cityName(r.city))}</b><span class="chip ${sc}">${esc(T(sn))}</span></div><p class="cp-m">${esc(r.message)}</p>
 <div class="cp-i"><span>${esc(T('المرحلة'))}: ${esc(T(LVN[r.level]))}</span><span dir="ltr">${esc(String(r.createdAt).slice(0,10))}</span><span>${r.name||r.contact?esc([r.name,r.contact].filter(Boolean).join(' · ')):esc(T('بدون اسم'))}</span></div>
 <ol class="hist">${(r.history||[]).map(h=>`<li><span dir="ltr">${esc(String(h.at).slice(0,10))}</span> ${esc(T(ACT[h.action]||h.action))}${h.by==='guest'?'':' · <span dir="ltr">'+esc(h.by)+'</span>'}${h.report?`<q>${esc(h.report)}</q>`:''}</li>`).join('')}</ol>
 ${acts?`<div class="cp-a">${acts}</div><div class="cp-r hide"><label class="sr" for="rp-${esc(r.id)}">${esc(T('اكتب التقرير'))}</label><textarea id="rp-${esc(r.id)}" maxlength="2000" placeholder="${esc(T('اكتب التقرير'))}"></textarea><button class="btn btn--red" data-op="escalate_report">${esc(T('إرسال التقرير'))}</button></div><p class="fs" role="status"></p>`:''}</article>`};

let items=[],admins=[],state='idle';
const listView=()=>{
 if(state==='loading')return `<p class="empty">${esc(T('جارٍ التحميل…'))}</p>`;
 if(state==='error')return `<p class="empty">${esc(T('تعذّر التحميل.'))} <button class="btn btn--line" id="retry">${esc(T('حاول مرة أخرى'))}</button></p>`;
 const mine=items.filter(r=>canSee(me,r));
 return mine.length?`<div class="cps">${mine.map(card).join('')}</div>`:`<p class="empty">${esc(T('لا توجد شكاوى في نطاقك الآن.'))}</p>`};

const adminsView=()=>{const roles=Object.keys(ROLES).filter(r=>canManage(me,r));
 return `<form class="addf" id="addf" novalidate><div class="r3"><div><label for="ae">${esc(T('البريد الإلكتروني'))}</label><input id="ae" type="email" dir="ltr" autocomplete="off" required></div>
 <div><label for="ar">${esc(T('الدور'))}</label><select id="ar">${roles.map(r=>`<option value="${r}">${esc(T(ROLES[r]))}</option>`).join('')}</select></div>
 <div id="acw"><label for="ac">${esc(T('الولاية'))}</label><select id="ac">${C.map(c=>`<option value="${c.tr}">${esc(LANG!=='ar'?c.tr:c.ar)}</option>`).join('')}</select></div>
 <div id="arw" class="hide"><label for="ag">${esc(T('المنطقة'))}</label><select id="ag">${Object.entries(REG).map(([k,v])=>`<option value="${k}">${esc(T(v))}</option>`).join('')}</select></div></div>
 <div class="ff"><button class="btn btn--red" type="submit">${esc(T('إضافة مسؤول'))}</button><p class="fs" id="afs" role="status">${me.role==='regions'?esc(T('يضيف مسؤول المناطق مسؤولي الفروع والمناطق فقط.')):''}</p></div></form>
 <ul class="alist">${admins.map(a=>`<li><div><b dir="ltr">${esc(a.email)}</b><small>${esc(T(ROLES[a.role]||a.role))} · ${esc(scopeOf(a))}</small></div>${a.email===me.email?`<span class="chip c-n">${esc(T('أنت'))}</span>`:canManage(me,a.role)?`<button class="btn btn--line" data-rm="${esc(a.email)}">${esc(T('حذف'))}</button>`:''}</li>`).join('')}</ul>`};

const render=()=>{
 if(!me)return loginView();
 if(state==='loading'&&!me.role){admBody.innerHTML=`<p class="empty">${esc(T('جارٍ التحميل…'))}</p>`;return}
 if(!LIVE){items=demoC();if(tab==='a')admins=demoA()}
 admBody.innerHTML=head()+(tab==='a'&&canManage(me,'branch')?adminsView():listView());
 $('#out').addEventListener('click',()=>{me=null;token=null;items=[];if(LIVE&&window.google&&google.accounts)google.accounts.id.disableAutoSelect();render()});
 admBody.querySelectorAll('[data-t]').forEach(b=>b.addEventListener('click',()=>{tab=b.dataset.t;if(tab==='a')loadAdmins();else render()}));
 const rt=$('#retry');rt&&rt.addEventListener('click',()=>LIVE?loadLive():render());
 admBody.querySelectorAll('.cp').forEach(el=>el.addEventListener('click',e=>{const b=e.target.closest('[data-op]');if(!b)return;
  if(b.dataset.op==='report'){el.querySelector('.cp-r').classList.toggle('hide');el.querySelector('textarea').focus();return}
  const rep=b.dataset.op==='escalate_report'?el.querySelector('textarea').value.trim():'';
  if(b.dataset.op==='escalate_report'&&!rep){el.querySelector('.fs').textContent=T('اكتب التقرير');return}
  act(el.dataset.id,b.dataset.op,rep,el)}));
 const af=$('#addf');if(af){const ar=$('#ar'),sync=()=>{$('#acw').classList.toggle('hide',ar.value!=='branch');$('#arw').classList.toggle('hide',ar.value!=='region')};ar.addEventListener('change',sync);sync();
  af.addEventListener('submit',e=>{e.preventDefault();addAdmin()});
  admBody.querySelectorAll('[data-rm]').forEach(b=>b.addEventListener('click',()=>rmAdmin(b.dataset.rm)))}
};

const loadLive=async()=>{state='loading';if(!me)me={role:'',email:''};render();
 try{const j=await api({action:'list',idToken:token});me=j.me;items=j.complaints;state='idle'}
 catch(err){if(err.message==='not_admin'||err.message==='bad_token'){me=null;state='idle';render();const l=$('#lerr');l&&(l.textContent=T('هذا الحساب ليس من مسؤولي الاتحاد.'));return}if(!me.role)me=null;state='error';if(!me){loginView();const l=$('#lerr');l&&(l.textContent=T('تعذّر التحميل.'));return}}
 render()};
const act=async(id,op,report,el)=>{const st=el.querySelector('.fs');el.querySelectorAll('button').forEach(b=>b.disabled=true);
 try{
  if(LIVE){await api({action:'update',idToken:token,id,op,report});await loadLive();return}
  const list=demoC(),r=list.find(x=>x.id===id);if(!r||!canSee(me,r))throw new Error('not_found');
  if(op==='resolve')r.status='resolved';else if(op==='oversight')r.status='oversight';else{const n=LV[LV.indexOf(r.level)+1];if(!n)throw new Error('top');r.level=n;r.status='escalated'}
  r.history=(r.history||[]).concat([{at:today(),by:me.email,action:op,report:report||undefined}]);store.set('mobt-demo-c',list);items=list;render();
 }catch(err){st&&(st.textContent=T('تعذّر الحفظ. حاول مرة أخرى.'));el.querySelectorAll('button').forEach(b=>b.disabled=false)}};
const loadAdmins=async()=>{if(!LIVE){admins=demoA();render();return}
 state='loading';render();try{admins=(await api({action:'admins',idToken:token})).admins;state='idle'}catch(e){state='error'}render()};
const addAdmin=async()=>{const fsA=$('#afs'),email=$('#ae').value.trim().toLowerCase(),role=$('#ar').value;
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){fsA.textContent=T('بريد غير صحيح.');$('#ae').focus();return}
 if(!canManage(me,role))return;
 const a={email,role,city:role==='branch'?$('#ac').value:'',region:role==='branch'?regionOf($('#ac').value):role==='region'?$('#ag').value:''};
 try{if(LIVE){await api({action:'addAdmin',idToken:token,admin:a});await loadAdmins()}
  else{const l=demoA();if(l.some(x=>x.email===email)){fsA.textContent=T('هذا البريد مضاف بالفعل.');return}l.push(a);store.set('mobt-demo-a',l);admins=l;render()}
  const f2=$('#afs');f2&&(f2.textContent=T('تمت الإضافة.'))}
 catch(err){fsA.textContent=err.message==='exists'?T('هذا البريد مضاف بالفعل.'):T('تعذّر الحفظ. حاول مرة أخرى.')}};
const rmAdmin=async email=>{try{if(LIVE){await api({action:'removeAdmin',idToken:token,email});await loadAdmins()}else{const l=demoA().filter(a=>a.email!==email);store.set('mobt-demo-a',l);admins=l;render()}}catch(e){const f=$('#afs');f&&(f.textContent=T('تعذّر الحفظ. حاول مرة أخرى.'))}};

if(gate.hidden&&adm.hidden)armAnn();
/* ===== guide tabs ===== */
const gtabs=$$('.gtabs [role=tab]');
gtabs.forEach(b=>b.addEventListener('click',()=>{gtabs.forEach(x=>{const on=x===b;x.setAttribute('aria-selected',on);$('#gp-'+x.dataset.g).hidden=!on})}));
$('.gtabs')&&$('.gtabs').addEventListener('keydown',e=>{if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;const i=gtabs.findIndex(x=>x.getAttribute('aria-selected')==='true');const d=(e.key==='ArrowLeft')===(D.documentElement.dir==='rtl')?1:-1;const n=gtabs[(i+d+gtabs.length)%gtabs.length];n.click();n.focus()});

/* ===== reports teaser: one stage that cycles through the five stops ===== */
const rstage=$('#rstage'),rsteps=$$('.rsteps li'),views=$$('#sys-flow .fc-v').map(v=>{const c=v.cloneNode(true);c.removeAttribute('aria-hidden');return c});
let rs=0,rsTimer=null;
const showStep=i=>{rs=i;rsteps.forEach((li,k)=>li.classList.toggle('on',k===i));if(!rstage||!views[i])return;rstage.classList.remove('in');rstage.replaceChildren(views[i]);requestAnimationFrame(()=>rstage.classList.add('in'))};
rsteps.forEach((li,i)=>{li.tabIndex=0;li.setAttribute('role','button');li.addEventListener('click',()=>{showStep(i);restart()});li.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();showStep(i);restart()}})});
const restart=()=>{clearInterval(rsTimer)};
showStep(0);restart();

/* ===== full reports system as its own view: #reports-system ===== */
const SYS=$('#reports-system');
const setView=sys=>{
  SYS.hidden=!sys;D.body.classList.toggle('sys',sys);
  if(sys){fcs.forEach(f=>fo.observe(f));scrollTo(0,0);LEN&&LEN.scrollTo(0,{immediate:true})}
  if(window.ScrollTrigger)requestAnimationFrame(()=>ScrollTrigger.refresh());
};
const route=()=>{
  const h=location.hash;
  if(h==='#reports-system'){if(SYS.hidden)setView(true);return}
  if(!SYS.hidden)setView(false);
  if(h&&h!=='#admin'){const el=D.getElementById(h.slice(1));if(el)setTimeout(()=>LEN?LEN.scrollTo(el,{offset:-68,immediate:true}):el.scrollIntoView(),30)}
};
addEventListener('hashchange',route);
if(location.hash==='#reports-system')setView(true);

/* "find your province union": scroll to the map and focus the search */
$$('[data-find]').forEach(a=>a.addEventListener('click',()=>setTimeout(()=>q.focus({preventScroll:true}),900)));

const fmt=n=>n.toLocaleString('en-US');
if(!G||R){return}

/* ===== motion ===== */
gsap.registerPlugin(ScrollTrigger);
if(window.Lenis){const L=LEN=new Lenis({lerp:.09,smoothWheel:true});L.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>L.raf(t*1000));gsap.ticker.lagSmoothing(0);
 $$('a[href^="#"]:not([data-route]):not([data-admin])').forEach(a=>a.addEventListener('click',e=>{if(!SYS.hidden)setView(false);const t=a.hash==='#top'?0:$(a.hash);if(t!==null){e.preventDefault();L.scrollTo(t,{offset:-68,duration:1.4})}}));}

// intro
const tl=gsap.timeline({defaults:{ease:'power4.out'}});
gsap.set('.hero .sw',{yPercent:120,filter:'blur(8px)'});gsap.set('.hero [data-rise]',{y:30,opacity:0});gsap.set('#pflag',{opacity:0,x:-60});
gsap.set('header',{y:-24,opacity:0});
gsap.set('#prov path',{opacity:0});gsap.set('.city',{opacity:0});gsap.set('.city .core',{scale:0,transformOrigin:'50% 50%'});
const baseL=$$('#lines path.base');baseL.forEach(p=>{const L=p.getTotalLength?p.getTotalLength():300;p.style.strokeDasharray=L;p.style.strokeDashoffset=L});
gsap.set('#lines path:not(.base)',{opacity:0});
tl.to('header',{y:0,opacity:1,duration:.9,ease:'power3.out'},0)
 .to('.hero .sw',{yPercent:0,filter:'blur(0px)',duration:1.2,stagger:.07},.15)
 .to('.hero [data-rise]',{y:0,opacity:1,duration:1.1,stagger:.1},.45)
 .to('#pflag',{opacity:()=>D.documentElement.dataset.mode==='light'?.12:.16,x:0,duration:2.4,ease:'power2.out'},.2)
 .to('#prov path',{opacity:1,duration:.9,stagger:{each:.008,from:'random'}},.8)
 .to('.city',{opacity:1,duration:.5,stagger:.04},1.3)
 .to('.city .core',{scale:1,duration:.7,stagger:.04,ease:'back.out(2.4)'},1.3)
 .to(baseL,{strokeDashoffset:0,duration:1.1,stagger:.025,ease:'power2.inOut'},1.5)
 .to('#lines path:not(.base)',{opacity:1,duration:.8,stagger:.02},2.1)
 .add(()=>{baseL.forEach(p=>{p.style.strokeDasharray='';p.style.strokeDashoffset=''})});
// flag + board on scroll
gsap.to('#pflag',{yPercent:-60,opacity:0,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'60% top',scrub:1}});
gsap.fromTo('#board',{rotateX:8,transformPerspective:1400},{rotateX:0,ease:'none',scrollTrigger:{trigger:'#board',start:'top bottom',end:'top 30%',scrub:1}});
// titles + rises
$$('main section:not(.hero) [data-split], footer [data-split]').forEach(h=>gsap.fromTo(h.querySelectorAll('.sw'),{yPercent:120},{yPercent:0,duration:1.1,stagger:.05,ease:'power4.out',scrollTrigger:{trigger:h,start:'top 86%',once:true}}));
$$('main section:not(.hero) [data-rise]').forEach(el=>gsap.fromTo(el,{y:36,opacity:0,filter:'blur(6px)'},{y:0,opacity:1,filter:'blur(0px)',duration:1,ease:'power4.out',scrollTrigger:{trigger:el,start:'top 90%',once:true}}));
$$('.meter i').forEach(i=>gsap.fromTo(i,{scaleX:0},{scaleX:1,duration:1.4,ease:'power3.out',scrollTrigger:{trigger:i,start:'top 90%',once:true}}));
// counters
$$('[data-count]').forEach(b=>{const end=+b.dataset.count,o={v:0};b.textContent='0';ScrollTrigger.create({trigger:b,start:'top 95%',once:true,onEnter:()=>gsap.to(o,{v:end,duration:2,ease:'power3.out',onUpdate:()=>b.textContent=fmt(Math.round(o.v))})})});
// report flow: rail fills, spark travels, earlier cards recede under the next
gsap.fromTo('#railfill',{scaleY:0},{scaleY:1,ease:'none',scrollTrigger:{trigger:'#flow',start:'top 60%',end:'bottom 60%',scrub:.6}});
gsap.fromTo('#railspark',{top:'0%',opacity:1},{top:'100%',ease:'none',scrollTrigger:{trigger:'#flow',start:'top 60%',end:'bottom 60%',scrub:.6}});
fcs.forEach((c,i)=>{const n=fcs[i+1];if(!n)return;gsap.to(c.querySelector('.fc-in'),{scale:.94,filter:()=>D.documentElement.dataset.mode==='light'?'brightness(.92)':'brightness(.5)',ease:'none',scrollTrigger:{trigger:n,start:'top 85%',end:'top 35%',scrub:true}})});
// cinema
gsap.timeline({scrollTrigger:{trigger:'.cinema',start:'top top',end:'bottom bottom',scrub:1}})
 .to('#cin',{clipPath:'inset(0% 0% 0% 0% round 0px)',ease:'none'},0).to('#cin img',{scale:1,ease:'none'},0);
// footer
gsap.fromTo('#huge',{yPercent:50,opacity:0},{yPercent:0,opacity:1,ease:'none',scrollTrigger:{trigger:'footer',start:'top 85%',end:'bottom bottom',scrub:1}});
addEventListener('load',()=>ScrollTrigger.refresh());D.fonts&&D.fonts.ready.then(()=>ScrollTrigger.refresh());
})();

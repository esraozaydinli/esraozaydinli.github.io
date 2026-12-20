/* Site content — Turkish (tr) and English (en). Edit texts here; images live in /a */
window.UI = {
  tr: {
    enter: 'Gir', role: 'Grafik Tasarımcı', portfolio: 'Portfolyo 2026',
    nav: { home: 'Ana sayfa', work: 'İşler', lokal: 'Lokal', about: 'Hakkımda', contact: 'İletişim' },
    heroLead: 'Görsel hikâye anlatıcılığını UI/UX disipliniyle birleştirerek kullanıcı dostu, işlevsel ve anlamlı deneyimler tasarlıyorum.',
    heroNote: 'Yaşar Üniversitesi İletişim Yüksek Lisans · %100 burslu',
    selected: 'Seçili işler', selectedSub: 'Bir işin üzerine gelin, açmak için tıklayın.',
    shelf: 'Afiş ve kapak rafı', shelfSub: 'Kitap kapakları ve posterler',
    strip: 'Seriler', stripSub: 'Kartpostallar ve sosyal medya serileri',
    logos: 'Logofolyo', logosSub: 'Farklı marka kimlikleri için logo ve amblemler',
    lokalKicker: 'Bitirme projesi', lokalLead: 'Restoran rezervasyonunu belirsizlikten kurtaran bir uygulama ve onu sokağa, sofraya, ekranlara taşıyan bütün bir marka.',
    lokalCta: 'Vaka çalışmasını incele',
    filmKicker: 'Kısa film', filmCta: 'Filmi izle',
    cats: 'Kategoriler', all: 'Tümü',
    view: 'Projeyi aç', next: 'Sıradaki proje', back: 'Tüm işler',
    prev: 'Önceki', nextImg: 'Sonraki', close: 'Kapat',
    contactTitle: 'Birlikte bir şey tasarlayalım', contactLead: 'Proje, staj ya da iş birliği için yazabilirsiniz.',
    email: 'E-posta', phone: 'Telefon',
    aboutTitle: 'Merhaba, ben Esra',
    education: 'Eğitim', tools: 'Araçlar', focus: 'Odak alanları',
    team: 'Ekip', specs: 'Teknik', watchYt: 'YouTube’da izle', tryProto: 'Prototipi dene',
    scanQr: 'Lokal deneyimini yaşamak için QR kodu okutabilirsiniz.',
    workTitle: 'İşler', workSub: 'Logo, sosyal medya, basılı medya, arayüz ve film çalışmaları',
    count: n => n + ' proje', rights: 'Tüm hakları saklıdır.', hello: 'Merhaba!'
  },
  en: {
    enter: 'Enter', role: 'Graphic Designer', portfolio: 'Portfolio 2026',
    nav: { home: 'Home', work: 'Work', lokal: 'Lokal', about: 'About', contact: 'Contact' },
    heroLead: 'I combine visual storytelling with UI/UX to design experiences that are friendly, functional and meaningful.',
    heroNote: 'MA in Communication, Yaşar University · full scholarship',
    selected: 'Selected work', selectedSub: 'Hover over a piece, click to open it.',
    shelf: 'Poster and cover shelf', shelfSub: 'Book covers and posters',
    strip: 'Series', stripSub: 'Postcards and social media series',
    logos: 'Logofolio', logosSub: 'Logos and marks for different brand identities',
    lokalKicker: 'Graduation project', lokalLead: 'An app that takes the guesswork out of restaurant booking, and a full brand that carries it to the street, the table and the screen.',
    lokalCta: 'Read the case study',
    filmKicker: 'Short film', filmCta: 'Watch the film',
    cats: 'Categories', all: 'All',
    view: 'Open project', next: 'Next project', back: 'All work',
    prev: 'Previous', nextImg: 'Next', close: 'Close',
    contactTitle: 'Let’s design something together', contactLead: 'Get in touch about projects, internships or collaborations.',
    email: 'Email', phone: 'Phone',
    aboutTitle: 'Hi, I’m Esra',
    education: 'Education', tools: 'Tools', focus: 'Focus',
    team: 'Team', specs: 'Specs', watchYt: 'Watch on YouTube', tryProto: 'Try the prototype',
    scanQr: 'Scan the QR code to try Lokal.',
    workTitle: 'Work', workSub: 'Logos, social media, print, interfaces and film',
    count: n => n + (n === 1 ? ' project' : ' projects'), rights: 'All rights reserved.', hello: 'Hello!'
  }
};

window.CATS = [
  { id: 'logo', tr: 'Logofolyo', en: 'Logofolio' },
  { id: 'social', tr: 'Sosyal Medya', en: 'Social Media' },
  { id: 'print', tr: 'Basılı Medya', en: 'Print' },
  { id: 'uiux', tr: 'UI-UX', en: 'UI-UX' },
  { id: 'film', tr: 'Film', en: 'Film' }
];

window.LINKS = {
  email: 'ozaydinliesra@gmail.com',
  phone: '+90 539 898 12 72',
  behance: 'https://www.behance.net/esrazaydnl',
  instagram: 'https://www.instagram.com/esrartlab/',
  linkedin: 'https://www.linkedin.com/in/esra-%C3%B6zayd%C4%B1nl%C4%B1-5788a2264/',
  youtube: 'https://www.youtube.com/watch?v=7W4nzX_q49Q',
  habitly: 'https://www.figma.com/proto/2QHry2ZYB1xyltIPWAYQD3/Habitly-App?node-id=1-3140&t=rMpsr57RZejEiQXP-1'
};

/* Block types: text, img, grid (cols), phones (row of app screens), video, credits, qr, link */
window.PROJECTS = [
  {
    slug: 'lokal', cats: ['uiux', 'social', 'print'], cover: 'lk-app-hero', accent: '#e8632b',
    title: { tr: 'Lokal', en: 'Lokal' },
    kicker: { tr: 'Bitirme projesi · Marka, UI/UX, sosyal ve basılı medya', en: 'Graduation project · Brand, UI/UX, social and print' },
    summary: {
      tr: 'Bitirme projem olan Lokal; standart restoran rezervasyon süreçlerindeki belirsizliği ortadan kaldıran, kullanıcı odaklı bir mobil uygulama projesidir. Tasarımın merkezinde, rakiplerden farklılaşan ve kullanıcıya mekânın kuşbakışı kat planı üzerinden dilediği masayı seçme özgürlüğü tanıyan yenilikçi bir rezervasyon modülü yer alır.',
      en: 'Lokal, my graduation project, is a user-centred mobile app that removes the uncertainty from ordinary restaurant booking. At its heart is a booking module that sets it apart from competitors: diners pick the exact table they want from a bird’s-eye floor plan of the venue.'
    },
    blocks: [
      { type: 'h', tr: 'Kimlik', en: 'Identity' },
      { type: 'grid', cols: 2, items: ['lk-logo', 'lk-sticker'] },
      { type: 'img', id: 'lk-kutu' },
      { type: 'h', tr: 'Mobil uygulama', en: 'Mobile app' },
      { type: 'text', tr: 'Rezervasyon akışı; giriş ve kayıttan mekân keşfine, kat planı üzerinden masa seçiminden grup rezervasyonuna kadar tek bir dilde tasarlandı.', en: 'The booking flow, from sign-in and sign-up to discovering venues, choosing a table on the floor plan and booking for a group, is designed in one consistent language.' },
      { type: 'img', id: 'lk-app-iso' },
      { type: 'phones', items: ['lk-s01', 'lk-s02', 'lk-s03', 'lk-s04', 'lk-s05', 'lk-s06', 'lk-s07', 'lk-s08', 'lk-s09', 'lk-s10', 'lk-s11', 'lk-s12', 'lk-s13', 'lk-s14', 'lk-s15', 'lk-s16'] },
      { type: 'qr', id: 'lk-qr' },
      { type: 'h', tr: 'Sosyal medya', en: 'Social media' },
      { type: 'text', tr: 'Markanın dijital dünyadaki yüzünü oluştururken hedef kitleyle samimi ve dinamik bir bağ kurmayı amaçladım. Instagram profili ve post serileri, markanın enerjik görsel dilini taşıyor.', en: 'In shaping the brand’s digital presence I aimed for a warm, lively bond with its audience. The Instagram profile and post series carry the brand’s energetic visual language.' },
      { type: 'grid', cols: 2, items: ['lk-yerin', 'lk-101', 'lk-bulusma', 'lk-kokteyl', 'lk-ara', 'lk-selahattin'] },
      { type: 'h', tr: 'Story tasarımları', en: 'Story designs' },
      { type: 'text', tr: 'Takipçilerin gastronomi bilgisini test eden "Soru-Cevap" serileri, gündelik restoran maceralarını mizahi bir dille anlatan gifli "Pantone Durumlar" konsepti ve markanın enerjisini yansıtan hareketli içerikler. Amacım, markanın samimi dilini kısa hikâye formatına en yaratıcı şekilde taşımaktı.', en: 'A Q&A series that tests followers’ food knowledge, the animated “Pantone Moods” concept that tells everyday restaurant adventures with humour, and motion pieces that carry the brand’s energy. The aim was to bring the brand’s friendly voice into the short story format as creatively as possible.' },
      { type: 'grid', cols: 2, items: ['lk-story-tadim', 'lk-story-pantone', 'lk-story-ani', 'lk-story-pantone2'] },
      { type: 'h', tr: 'Afiş ve billboard', en: 'Posters and billboards' },
      { type: 'text', tr: 'Kampanya afişleri ve billboard’lar, uygulamanın vaadini tek bir görsel fikirle anlatıyor: kalabalık gruplar için doğru masa, nokta atışı seçim ve "Lokal ile Senin Yerin Ayrı".', en: 'Campaign posters and billboards tell the app’s promise through a single visual idea each: the right table for big groups, a bull’s-eye choice and “Your Seat Is Waiting at Lokal”.' },
      { type: 'grid', cols: 2, items: ['lk-poster-vitrin', 'lk-poster-sokak'] },
      { type: 'grid', cols: 3, items: ['lk-bill-1', 'lk-bill-2', 'lk-bill-3'] },
      { type: 'h', tr: 'Amerikan servis kâğıdı', en: 'Placemats' },
      { type: 'text', tr: 'Lokal’in dijital dünyasını fiziksel mekâna taşıyan bu servis kâğıtlarını iki farklı kullanım senaryosuyla tasarladım. Renkli versiyon markanın dinamik kimliğini ve İzmir temalı illüstrasyonları öne çıkarırken, renksiz versiyonu yemek beklerken boyanabilecek interaktif bir harita olarak kurguladım.', en: 'These placemats bring Lokal’s digital world into the restaurant, designed for two scenarios. The colour version highlights the brand’s lively identity and İzmir-themed illustrations; the line version is an interactive map to colour in while waiting for food.' },
      { type: 'img', id: 'lk-map-mock' },
      { type: 'grid', cols: 2, items: ['lk-map', 'lk-map-bw'] }
    ]
  },
  {
    slug: 'el-kebair', cats: ['film'], cover: 'ek-cover', accent: '#e0402a',
    title: { tr: 'el-Kebair', en: 'el-Kebair' },
    kicker: { tr: 'Kısa film · Yedi büyük günah', en: 'Short film · The seven deadly sins' },
    summary: {
      tr: 'el-Kebair: Belirli ahlaki normlara aykırı olan, dinen yasaklanmış ve ciddi sonuçlar doğurabilecek büyük günahlar. Yedi büyük günahı konu alan, yedi kişilik bir ekiple İzmir’de çektiğimiz kısa film.',
      en: 'el-Kebair: the great sins, forbidden by faith, that break moral norms and can bring grave consequences. A short film on the seven deadly sins, shot in İzmir by a team of seven.'
    },
    blocks: [
      { type: 'video', src: 'elkebair.mp4', poster: 'ek-cover' },
      { type: 'grid', cols: 2, items: ['ek-20', 'ek-100', 'ek-45', 'ek-58'] },
      { type: 'credits', rows: [
        ['Project & Shooting & Costume Mgmt', 'Yiğitcan Özşahin'],
        ['Project & Identity & Presentation Mgmt & Model Sup.', 'Kaan Gülümser'],
        ['Project & Model & Identity & Presentation Sup.', 'Faruk Emre Köktürk'],
        ['Model & Shooting & Backstage Sup.', 'Esra Özaydınlı'],
        ['Storyboard Mgmt & Costume Mgmt & Model Sup.', 'Zeynep Nur Tunç'],
        ['Text & Model Sup.', 'Nezih Kasap'],
        ['3D Model Sup. & Model Sup.', 'Nevzat Yılmaz']
      ], specs: 'Recorded 4K · 59.94 fps · 1920×1080 · Based in İzmir' },
      { type: 'link', href: 'youtube', label: 'watchYt' }
    ]
  },
  {
    slug: 'habitly', cats: ['uiux'], cover: 'hb-home', accent: '#1f8f4e', logoCover: true,
    title: { tr: 'Habitly', en: 'Habitly' },
    kicker: { tr: 'Mobil uygulama · UI/UX', en: 'Mobile app · UI/UX' },
    summary: {
      tr: 'Habitly, kullanıcıların günlük rutinlerini ve kişisel hedeflerini kolayca takip edebilmeleri için tasarladığım bir alışkanlık takip uygulaması. Su tüketimi, uyku düzeni ve kilo kontrolü gibi veri takiplerini renk kodlu, modüler kartlar ve net ilerleme çubuklarıyla basitleştirmeyi amaçladım. Motivasyonu yüksek tutmak ve alışkanlık kazanmayı keyifli hale getirmek için arayüzü olabildiğince temiz, anlaşılır ve dinamik bir dille kurguladım.',
      en: 'Habitly is a habit tracker I designed to help people follow their daily routines and personal goals with ease. It simplifies tracking water, sleep and weight with colour-coded modular cards and clear progress bars. To keep motivation high and make building habits enjoyable, the interface is kept clean, clear and lively.'
    },
    blocks: [
      { type: 'link', href: 'habitly', label: 'tryProto' },
      { type: 'phones', items: ['hb-splash', 'hb-home', 'hb-s1', 'hb-s2', 'hb-s3', 'hb-s4', 'hb-s5'] }
    ]
  },
  {
    slug: 'visual-side', cats: ['social'], cover: 'vss-democracy', accent: '#224292',
    title: { tr: 'The Visual Side of Systems', en: 'The Visual Side of Systems' },
    kicker: { tr: 'Sosyal medya serisi', en: 'Social media series' },
    summary: {
      tr: 'Bu sosyal medya serisinde yönetim mekanizmalarının hiyerarşik yapılarını soyutlaştırmayı amaçladım. Bauhaus akımından ilham alarak renk, boşluk ve form ilişkilerini öne çıkardım. Karmaşık sistemler bu görsel dilde en yalın hallerine indirgenerek "az çoktur" felsefesiyle yeniden tanımlandı.',
      en: 'This social media series abstracts the hierarchies behind systems of government. Drawing on the Bauhaus, it puts colour, space and form first. Complex systems are reduced to their simplest shapes and redefined in the spirit of “less is more”.'
    },
    blocks: [
      { type: 'grid', cols: 2, items: ['vss-democracy', 'vss-anarchism', 'vss-oligarchy', 'vss-autocracy'] },
      { type: 'img', id: 'vss-mock' }
    ]
  },
  {
    slug: 'bir-kural', cats: ['social'], cover: 'bk-ceviz', accent: '#c8372d', draft: true,
    title: { tr: 'Bir Kural Bir Ömür', en: 'One Rule, One Life' },
    kicker: { tr: 'Sosyal medya post serisi', en: 'Social media post series' },
    summary: {
      tr: 'Trafik kurallarına dikkat çeken bir post serisi. Her görsel tek bir kuralı akılda kalan bir nesneyle eşleştiriyor: kask biçimindeki ceviz kabuğu, tekerlekli sandalye tekerine dönüşen motosiklet ve can simidine dönüşen trafik levhası.',
      en: 'A post series on traffic safety. Each image pairs one rule with a memorable object: a walnut shell shaped like a helmet, a motorbike whose wheel becomes a wheelchair wheel, and a road sign that turns into a life ring.'
    },
    blocks: [{ type: 'grid', cols: 3, items: ['bk-ceviz', 'bk-motor', 'bk-levha'] }]
  },
  {
    slug: 'logofolyo', cats: ['logo'], cover: 'logo-user-path', accent: '#224292', logoCover: true,
    title: { tr: 'Logofolyo', en: 'Logofolio' },
    kicker: { tr: 'Logo ve amblem seçkisi', en: 'Selected logos and marks' },
    summary: {
      tr: 'Farklı marka kimlikleri için geliştirdiğim logo ve amblem çalışmalarından bir seçki. Tasarımların yapısal dengesine, tipografik detaylarına ve form diline odaklanılabilmesi için logoların orijinal renkleri yerine, bütünlük sağlayan monokrom bir renk paleti tercih edildi.',
      en: 'A selection of logos and marks I created for different brand identities. To keep the focus on structure, typographic detail and form, they are shown in a unified monochrome palette rather than their original colours.'
    },
    blocks: [{ type: 'logos', items: ['logo-coffee-club', 'logo-e-logo', 'logo-user-path', 'logo-habitly', 'logo-lokal', 'logo-soundcheck'] }]
  },
  {
    slug: 'kadin-calismalari', cats: ['print'], cover: 'kc-2-mock', accent: '#5f0717',
    title: { tr: 'Kadın Çalışmaları', en: 'Women’s Studies' },
    kicker: { tr: 'Kitap kapağı · Cilt 1 ve Cilt 2', en: 'Book covers · Volumes 1 and 2' },
    summary: {
      tr: '"Kadın Çalışmaları: Nereden Başlasam" kitabı için hazırladığım ilk kapakta, kitabın ismindeki "başlangıç" sorusuna görsel bir yanıt olarak 1848 Seneca Falls Konvansiyonu referans alındı. Serinin ikinci cildinde ise Türkiye’de kadınların ilk kez oy kullandığı 1930 Belediye Seçimleri’ne ait arşiv fotoğrafını kendim renklendirdim; ilk ciltteki klasik serif tipografi ve çerçeveli kompozisyon korunurken, renkli fotoğraf bordo zeminle buluşarak kapağa tarihsel bir belge niteliği kazandırdı.',
      en: 'For the first cover of “Kadın Çalışmaları: Nereden Başlasam” (Women’s Studies: Where Do I Begin), the 1848 Seneca Falls Convention answers the book’s question of where to begin. For the second volume I colourised an archival photograph of Türkiye’s 1930 municipal elections, when women voted for the first time. The classic serif type and framed layout of the first volume stay, while the colour photograph on a burgundy ground gives the cover the feel of a historical document.'
    },
    blocks: [
      { type: 'grid', cols: 2, items: ['kc-1', 'kc-2'] },
      { type: 'grid', cols: 2, items: ['kc-1-mock', 'kc-2-mock'] }
    ]
  },
  {
    slug: 'otomatik-portakal', cats: ['print'], cover: 'op-mock', accent: '#e8632b',
    title: { tr: 'Otomatik Portakal', en: 'A Clockwork Orange' },
    kicker: { tr: 'Kitap kapağı', en: 'Book cover' },
    summary: {
      tr: 'Anthony Burgess’in kült distopyası için hazırladığım bu kapakta görsel dil olarak pixel art tekniğini kullandım. Eserin merkezindeki "sistem tarafından programlanabilir, mekanik insan" temasını piksellerin sınırlı ve köşeli yapısıyla bağdaştırmayı amaçladım. Turuncu ve siyahın tekinsiz kontrastını retro bir tipografiyle destekleyerek romanın karanlık atmosferine modern ve dijital bir yorum getirdim.',
      en: 'For this cover of Anthony Burgess’s cult dystopia I chose pixel art. The novel’s theme of a mechanical person programmed by the system meets the limited, angular structure of pixels. The uneasy contrast of orange and black, with retro type, gives the book’s dark atmosphere a modern, digital reading.'
    },
    blocks: [{ type: 'grid', cols: 2, items: ['op-cover', 'op-mock'] }]
  },
  {
    slug: 'posterler', cats: ['print'], cover: 'po-mock1', accent: '#e4371d', draft: true,
    title: { tr: 'Poster Tasarımları', en: 'Posters' },
    kicker: { tr: 'Afiş seçkisi', en: 'Selected posters' },
    summary: {
      tr: 'Propaganda afişlerinin ışınsal kompozisyonunu ironik bir dille yorumlayan "Otomatik Portakal" ve "Obey the Cat" afişleri ile renk, figür ve mizahla oynayan "Landscapes of Faces" ve "No Art / Just Banana".',
      en: '“A Clockwork Orange” and “Obey the Cat” play ironically with the sunburst layout of propaganda posters, while “Landscapes of Faces” and “No Art / Just Banana” play with colour, figure and humour.'
    },
    blocks: [
      { type: 'grid', cols: 2, items: ['po-portakal', 'po-cat'] },
      { type: 'img', id: 'po-mock1' },
      { type: 'grid', cols: 2, items: ['po-faces', 'po-banana'] },
      { type: 'img', id: 'po-mock2' }
    ]
  },
  {
    slug: 'kartpostal', cats: ['print'], cover: 'kp-mock', accent: '#f9b70e',
    title: { tr: 'Kartpostal Tasarımları', en: 'Postcards' },
    kicker: { tr: 'Ankara · Gaziantep · İzmir', en: 'Ankara · Gaziantep · İzmir' },
    summary: {
      tr: 'Bu eklektik kartpostal serisinde şehirlerin ikonik yapılarını ve kültürel kodlarını tipografiyle buluşturmayı amaçladım. Ankara tasarımında Anıtkabir’in manevi ağırlığına uygun resmi ve ciddi bir dil, Gaziantep’te yerel kültüre göz kırpan esprili ve ironik font seçimleri, İzmir’de ise şehrin sıcak enerjisini yansıtan retro bir stil kullandım.',
      en: 'This eclectic postcard series brings each city’s landmarks and cultural codes together with type. Ankara takes a formal, serious voice in keeping with Anıtkabir; Gaziantep winks at local culture with playful, ironic type; İzmir gets a retro style that matches the city’s warmth.'
    },
    blocks: [
      { type: 'img', id: 'kp-mock' },
      { type: 'grid', cols: 3, items: ['kp-ankara', 'kp-gaziantep', 'kp-izmir'] }
    ]
  }
];

window.HOME = {
  collage: [
    { id: 'lk-app-hero', p: 'lokal', bg: '#111' },
    { id: 'po-cat', p: 'posterler' },
    { id: 'kc-2-mock', p: 'kadin-calismalari' },
    { id: 'vss-democracy', p: 'visual-side' },
    { id: 'op-cover', p: 'otomatik-portakal' },
    { id: 'lk-map-mock', p: 'lokal' },
    { id: 'hb-home', p: 'habitly', bg: '#1f8f4e', fit: 1, ar: 0.8 },
    { id: 'bk-ceviz', p: 'bir-kural' },
    { id: 'kp-mock', p: 'kartpostal' },
    { id: 'lk-kutu', p: 'lokal' },
    { id: 'po-faces', p: 'posterler' },
    { id: 'ek-20', p: 'el-kebair' },
    { id: 'lk-bill-1', p: 'lokal' },
    { id: 'vss-mock', p: 'visual-side' },
    { id: 'kp-izmir', p: 'kartpostal' }
  ],
  shelf: [
    ['kc-1', 'kadin-calismalari'], ['kc-2', 'kadin-calismalari'], ['op-cover', 'otomatik-portakal'], ['po-portakal', 'posterler'],
    ['po-cat', 'posterler'], ['po-faces', 'posterler'], ['po-banana', 'posterler'], ['lk-poster-dart', 'lokal'], ['lk-poster-karinca', 'lokal']
  ],
  strip: [
    ['kp-ankara', 'kartpostal'], ['vss-anarchism', 'visual-side'], ['bk-motor', 'bir-kural'], ['kp-gaziantep', 'kartpostal'], ['vss-oligarchy', 'visual-side'],
    ['lk-partner', 'lokal'], ['kp-izmir', 'kartpostal'], ['vss-autocracy', 'visual-side'], ['bk-levha', 'bir-kural'], ['vss-democracy', 'visual-side']
  ]
};

window.ABOUT = {
  tr: [
    'Ege Üniversitesi Görsel İletişim Tasarımı bölümünden mezun oldum; şu anda Yaşar Üniversitesi İletişim Yüksek Lisans Programı’nda %100 burslu olarak eğitimime devam ediyorum.',
    'Tasarımı sadece estetik bir üretim değil, bir problem çözme sanatı olarak görüyorum. Görsel hikâye anlatıcılığı yeteneğimi UI/UX disipliniyle birleştirerek kullanıcı dostu, işlevsel ve anlamlı dijital deneyimler yaratıyorum.'
  ],
  en: [
    'I graduated from Visual Communication Design at Ege University and am now studying for an MA in Communication at Yaşar University on a full scholarship.',
    'I see design not only as making things beautiful but as the art of solving problems. I bring visual storytelling together with UI/UX to create digital experiences that are friendly, functional and meaningful.'
  ],
  edu: [
    { tr: ['Yaşar Üniversitesi', 'İletişim Yüksek Lisans · %100 burslu · devam ediyor'], en: ['Yaşar University', 'MA in Communication · full scholarship · ongoing'] },
    { tr: ['Ege Üniversitesi', 'Görsel İletişim Tasarımı · lisans'], en: ['Ege University', 'BA in Visual Communication Design'] }
  ],
  tools: ['Adobe Illustrator', 'Adobe Photoshop', 'Figma'],
  focus: { tr: ['Marka kimliği', 'UI/UX', 'Sosyal medya', 'Basılı medya', 'Video'], en: ['Brand identity', 'UI/UX', 'Social media', 'Print', 'Video'] }
};

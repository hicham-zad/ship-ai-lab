// Overview guides for the biggest KSeF queries: the Ministry of Finance's own taxpayer app, and what the system is.
// Facts were read on ksef.podatki.gov.pl on 2026-10-22 or come from the existing guides, which were checked on 2026-10-15.
// Where the Ministry's pages disagree with a later decision (tokens), the page says so and links to the guide that explains it.
import type { Guide } from './guides';
import { SRC } from './sources';

export const GUIDES_OVERVIEW: Guide[] = [
  {
    slug: 'aplikacja-podatnika-ksef',
    short: 'Aplikacja Podatnika KSeF',
    title: 'Aplikacja Podatnika KSeF 2.0: co to jest, co potrafi i jak z niej korzystać',
    metaTitle: 'Aplikacja Podatnika KSeF 2.0: co to jest, funkcje, adres i logowanie',
    description:
      'Aplikacja Podatnika KSeF 2.0 to bezpłatne narzędzie Ministerstwa Finansów do wystawiania i odbierania faktur. Funkcje, adresy, wersja testowa i kiedy warto wybrać program.',
    lede:
      'Aplikacja Podatnika KSeF 2.0 to bezpłatne narzędzie Ministerstwa Finansów, w którym wystawisz, odbierzesz i przejrzysz faktury w KSeF bez programu do fakturowania. Poniżej: co potrafi, pod jakim adresem działa, jak wygląda wersja testowa i kiedy lepszy jest program.',
    summary: [
      'Aplikacja Podatnika KSeF 2.0 jest bezpłatnym narzędziem Ministerstwa Finansów do wystawiania, odbierania i przeglądania faktur w KSeF. Według ministerstwa może zastąpić komercyjny program zintegrowany z API KSeF 2.0.',
      'Wersja produkcyjna działa pod adresem ap.ksef.mf.gov.pl. Wymaga prawdziwych uprawnień do firmy, a każda faktura wysłana w produkcji jest dokumentem w obiegu prawnym.',
      'Do nauki służy wersja testowa (ap-test.ksef.mf.gov.pl) z fikcyjnymi danymi i bez skutków prawnych. Dane w niej są okresowo usuwane.',
      'Ministerstwo ma też osobną, bezpłatną Aplikację mobilną KSeF 2.0, która działa tylko na produkcji.',
    ],
    keywords: ['aplikacja podatnika ksef', 'aplikacji podatnika ksef', 'aplikacja podatnika ksef 2.0', 'ksef aplikacja podatnika', 'ap.ksef.mf.gov.pl', 'aplikacja podatnika ksef logowanie', 'aplikacja podatnika ksef wersja testowa'],
    published: '2026-10-22',
    updated: '2026-10-22',
    sections: [
      {
        id: 'co-to-jest',
        h2: 'Co to jest Aplikacja Podatnika KSeF 2.0',
        blocks: [
          { p: 'To bezpłatne oprogramowanie Ministerstwa Finansów do wystawiania, odbierania i przeglądania faktur zgodnych z KSeF 2.0. Ministerstwo opisuje je jako narzędzie, które może zastąpić komercyjny program do fakturowania zintegrowany z API KSeF 2.0. Korzystać z niego mogą podatnicy, jednostki sektora finansów publicznych, członkowie grup VAT i inne podmioty korzystające z KSeF 2.0.' },
          { p: 'Produkcyjna wersja KSeF 2.0 ruszyła 1 lutego 2026 r. Jak działa cały system, wyjaśniamy w poradniku [Krajowy System e-Faktur: co to jest](/co-to-jest-ksef).' },
        ],
      },
      {
        id: 'adresy',
        h2: 'Trzy wersje: produkcyjna, testowa i demo',
        blocks: [
          {
            table: {
              head: ['Wersja', 'Adres', 'Dane i uprawnienia', 'Skutki prawne'],
              rows: [
                ['Produkcyjna', 'ap.ksef.mf.gov.pl', 'Prawdziwe uprawnienia do firmy, zgodne z rejestrem właścicieli firm', 'Tak. Faktura wysłana w produkcji trafia do obiegu prawnego'],
                ['Testowa', 'ap-test.ksef.mf.gov.pl', 'Dowolne, fikcyjne dane. Dane są okresowo usuwane', 'Nie. „Żadna z czynności nie niesie za sobą skutków prawnych”'],
                ['Przedprodukcyjna (Demo)', 'Adres podaje ministerstwo na osobnej stronie', 'Symuluje wystawianie i odbiór faktur', 'Nie'],
              ],
              caption: 'Źródło: ksef.podatki.gov.pl, strony Aplikacji Podatnika KSeF 2.0 i jej wersji testowej, odczytane 22 października 2026. Test w Aplikacji Podatnika opisujemy w poradniku [KSeF demo i wersja testowa](/ksef-demo-i-wersja-testowa).',
            },
          },
          { note: 'Zanim wyślesz pierwszą prawdziwą fakturę, przećwicz cały przebieg w wersji testowej. W produkcji nie ma „cofnij”: wysłana faktura jest dokumentem w obiegu prawnym.' },
        ],
      },
      {
        id: 'funkcje',
        h2: 'Co można zrobić w aplikacji',
        blocks: [
          { p: 'Według strony ministerstwa aplikacja obejmuje:' },
          {
            ul: [
              'wystawianie, odbieranie i przeglądanie faktur i korekt w strukturze FA(3),',
              'faktury VAT RR i korekty w strukturze FA_RR(1),',
              'wyszukiwanie i pobieranie faktur w XML lub PDF, obsługę faktur PEF i dostęp do faktur wystawionych offline,',
              'obsługę kodów QR i anonimowy dostęp do faktury bez logowania,',
              'zarządzanie uprawnieniami użytkowników i jednostkami zależnymi, na przykład członkami grup VAT,',
              'pobieranie UPO dla jednej lub wielu faktur oraz historię sesji,',
              'wnioski o certyfikaty KSeF i pobieranie wydanych certyfikatów, a także tokeny.',
            ],
          },
          { p: 'To pełny zestaw do ręcznej pracy w KSeF. Jak z niego odebrać fakturę, opisujemy w poradniku [jak pobrać fakturę z KSeF](/jak-pobrac-fakture-z-ksef).' },
        ],
      },
      {
        id: 'logowanie',
        h2: 'Logowanie i konteksty',
        blocks: [
          { p: 'Do logowania potrzebne są prawdziwe uprawnienia: strona ministerstwa podkreśla, że bez faktycznych uprawnień nie zalogujesz się do usługi. Strona wymienia konteksty, w których można pracować w aplikacji:' },
          {
            ul: [
              'NIP lub PESEL z certyfikatu,',
              'identyfikator wewnętrzny jednostki podrzędnej,',
              'podmiot podrzędny identyfikowany NIP-em, tylko dla jednostek nadrzędnych JST i grup VAT,',
              'podmiot unijny identyfikowany numerem VAT UE (samofakturowanie).',
            ],
          },
          { p: 'Same metody logowania, czyli login.gov.pl, mObywatel, bankowość, podpis i pieczęć kwalifikowana, opisujemy w poradniku [jak zalogować się do KSeF](/logowanie-do-ksef).' },
          { note: 'Strona aplikacji (stan z 15 października 2026 r.) wspomina o obsłudze tokenów do 31 grudnia 2026 r. Ministerstwo zdecydowało jednak o utrzymaniu tokenów bezterminowo. Szczegóły są w poradniku [token czy certyfikat w KSeF](/token-czy-certyfikat-ksef).' },
        ],
      },
      {
        id: 'mobilna',
        h2: 'Aplikacja mobilna KSeF 2.0: osobne narzędzie',
        blocks: [
          { p: 'Ministerstwo udostępnia też bezpłatną Aplikację mobilną KSeF 2.0, w nowej wersji od 1 lutego 2026 r. Pozwala prowadzić profile przedsiębiorcy, wystawiać faktury i korekty z kopią roboczą, zapisywać listy nabywców i rachunków bankowych oraz wyszukiwać, pobierać i udostępniać faktury wysłane w ramach firmy. Aplikacja pokazuje, czy faktura ma załącznik, ale nie pozwala go zobaczyć ani pobrać.' },
          { p: 'Logowanie zaczyna się od potwierdzenia tożsamości przez Krajowy Węzeł Identyfikacji Elektronicznej (mObywatel, mojeID, e-dowód lub Profil Zaufany), potem wchodzisz biometrią lub PIN-em. Aplikacja działa tylko w wersji produkcyjnej. Porównanie z innymi aplikacjami na telefon znajdziesz w poradniku [aplikacja mobilna KSeF](/aplikacje-mobilne-ksef).' },
        ],
      },
      {
        id: 'kiedy-wystarczy',
        h2: 'Kiedy Aplikacja Podatnika wystarczy, a kiedy lepszy jest program',
        blocks: [
          { p: 'Aplikacja Podatnika dobrze sprawdza się przy kilku fakturach miesięcznie: wchodzisz, szukasz, pobierasz. Wymaga jednak, żebyś sam do niej wchodził i sprawdzał, czy coś przyszło. Przy dziesiątkach faktur miesięcznie, przy księgowej pracującej na plikach albo przy potrzebie powiadomień wygodniejszy jest program zintegrowany z API KSeF. Jak wybrać sposób odbierania faktur, opisujemy w poradniku [odbieranie faktur z KSeF](/odbieranie-faktur-z-ksef).' },
        ],
      },
    ],
    faqs: [
      { q: 'Gdzie jest Aplikacja Podatnika KSeF?', a: 'Wersja produkcyjna działa pod adresem ap.ksef.mf.gov.pl, a wersja testowa pod ap-test.ksef.mf.gov.pl. Linki do obu są na stronie ksef.podatki.gov.pl.' },
      { q: 'Czy Aplikacja Podatnika KSeF jest bezpłatna?', a: 'Tak. Ministerstwo Finansów opisuje ją jako bezpłatne narzędzie do wystawiania, odbierania i przeglądania faktur w KSeF 2.0.' },
      { q: 'Czy w Aplikacji Podatnika można wystawiać faktury?', a: 'Tak. Aplikacja obsługuje faktury i korekty w strukturze FA(3) oraz faktury VAT RR w strukturze FA_RR(1).' },
      { q: 'Czy mogę przetestować Aplikację Podatnika bez skutków prawnych?', a: 'Tak, w wersji testowej, w której używasz fikcyjnych danych. Żadna z czynności w niej nie niesie skutków prawnych, a dane są okresowo usuwane. Ministerstwo ma też środowisko przedprodukcyjne (Demo).' },
      { q: 'Czym różni się Aplikacja Podatnika od Aplikacji mobilnej KSeF?', a: 'To dwa osobne narzędzia ministerstwa. Aplikacja Podatnika ma pełny zestaw funkcji, w tym uprawnienia, certyfikaty i UPO. Aplikacja mobilna służy do wystawiania, wyszukiwania i udostępniania faktur na telefonie i działa tylko w produkcji.' },
      { q: 'Czy trzeba mieć uprawnienia, żeby się zalogować?', a: 'Tak, w produkcji potrzebne są prawdziwe uprawnienia do firmy, zgodne z rejestrem właścicieli firm. W wersji testowej wystarczą fikcyjne dane.' },
    ],
    sources: [SRC.aplikacjaPodatnika, SRC.aplikacjaTest, SRC.mobilna, SRC.etapy],
    app: { shot: 'start', from: 0.17, to: 0.44, text: 'Aplikacja Podatnika działa wtedy, gdy do niej wejdziesz. Faktury KSeF sprawdza KSeF w tle, daje znać, gdy przyjdzie nowa faktura, a na pulpicie pokazuje, co jest do zapłaty.' },
    related: ['logowanie-do-ksef', 'aplikacje-mobilne-ksef', 'ksef-demo-i-wersja-testowa', 'odbieranie-faktur-z-ksef'],
  },
  {
    slug: 'co-to-jest-ksef',
    short: 'Co to jest KSeF',
    title: 'Krajowy System e-Faktur (KSeF): co to jest i jak działa',
    metaTitle: 'Krajowy System e-Faktur (KSeF): co to jest, jak działa, od kiedy',
    description:
      'Krajowy System e-Faktur to ogólnopolski system Ministerstwa Finansów do faktur ustrukturyzowanych. Jak działa, co dostaje wystawca i nabywca, jakich narzędzi użyć i od kiedy jest obowiązkowy.',
    lede:
      'KSeF to system Ministerstwa Finansów, w którym przyjmowane są i przechowywane faktury ustrukturyzowane. Poniżej wyjaśniamy prostym językiem, jak to działa krok po kroku, co zmienia dla firmy i gdzie szukać szczegółów.',
    summary: [
      'Krajowy System e-Faktur (KSeF) to ogólnopolski system Ministerstwa Finansów do wystawiania, odbierania i przechowywania faktur ustrukturyzowanych.',
      'Faktura ustrukturyzowana to plik XML w strukturze FA(3). Po przyjęciu przez system dostaje numer KSeF, a wystawca otrzymuje UPO.',
      'Otrzymywanie faktur przez KSeF dotyczy wszystkich od 1 lutego 2026 r. Wystawianie jest obowiązkowe etapami: od 1 lutego 2026 r. dla największych firm, od 1 kwietnia 2026 r. dla pozostałych, z wyjątkami przejściowymi do końca 2026 r.',
      'Ministerstwo udostępnia bezpłatne narzędzia, a programy do fakturowania łączą się z KSeF przez API.',
    ],
    keywords: ['krajowy system e-faktur', 'krajowy system e faktur ksef', 'co to jest ksef', 'system ksef', 'ministerstwo finansów ksef', 'krajowy system efaktur', 'system e faktur', 'ksef co to'],
    published: '2026-10-22',
    updated: '2026-10-22',
    sections: [
      {
        id: 'w-skrocie',
        h2: 'Co to jest KSeF w jednym akapicie',
        blocks: [
          { p: 'KSeF, czyli Krajowy System e-Faktur, prowadzi Ministerstwo Finansów. Wystawca wysyła do niego fakturę w postaci pliku XML w ściśle określonej strukturze. System ją przyjmuje i nadaje jej numer KSeF, a nabywca odbiera ją w systemie zamiast dostawać plik lub papier. Fakturą w rozumieniu przepisów staje się po przyjęciu przez system. Taką fakturę nazywamy fakturą ustrukturyzowaną.' },
          { p: 'Produkcyjna wersja KSeF 2.0 i struktura FA(3) obowiązują od 1 lutego 2026 r. Ministerstwo opublikowało dokumentację API KSeF 2.0 i strukturę FA(3) 30 czerwca 2025 r., żeby producenci programów mogli się z systemem połączyć.' },
        ],
      },
      {
        id: 'jak-dziala',
        h2: 'Jak działa KSeF krok po kroku',
        blocks: [
          {
            ol: [
              'Wystawca tworzy fakturę w programie albo w bezpłatnej aplikacji ministerstwa. Powstaje plik XML w strukturze FA(3).',
              'Faktura trafia do KSeF, który ją sprawdza i przyjmuje.',
              'System nadaje fakturze numer KSeF (35 znaków) i zwraca wystawcy Urzędowe Poświadczenie Odbioru (UPO).',
              'Nabywca odbiera fakturę w KSeF. Krajowy podatnik VAT otrzymuje ją w dniu nadania numeru KSeF.',
              'Faktura jest przechowywana w KSeF przez 10 lat od końca roku wystawienia.',
            ],
          },
          { p: 'Szczegóły formatu i numeru opisuje poradnik [faktura ustrukturyzowana i numer KSeF](/faktura-ustrukturyzowana), a samo odbieranie [odbieranie faktur z KSeF](/odbieranie-faktur-z-ksef).' },
        ],
      },
      {
        id: 'terminy',
        h2: 'Od kiedy KSeF jest obowiązkowy',
        blocks: [
          {
            table: {
              head: ['Data', 'Kogo dotyczy', 'Co się zmienia'],
              rows: [
                ['1 lutego 2026 r.', 'Wszyscy podatnicy', 'Otrzymywanie faktur ustrukturyzowanych przez KSeF'],
                ['1 lutego 2026 r.', 'Sprzedaż w 2024 r. powyżej 200 mln zł (z VAT)', 'Obowiązek wystawiania faktur w KSeF'],
                ['1 kwietnia 2026 r.', 'Pozostali podatnicy', 'Obowiązek wystawiania faktur w KSeF, z wyjątkami przejściowymi do końca 2026 r.'],
                ['1 stycznia 2027 r.', 'Wszyscy, także korzystający z wyjątków', 'Koniec limitu 10 000 zł i wyjątku dla kas rejestrujących'],
              ],
              caption: 'Źródło: ksef.podatki.gov.pl, Etapy wdrożenia KSeF 2.0. Pełne zasady, limit 10 000 zł i kary: [KSeF od kiedy](/ksef-od-kiedy).',
            },
          },
          { p: 'Kto jest z KSeF wyłączony, opisujemy w poradniku [kto nie musi korzystać z KSeF](/kto-nie-musi-korzystac-z-ksef).' },
        ],
      },
      {
        id: 'narzedzia',
        h2: 'Czego użyć, żeby korzystać z KSeF',
        blocks: [
          { p: 'Do KSeF można wejść na kilka sposobów. Ministerstwo Finansów udostępnia bezpłatne narzędzia, a programy do fakturowania łączą się z systemem przez API.' },
          {
            ul: [
              '[Aplikacja Podatnika KSeF](/aplikacja-podatnika-ksef): pełny zestaw funkcji w przeglądarce, do ręcznej pracy.',
              '[Aplikacja mobilna KSeF](/aplikacje-mobilne-ksef): wystawianie i przeglądanie faktur na telefonie.',
              '[e-mikrofirma](/e-mikrofirma-ksef): bezpłatna aplikacja ministerstwa dla jednoosobowych działalności.',
              'Program zintegrowany z API KSeF: automatyczne pobieranie i wysyłanie faktur, wygodne przy większej liczbie dokumentów.',
            ],
          },
          { p: 'Żeby zacząć, potrzebujesz dostępu do KSeF. Jak go uzyskać krok po kroku, opisujemy w poradniku [jak zacząć z KSeF](/jak-zaczac-z-ksef), a metody logowania w poradniku [logowanie do KSeF](/logowanie-do-ksef).' },
        ],
      },
      {
        id: 'awarie',
        h2: 'Co, gdy KSeF nie działa',
        blocks: [
          { p: 'System przewiduje tryby na wypadek niedostępności: offline24, tryb offline na czas niedostępności KSeF, tryb awaryjny i awarię całkowitą. Każdy ma własne zasady i terminy dosyłania faktur. Opisujemy je w poradniku [tryb offline w KSeF](/ksef-tryb-offline), a bieżące utrudnienia w poradniku [KSeF nie działa](/ksef-nie-dziala).' },
        ],
      },
    ],
    faqs: [
      { q: 'Co to jest KSeF?', a: 'Krajowy System e-Faktur, ogólnopolski system Ministerstwa Finansów do wystawiania, odbierania i przechowywania faktur ustrukturyzowanych, czyli plików XML w strukturze FA(3).' },
      { q: 'Kto prowadzi KSeF?', a: 'Ministerstwo Finansów. Oficjalne informacje i dokumentacja są na stronie ksef.podatki.gov.pl.' },
      { q: 'Czy KSeF jest obowiązkowy?', a: 'Otrzymywanie faktur przez KSeF dotyczy wszystkich od 1 lutego 2026 r. Wystawianie jest obowiązkowe etapami: od 1 lutego 2026 r. dla firm ze sprzedażą w 2024 r. powyżej 200 mln zł, od 1 kwietnia 2026 r. dla pozostałych, z wyjątkami przejściowymi do końca 2026 r., a od 1 stycznia 2027 r. dla wszystkich.' },
      { q: 'Jak długo faktury są przechowywane w KSeF?', a: 'Przez 10 lat od końca roku wystawienia.' },
      { q: 'Czy za korzystanie z KSeF trzeba płacić?', a: 'Ministerstwo udostępnia bezpłatne narzędzia, takie jak Aplikacja Podatnika KSeF 2.0. Programy do fakturowania firm trzecich mają własne cenniki.' },
      { q: 'Czym różni się faktura ustrukturyzowana od PDF?', a: 'Faktura ustrukturyzowana to plik XML w strukturze FA(3) przyjęty przez KSeF. PDF jest tylko jej wizualizacją, którą można zapisać lub wydrukować.' },
    ],
    sources: [SRC.etapy, SRC.podstawy, SRC.zakres, SRC.numer, SRC.pytania, SRC.aplikacjaPodatnika, SRC.apiDok],
    app: { shot: 'start', from: 0.17, to: 0.44, text: 'Faktury KSeF odbiera faktury z KSeF za Ciebie. Sprawdza system w tle, daje znać, gdy przyjdzie nowa faktura, a na pulpicie pokazuje, co jest do zapłaty.' },
    related: ['ksef-od-kiedy', 'faktura-ustrukturyzowana', 'aplikacja-podatnika-ksef', 'jak-zaczac-z-ksef'],
  },
];

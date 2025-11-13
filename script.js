// DOM Elementlerini Seçme
const questionContainerElement = document.getElementById('quiz-container');
const questionElement = document.getElementById('question-text');
const answerButtonsElement = document.getElementById('answer-buttons');
const nextButton = document.getElementById('next-btn');
const resultsContainerElement = document.getElementById('results-container');
const scoreElement = document.getElementById('score-text');
const restartButton = document.getElementById('restart-btn');

// Soruları ve Cevapları Tanımlama (Çocuk Sağlığı 1. Döngü 1. Grup Sınavı)
const questions = [
  {
    "qNumber": "1",
    "question": "Preterm bir yenidoğanlarda aşağıdaki durumların hangisinde hipokalsemi gelişebilir?",
    "options": [
      "Fototerapi",
      "Subkutan yağ doku nekrozu",
      "Tiazid grubu diüretik kullanımı",
      "A Hipervitaminozu",
      "Dehidratasyon"
    ],
    "correctAnswer": "Fototerapi"
  },
  {
    "qNumber": "2",
    "question": "28 haftalık ve 850 gr ağırlığında doğmuş ve postnatal 36. gününde bulunan bir prematüre bebeğin yapılan değerlendirmesinde: KTA:161 atim/dk SS:56/dk, TA:56/26 mmHg olarak ölçülüyor. Karaciğeri 1 cm ele geliyor, pretibial ve genital ödemi mevcut. Yapılan değerlenmede: Kranial USG: normal, Hb: 6.7 gr/dl BK: 33.000/mm3, trombosit 345.000/mm3, retikülosit: %8.9, BUN:18 mg/dL, Cr: 0.34 mg/dl, alb:2.9 gr/dl, AST: 34 ALT:36, ALP:536, Ca:8.9 mg/dl, P: 5.6 mg/dl olarak ölçülüyor. Bu klinik tablo aşağıdakilerden hangisi ile uyumludur?",
    "options": [
      "E vitamini eksikliği",
      "Kalp yetmezliği",
      "Premature anemisi",
      "Nozokomial sepsis",
      "Premature Osteopenisi"
    ],
    "correctAnswer": "E vitamini eksikliği"
  },
  {
    "qNumber": "3",
    "question": "Doğum travmasına bağlı aşağıdaki durumların hangisinde şok beklenmez?",
    "options": [
      "Sefal hematom",
      "Ciddi ekimoz",
      "Karaciğer rüptürü",
      "Subgaleal kanama",
      "Sürrenal kanama"
    ],
    "correctAnswer": "Sefal hematom"
  },
  {
    "qNumber": "4",
    "question": "33 haftalık ve 800 gram ağırlığında doğan bir bebeğin ağırlık persentili <%10 olarak hesaplanmıştır. Bu bebeğin tanımı için aşağıda verilenlerden hangisi doğrudur? (AGA: Gebelik yaşına uygun ağırlıklı bebek, SGA: Gebelik yaşına göre küçük bebek)",
    "options": [
      "Orta preterm + Aşırı düşük doğum ağırlığı + SGA",
      "Hafif preterm + Düşük doğum ağırlığı + SGA",
      "Geç preterm + Çok düşük doğum ağırlığı + AGA",
      "Ciddi preterm + Aşırı düşük doğum ağırlığı + AGA",
      "Orta preterm + Çok düşük doğum ağırlığı + SGA"
    ],
    "correctAnswer": "Orta preterm + Aşırı düşük doğum ağırlığı + SGA"
  },
  {
    "qNumber": "5",
    "question": "Aşağıdaki onkolojik acillerden hangisi hem tanıda hem de tedaviye bağlı olarak görülebilen onkolojik acillerden biri olabilir?",
    "options": [
      "Tromboembolik olaylar",
      "Vena cava süperior sendromu",
      "İntrakranial basınç artışı",
      "Spinal kord basısı",
      "Veno okluzif hastalık"
    ],
    "correctAnswer": "Tromboembolik olaylar"
  },
  {
    "qNumber": "6",
    "question": "Yaş akciğer hastalığı ve Respiratuar distres sendromu ile ilgili aşağıda verilen bilgilerden hangisi doğrudur? (RDS: Respiratuar distres sendromu, YAH: Yaş akciğer hastalığı)",
    "options": [
      "YAH'da akciğer grafisinde havalanma artışı ve perihiler simetrik infiltrasyonlar görülür",
      "RDS'de semptomların görülmeye başlaması nadiren 24 saate kadar geç olabilir",
      "Oda havası soluyan YAH'nın kan gazlarında orta-ağır hiperkarbi ve hafif hipoksi görülür",
      "RDS en sık sezaryen seksiyo ile doğurtulan düşük doğum ağırlıklı bebeklerde görülür",
      "Böbrek agenezisi var olan bebeklerde doğum sonrasında YAH gelişim riski yüksektir"
    ],
    "correctAnswer": "YAH'da akciğer grafisinde havalanma artışı ve perihiler simetrik infiltrasyonlar görülür"
  },
  {
    "qNumber": "7",
    "question": "Burun kanaması şikayeti ile gelen 3 yaşında kız hasta, 1 hafta önce viral enfeksiyon geçirmiş. Hastanın ara ara burun kanamaları oluyormuş. Bakılan tam kan sayımında Hb 12 gr/dl, beyaz küre 7500/mm3 trombosit 258 000/mm3. Bu hastanın tanısı aşağıdaki tanılardan hangisi olabilir?",
    "options": [
      "Glanzman trombastenisi",
      "Bernard Solier Sendromu",
      "May Hegelin Sendromu",
      "Immun trombositopenik Purpursa",
      "Wiskott aldrich sendromu"
    ],
    "correctAnswer": "Glanzman trombastenisi"
  },
  {
    "qNumber": "8",
    "question": "Doğum odasında bir prematüre yenidoğan bebeğin canlandırılması sürecinde PBV başladınız, 15. Saniyede hastada PBV'nin etkin olmadığını gözlemleyerek MRSOPA'da yer alan düzeltme işlemlerini sırası ile yaptınız ve entübe halde 30 sn etkin PBV uyguladınız. Sonrasında yaptığınız değerlendirmede hastanın solunumunun apneik te olsa var döndüğünü ve KTA'nın 50/dk olduğunu gözlemlediniz. Bu aşamada ilk yapmanız gereken işlemler için aşağıda verilenlerden hangisi doğrudur? (CPAP: Sürekli pozitif hava yolu basıncı, KAH: Kalp atım hızı, PBV: Pozitif basınçlı ventilasyon)",
    "options": [
      "Göğüs kompresyonu + PBV + %100 oksijen",
      "Göğüs kompresyonu + PBV + Surfaktan",
      "Göğüs kompresyonu + CPAP + %30 oksijen",
      "Göğüs kompresyonu + PBV + Adrenalin",
      "Göğüs kompresyonu + CPAP + Adrenalin"
    ],
    "correctAnswer": "Göğüs kompresyonu + PBV + %100 oksijen"
  },
  {
    "qNumber": "9",
    "question": "5 yaşında erkek hasta boyunda şişlik şikayeti ile başvurdu. Şikayetleri bir hafta önce başlamış, 3 gün süren ateşi olmuş. boğaz ağrısı varmış. Fizk muayenesinde submandibuler 2x1 cm mobil, sol submaksiller 1x1.5 cm lenfadenopatisi vardı. Tam kan sayımında beyaz küresi 12500/mm3 Hb 11.5 gr/dl MCV 78 fl, Trombosit 185000/mm3, sedim 5 mm/saat idi.. Bu hastaya aşağıdakilerden hangisinin önerilmesi uygundur?",
    "options": [
      "Tedavi verilmeden klinik takip edilmelidir",
      "Lenf nodundan biyopsi yapılması önerilmelidir",
      "Lökositoz ayırıcı tanısı için kemik iliği aspirasyonu yapılmalıdır",
      "Sitopenisi olduğu için boyun magnetik rezonans çekilmelidir.",
      "Lenfadenopatisinden ince iğne aspirasyon biyopsisi yapılmalıdır"
    ],
    "correctAnswer": "Tedavi verilmeden klinik takip edilmelidir"
  },
  {
    "qNumber": "10",
    "question": "Aşağıda, Doğum odasındaki yenidoğan canlandırması ile ilgili bazı bilgiler verilmiştir, bunlardan hangisi yanlıştır? (CPAP: Sürekli pozitif hava yolu basıncı, GK: Göğüs kompresyonu, KAH: Kalp atım hızı, KDZ: Kapiller geri dolum zamanı, PBV: Pozitif basınçlı ventilasyon).",
    "options": [
      "KAH<60/dk ilk kez saptandığında GK+PBV, 2. kez saptandığında GK+PBV+Atropin yapılır",
      "KAH>100/dk ve solunum var iken, solunum sıkıntısı gelişen bebeğe CPAP uygulanır",
      "Herhangi bir aşamada bebekte solukluk ve KDZ uzaması saptanırsa serum fizyolojik infüze edilir",
      "Gebelik yaşı <32 hafta olan bebekler kurulanmadan steril bir polietilen poşete konulur",
      "GK yapılmakta olan bir bebekte değerlendirme öncesi müdahale süresi 60 saniyedir"
    ],
    "correctAnswer": "KAH<60/dk ilk kez saptandığında GK+PBV, 2. kez saptandığında GK+PBV+Atropin yapılır"
  },
  {
    "qNumber": "11",
    "question": "37 haftalık olarak doğurtulan ve doğum anında canlandırma uygulanan, 10. dakika Apgar sokru 4 olan, göbek kordonundan alınan kan gazlarında pH: 6.9 ve BE: -17 ölçülen, doğum sonrası yapılan muayenesinde hipotoni ve yeni doğan reflekslerinde zayıflık belirlenen ve izleminde konvülsiyon gelişen hasta ile ilgili aşağıda bazı bilgi kümeleri verilmiştir, bunlardan doğru olan işaretleyiniz.\nI. İzleminde beyin kanaması ve beiyn ödemi gelişirse Mannitol tedavisi verilmelidir\nII. Hastada Evre-2 hipoksik iskemik ensefalopati vardır\nIII. Hasta hipotermi tedavisi kriterlerini tam olarak karşılamaktadır\nVI. 10. dakika Apgar skorunun <5 olması perinatal hipoksi için olmazsa olmaz krerdir\nV. Antikonvülsif olarak ilk tercih edilecek ilaç Fenobarbitaldir\nVI. Antikonvülsif olarak ikinci sırada tercih edilecek ilaç Diazepamdır",
    "options": [
      "II, III, V",
      "I, III, V",
      "I, IV, VI",
      "II, IV, VI",
      "III, V, VI"
    ],
    "correctAnswer": "II, III, V"
  },
  {
    "qNumber": "12",
    "question": "Demir eksikliği anemisinde aşağıdaki laboratuvar testlerinden hangisi yanlıştır",
    "options": [
      "eritrosit serbest protoporfirin seviyesi azalmıştır",
      "Ortalama eritrosit hemoglobin konsantrasyonu azalmıştır",
      "Eritrosit dağılım genişliği artmıştır",
      "retikülopeni vardır",
      "Hb A2 miktarı azalmıştır"
    ],
    "correctAnswer": "eritrosit serbest protoporfirin seviyesi azalmıştır"
  },
  {
    "qNumber": "13",
    "question": "aşağıdakilerden hangisi vit-B12 eksikliği için yanlıştır",
    "options": [
      "Vit-B12 nin %80'ni sitoplazmada transkobalamin -II tarafından taşınır",
      "Vit-B12 nin hücre sitoplazmasındaki aktif formu metil kobalamindir",
      "Aç karnına verilen oral siyanokobalaminin %1-5'i mideden pasif difüzyonla emilir",
      "Hipotoni ile gelen süt çocuklarında vit-B12 eksikliği araştırılmalıdır",
      "Yenidoğan ağır vitamin B12 eksikliğinde kan gazlarına bakılmalıdır"
    ],
    "correctAnswer": "Vit-B12 nin %80'ni sitoplazmada transkobalamin -II tarafından taşınır"
  },
  {
    "qNumber": "14",
    "question": "8 yaşında erkek hasta ani bilinç değişikliği, beslenme zorluğu gelişiyor. Nonketotik hipoglisemi ve metabolik alkaloz bulguları ile acil servise başvurdu ise öncelikle hangi kan analizi istenmelidir?",
    "options": [
      "Amonyak",
      "Çok uzun zincirli yağ asidi",
      "Hemoglobin elektroforezi",
      "Genetik analiz",
      "Tandenmass"
    ],
    "correctAnswer": "Amonyak"
  },
  {
    "qNumber": "15",
    "question": "7 aylık hareketlerinde 2 aydır azalma ve destekli/desteksiz dik oturamama, iştahsızlık şikayetleri ile getirilen bir bebek ileri derecede soluk görünüyor. annenin kırmızı et ve diğer hayvansal ürünleri tüketmediği öyküsünden öğreniliyor. Hastada tanıya varmak için isteyeceğiniz tetkiklere ışık tutması açısından aşağıdakilerden hangisini ilk önce dikkate alırsınız?",
    "options": [
      "ortalama eritrosit hacmi (MCV)",
      "retikülosit sayımı",
      "Eritrosit dağılım genişliği (RDW)",
      "Serum LDH seviyesi",
      "Hemoglobin elektroforezi"
    ],
    "correctAnswer": "ortalama eritrosit hacmi (MCV)"
  },
  {
    "qNumber": "16",
    "question": "Aşağıdakilerden hangisi spinal musküler atrofi tip1 için yanlıştır?",
    "options": [
      "Otozomal dominant kalıtılır",
      "En ağır formu tip 4 SMA 'dır ve yürüyemezler",
      "Dilde fasikülasyon- SMA tip 3 için patognomoniktir.",
      "Genetik tanısı mümkündür.",
      "Intratekal tedavi seçeneği ile SMA 'lı hastalar tedavi almaktadır."
    ],
    "correctAnswer": "Otozomal dominant kalıtılır"
  },
  {
    "qNumber": "17",
    "question": "Aşağıdakilerden hangisi doğrudur?",
    "options": [
      "Bağ doku hastalıklarında kıl köküne kanamalar olur",
      "FVIII eksikliğinde yenidoğan döneminde göbekten uzamış kanama olur",
      "Hemofililerde mukoza kanamaları ön plandadır",
      "FXII eksikliğinde ilk klinik bulgu mukozal kanamadır",
      "FXIII eksikliğinde aPTT uzamıştır"
    ],
    "correctAnswer": "Bağ doku hastalıklarında kıl köküne kanamalar olur"
  },
  {
    "qNumber": "18",
    "question": "Denver 2 gelişim testi hangi alanda çocukları ölçer?",
    "options": [
      "Dil gelişimi alanında",
      "Okula başlama becerileri hakkında",
      "Dikkat eksikliği ve hiperaktivite gelişimi alanında",
      "Saldırganlık ve kendine zarar verme alanında Okula başlama becerileri hakkında.. Aileye uyum ve çevreye adaptasyon",
      "Saldırganlık ve kendine zarar verme alanında"
    ],
    "correctAnswer": "Dil gelişimi alanında"
  },
  {
    "qNumber": "19",
    "question": "Aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "0 kan grubu von wille brand hastalarında (vWH) von wille brand faktör (vWF) seviyesi daha yüksektir",
      "Hemofilide kanama zamanı normaldir",
      "tip III vWH'da FVIII seviyesi ölçülemeyecek kadar düşüktür",
      "vWH'larının en sık kanama yeri mukozalardır",
      "Tip-I vWH'larının %70 inde kanama zamanı normaldir"
    ],
    "correctAnswer": "0 kan grubu von wille brand hastalarında (vWH) von wille brand faktör (vWF) seviyesi daha yüksektir"
  },
  {
    "qNumber": "20",
    "question": "Serebral palsi hastalığında şüphelendiğiniz bir çocuğu muayene ediyorsunuz. Hangileri tanınızı güçlendirir?\n1. Derin tendon reflekslerinin canlı olması\n2. Alt ekstremitelerde artmış tonus, spastisite varlığı\n3. Serebral palsili kardeş öyküsü\n4. Bulguların iki yaşından sonra başlamış olması\n5. Hipoksik iskemik ensefalopati öyküsü",
    "options": [
      "1,2,5",
      "1,5,4",
      "2,3,4",
      "1,5,3",
      "3,4,5"
    ],
    "correctAnswer": "1,2,5"
  },
  {
    "qNumber": "21",
    "question": "Santral sinir sistemi gelişimsel bozuklukları ile ilgili hangi ifade doğrudur?",
    "options": [
      "Gebelik düşünüldüğü dönem ve gebelik süresince folik asit alınması nöral tüp defektleri için en koruyucu önlemdir",
      "Chiari malformasyonu spinal kordun işlevsiz olan uç kısmının normalden kalın olması olup tek klinik parmak ucunda yürüme olabilir",
      "Şizensefali, düz beyin dediğimiz normal sulkus ve girus yapısının girinti ve çıkıntılı yapısını kaybetmesidir, epilepsiye çok sık eşlik eder",
      "Meningomiyelosel, sinir dokularının da bulunduğu yapıların bir kese ile fıtıklaştığı görünümdür, böbrek yetmezliğine gidiş önlenemez",
      "Makrosefali baş çevresinin -2SD nin altında olması olarak tanımlanır, en sık nedeni hidrosefalidir"
    ],
    "correctAnswer": "Gebelik düşünüldüğü dönem ve gebelik süresince folik asit alınması nöral tüp defektleri için en koruyucu önlemdir"
  },
  {
    "qNumber": "22",
    "question": "Üç yaşında bir erkek çocuk muayene için polikliniğinize getirildi. Annesinin kucağında içeriye girdi, çevreye ilgisinin iyi olduğunu farkettiniz, yabancıyı algılaması ve sosyal gülümsemesi var. Öz geçmişinde sarılık nedeni ile fototerapi alması dışında özellik yok. Soygeçmişte abisinin doğum sırasında hipoksik kalma nedeni ile nöromotor gelişim geriliğinin olduğunu öğrendiniz. Fizik muayenesinde sağ abdomende 5x6 cm büyüklüğünde cafe au light lekesi gördünüz. Bunun dışında fizik muayenesi noırmaldi. Nöromotor gelişimi sorgularken 20 aylık yürüdüğünü ve hala iki kelimelik cümle kuramadığını öğrendiniz. Nörolojik muayenesinde traksiyona hipotonik yanıtının olduğu, babinski yanıtının bilateral dorsofleksiyon şeklinde olduğunu, derin tendon reflekslerinin canlı olduğunu farkettiniz. Hafif ataksik bir yürüyüşü olduğunu gördünüz, diğer serebellar sistem testlerini yaşından dolayı yapamadınız. Bu hasta ile ilgili anamnez, fizik muayene, nörolojik muayene bilgileri ile alakalı olabilecek hastalık ya da sorun eşleşmelerinden hangisi doğrudur?",
    "options": [
      "Abide de gelişim geriliği tariflenmesi genetik hastalıklar açısından şüphe uyandırabilir",
      "Sağ abdomende gördüğüm cafe au light lekesi doğumsal bir cilt kusurudur, nörolojik bir probleme işaret etmez",
      "Derin tendon reflekslerinin canlı olması periferik hipotonisitenin bulgusu olabilir",
      "Babinski dorsal fleksiyon bu yaş için normal kabul edilir",
      "Ataksik yürümesi ikinci motor nöron etkilenimine işaret edebilir"
    ],
    "correctAnswer": "Abide de gelişim geriliği tariflenmesi genetik hastalıklar açısından şüphe uyandırabilir"
  },
  {
    "qNumber": "23",
    "question": "Hangisi Atopik dermatit tanı kriterleri içinde mutlak bulunması gereken belirtidir?",
    "options": [
      "Kaşıntı",
      "Deride yaygın kuruluk",
      "Aksiller dermatit",
      "Besin dderi testi pozitifliği",
      "Yüksek Total IgE düzeyi"
    ],
    "correctAnswer": "Kaşıntı"
  },
  {
    "qNumber": "24",
    "question": "15 yaşında kız çocuk 5 yıldır, 4-5 ayda bir tekrarlayan, her tekrarında 3 hafta kadar devam eden haftanın 2-3 günü sabah burun akıntısı, hapşırık ve gün içinde burun kaşıntısı şikayetleri tanımlıyor. Şikayetleri hastanın okul başarısını ve devam durumunu etkilemiyor. Hastaya yapılan testler sonrası Allerjik rinit tanısı konuyor. Tanımlanan şikayetleri göre hastanın Allerjik riniti nasıl sınıflandırılır?",
    "options": [
      "Hafif - aralıklı",
      "Hafif - persistan",
      "Orta - aralıklı",
      "Oerat - persistan",
      "Ağır - aralıklı"
    ],
    "correctAnswer": "Hafif - aralıklı"
  },
  {
    "qNumber": "25",
    "question": "Hangisi varsa astım atağının ağır şiddette seyrettiği anlaşılır?",
    "options": [
      "Paradoksal torakoabdominal solunum varlığı",
      "Kısa sözcük gruplarıyla konuşma",
      "SaO2=90",
      "PEF= Beklenenin %45'i",
      "Bütün ekspiryum boyunca vizing duyulması"
    ],
    "correctAnswer": "Paradoksal torakoabdominal solunum varlığı"
  },
  {
    "qNumber": "26",
    "question": "Hangisi çocuklarda kronik ürtikerin en sık etyolojik nedenidir?",
    "options": [
      "İdiopatik",
      "Besinler",
      "Besin katkı maddeleri",
      "Beta-laktam antibiyotikler",
      "Kan ürünleri"
    ],
    "correctAnswer": "İdiopatik"
  },
  {
    "qNumber": "27",
    "question": "Aşağıdakilerden hangisi term yenidoğan için hipokalsemiyi tanımlar?",
    "options": [
      "Serum total kalsiyum <8.0 mg/dl",
      "Serum total kalsiyum <8.5 mg/dl",
      "Serum total kalsiyum <7.5 mg/dl",
      "Serum iyonize kalsiyum <1.4 mmol/L",
      "Serum iyonize kalsiyum <1.5 mmol/L"
    ],
    "correctAnswer": "Serum total kalsiyum <8.0 mg/dl"
  },
  {
    "qNumber": "28",
    "question": "Hangisi astımlı çocuklarda beklenen spirometrik özelliklerden biri değildir?",
    "options": [
      "Azalmış FVC (Zorlu vital kapasite) / FEV1 (1. Saniyedeki zorlu ekspiratuar hacim) oranı",
      "Azalmış FEV1 (1. Saniyedeki zorlu ekspiratuar hacim)",
      "Sabah PEF (Zirve ekspiratuar akım) değerinin akşam değerine göre %20 veya daha fazla azalması",
      "Bronkodilatör sonrası FEV1'de (1. Saniyedeki zorlu ekspiratuar hacim) %12 veya daha fazla artma",
      "Egzersiz ile bronş provokasyon testinde egzersiz sonrası FEV1'de (1. Saniyedeki zorlu ekspiratuar hacim) %15 veya daha fazla azalma olması"
    ],
    "correctAnswer": "Azalmış FVC (Zorlu vital kapasite) / FEV1 (1. Saniyedeki zorlu ekspiratuar hacim) oranı"
  },
  {
    "qNumber": "29",
    "question": "Ergenliğin olmaması ve sırt-bel ağrısı yakınması ile getirilen 17 yaşındaki bir erkek çocuğun fizik muayenesinde; hafif mental retardasyon, boy-sds 2.92, VKİ 80. persantilde, jinekomasti ve vertebral kolonda palpasyonda hafif hassasiyet mevcut, dış genitalye normal erkek fenotipinde ve bilateral testisler 3 ml, pubik kıllanma Tanner evre 3 ile uyumlu, bıyık ve sakal yok, bu hasta için en olası tanı aşağıdakilerden hangisidir?",
    "options": [
      "Klinefelter sendromu",
      "Noonan sendromu",
      "Frasier sendromu",
      "Osteogenezis imperfekta",
      "Bardet-Biedl sendromu"
    ],
    "correctAnswer": "Klinefelter sendromu"
  },
  {
    "qNumber": "30",
    "question": "Adrenalinden beklenen etkinin sağlanamadığı bir anafilaksi olgusunda aşağıdakilerden hangisi bu durumun bir nedeni değildir?",
    "options": [
      "Anafilaksinin besine bağlı olması",
      "Hastanın beta-blokür kullanıyor olması",
      "Hastanın ACE inhibitörü kullanıyor olması",
      "Adrenalinin düşük dozda yapılması",
      "Adrenalinin subkutan yapılması"
    ],
    "correctAnswer": "Anafilaksinin besine bağlı olması"
  },
  {
    "qNumber": "31",
    "question": "Nöbet geçirme yakınması ile getirilen 2 yaşındaki bir erkek çocuğun muayenesinde; el bilekleri geniş, raşitik rosary ve o-bacak deformitesi mevcut. Laboratuvar incelemesinde; serum kalsiyumu 7.1 mg/dl, magnezyum 2.2 mg/dl alkalen fosfataz 555 U/L, fosfat 2.8 mg/dl, parathormon 655 pg/ml 25(OH)D vitamini 32 ng/ml 1,25(OH)2D vitamini 2.2 pg/ml (N 25-100) saptanıyor. El bilek ve diz grafisinde metafizer genişleme ve düzensizlik olan bu çocuk için en olası tanı aşağıdakilerden hangisidir?",
    "options": [
      "D vitamini bağımlı rikets tip 1A",
      "Nutrisyonel rikets",
      "D vitamini bağımlı rikets tip 2A",
      "X'e bağlı dominant hipofosfatemik rikets",
      "Otozomal resesif hipofosfatemik rikets"
    ],
    "correctAnswer": "D vitamini bağımlı rikets tip 1A"
  },
  {
    "qNumber": "32",
    "question": "Serebral venöz sinüs trombozu ile ilişkili olarak aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "İntrakranyal kanamaya neden olmaz.",
      "Enfeksiyon, kafa travması, kullanılan ilaçlar, geçici risk faktörleri arasındadır.",
      "Kalıcı risk faktörleri arasında protrombotik durumlar, Behçet gibi enflamatuar hastalıklar ve maligniteler yer alır.",
      "Geliş semptomları arasında, yeni başlayan şiddetli baş ağrısı, KİBAS (kafa içi basınç artış sendromu) bulguları, bilinç değişikliği olabilir.",
      "Beyindeki enfarkt alanları, belli bir arter dağılımına uymaz."
    ],
    "correctAnswer": "İntrakranyal kanamaya neden olmaz."
  },
  {
    "qNumber": "33",
    "question": "On aylık bir bebek, emeklerken yerde bulduğu bir fıstığı ağzına aldıktan sonra belirgin solunum sıkıntısı gelişiyor. Hastanın bilinci açık durumda, öksüremiyor ve ses çıkaramıyor. Bu hastaya nasıl müdahale edilmelidir?",
    "options": [
      "Sıra ile sırt vuruşu ve göğüs basısı manevraları ile yabancı cisim çıkartılmaya çalışılmalıdır",
      "Parmakla körlemesine ağzının içini sıvazlayarak hızla yabancı cisim çıkarılmalıdır",
      "Bebeği baş aşağı pozisyonda sallayarak yabancı cisim çıkartılmaya çalışılmalıdır",
      "Subdiyafragmatik abdominal Hemlich manevrası ile yabancı cisim çıkartılmaya çalışılmalıdır",
      "Yere supin poziyonda yatırıp hemen ağızdan ağza solunum yapılmalıdır"
    ],
    "correctAnswer": "Sıra ile sırt vuruşu ve göğüs basısı manevraları ile yabancı cisim çıkartılmaya çalışılmalıdır"
  },
  {
    "qNumber": "34",
    "question": "Aşağıdaki hastalık ve bu hastalıkta görülebilecek semptom eşleştirmelerinden hangisi yanlıştır?",
    "options": [
      "Akut dissemine ensefalomiyelit- asendan paralizi",
      "İnme- nöbet",
      "İnme- hemiparezi",
      "Guillain Barre sendromu- yürüyememe",
      "Transvers miyelit- yürüyememe"
    ],
    "correctAnswer": "Akut dissemine ensefalomiyelit- asendan paralizi"
  },
  {
    "qNumber": "35",
    "question": "Karın ağrısı ve kusma yakınması ile getirilen 5 yaşındaki çocuğun muayenesinde orta derecede dehidratasyon, laboratuvarında serum glukoz 392 mg/dl Na 132 mEq/l, potasyum 5.1, HbA1c %11, kan gazında pH 7.14, HCO3 6.7 mmol/l saptanıyor. Bu hasta için aşağıdakilerden hangisi doğrudur?",
    "options": [
      "Hasta orta diyabetik ketoasidoz tablosundadır",
      "Sıvı tedavisi 2750 ml/m2/48 saatlik infüzyon şeklinde başlanır",
      "Hiponatremiye yönelik sodyum defisit tedavisi verilir",
      "Mayisine potasyum eklenmez, 4 saat sonra potasyum kontrolü yapılır",
      "Kristalize insülin 6 saatte bir s.c. 0.5Ü/kg/doz başlanır"
    ],
    "correctAnswer": "Hasta orta diyabetik ketoasidoz tablosundadır"
  },
  {
    "qNumber": "36",
    "question": "Egzersiz intoleransı (kas ağrısı, kas krampları ve miyoglobinüri) ile başvuran bir çocukta retikülositoz ve serum bilirubin düzeyinde artış saptanması durumunda aşağıdakilerden hangisi öncelikle düşünülmelidir?",
    "options": [
      "Glikojen Depo Hastalığı tip VII",
      "Glikojen Depo Hastalığı tip III",
      "Glikojen Depo Hastalığı tip IV",
      "Glikojen Depo Hastalığı tip V",
      "Glikojen Depo Hastalığı tip II"
    ],
    "correctAnswer": "Glikojen Depo Hastalığı tip VII"
  },
  {
    "qNumber": "37",
    "question": "Çocukluk dönemi aşıları için aşağıdaki bilgilerden hangisi yanlıştır?",
    "options": [
      "Hepatit B aşısı; günümüzde rekombinant DNA tekniği ile üretilir, üç doz aşılamadan sonra koruma %85 'dir. Aşılamadan sonra her hastaya antikor düzeyi bakılmalıdır.",
      "BCG aşısı doğumdan itibaren yapılabilir, ancak uygulama kolaylığı, daha az komplikasyon olması ve immünitenin daha kuvvetli gelişmesi için 2 ayı doldurduğunda uygulanmalıdır.",
      "Rota Virus aşısı için; 1. doz en erken yaş 6 hafta, en geç de 14 hafta+ 6 gün de uygulanabilir. Serisinin son dozu en geç yaş 8 aylıkken yapılabilir.",
      "Suçiçeği (varisella) aşısı canlı aşı olup %80-90 koruyucudur. Aşı sonrası hafif seyirli veziküler düküntüler çıkabilir.",
      "Hepatit A aşısında koruyuculuk ilk dozdan sonra %94-100, 2. dozdan sonra %100'dür. Altı yaş altı çocuklara aşılama öncesi serolojik test önerilmemektedir."
    ],
    "correctAnswer": "Hepatit B aşısı; günümüzde rekombinant DNA tekniği ile üretilir, üç doz aşılamadan sonra koruma %85 'dir. Aşılamadan sonra her hastaya antikor düzeyi bakılmalıdır."
  },
  {
    "qNumber": "38",
    "question": "Ensefalopati ve koma nedeni ile başvuran ve hiperamonyemisi saptanan bir bebekte ayırıcı tanı için aşağıdaki tetkiklerden hangisi öncelikle yapılmalıdır?",
    "options": [
      "Kan gazı",
      "İdrar organik asit analizi",
      "Kan aminoasitleri",
      "Kan şekeri",
      "Karnitin-açilkarnitin profili"
    ],
    "correctAnswer": "Kan gazı"
  },
  {
    "qNumber": "39",
    "question": "T.C Sağlık Bakanlığı Ulusal Çocukluk Dönemi Aşılama takvimine göre aşağıdaki bilgilerden hangisi yanlıştır?",
    "options": [
      "Kızamık-Kızamıkçık-Kabakulalak aşısı (KKK); 12. ayda tek doz yapılır.",
      "Hepatit A aşısında uygulama zamanı: 1. doz, 18. ayın sonunda 2. doz, 24. ayın sonunda yapılır.",
      "Ölü (inaktif) poliovirüs aşısı (İPA); 2,4,6. ay ve 18.ay da yapılır. Canlı poliovirüs aşısı (OPA), oral yolla IPV'nın 2 dozu tamamlandıktan sonra 6. ve 18. aylarda 2 doz olarak verilir.",
      "Suçiçeği (varisella) aşısı; 12. ayda tek doz yapılır.",
      "Konjuge pnömokok aşısı (KPA); 2,4,12. aylarda uygulanır"
    ],
    "correctAnswer": "Kızamık-Kızamıkçık-Kabakulalak aşısı (KKK); 12. ayda tek doz yapılır."
  },
  {
    "qNumber": "40",
    "question": "Aşağıdaki boy kısalığı etiyolojilerinden hangisinde kemik yaşı takvim yaşına eşittir?",
    "options": [
      "Ailesel boy kısalığı",
      "Konstitusyonel büyüme ve ergenlik gecikmesi",
      "Konjenital hipotiroidi",
      "Büyüme hormonu eksikliği",
      "Puberte prekoks"
    ],
    "correctAnswer": "Ailesel boy kısalığı"
  },
  {
    "qNumber": "41",
    "question": "Üç aylık erkek hasta gelişme geriliği ve kabızlık şikayetleriyle başvurdu. Fizik muayenede kaba yüz görünümü, guatr ve soğuk cilt mevcuttu. Tanıda aşağıdakilerden hangisini öncelikle düşünürsünüz?",
    "options": [
      "Dishormonogenez",
      "Hipofiz adenomu",
      "Metabolik hastalık",
      "Büyüme hormonu eksikliği",
      "Panhipopituitarizm"
    ],
    "correctAnswer": "Dishormonogenez"
  },
  {
    "qNumber": "42",
    "question": "On yaşında erkek hasta canlı bakış ve çarpıntı şikayetiyle başvurdu. Fizik muayenede ek olarak tremor ve hipertansiyon saptandı, tiroid bezi palpabl idi. Öncelikle hangi ön tanıyı düşünürsünüz?",
    "options": [
      "Graves",
      "Eksojen tiroid hormonu alımı",
      "TSH eksikliği",
      "Tiroid disgenezisi",
      "McCune-Albright sendromu"
    ],
    "correctAnswer": "Graves"
  },
  {
    "qNumber": "43",
    "question": "Aşağıdakilerden hangisi tip 1 diyabette tanı anında öncelikle beklenen semptomlardan değildir?",
    "options": [
      "Büyümede duraksama",
      "Poliüri",
      "Polidipsi",
      "Polifaji",
      "Kilo kaybı"
    ],
    "correctAnswer": "Büyümede duraksama"
  },
  {
    "qNumber": "44",
    "question": "Aşağıdaki hastalık ve döküntü eşleştirmelerinden hangisi yanlıştır?",
    "options": [
      "Roseola infantum- Forcheimer lekesi",
      "Roseola infantum-Nagayama spot",
      "Kızamık- Koplik lekesi",
      "EBV- Gianotti crosti",
      "Kızıl- Pastia çizgileri"
    ],
    "correctAnswer": "Roseola infantum- Forcheimer lekesi"
  },
  {
    "qNumber": "45",
    "question": "7 aylık akut bakteriyel menenjit tanılı bir çocuğun fizik muayenesinde aşağıdakilerden hangisi olamaz?",
    "options": [
      "Ense sertliği",
      "Peteşi",
      "Ateş",
      "Solunum sıkıntısı",
      "İrritabilite"
    ],
    "correctAnswer": "Ense sertliği"
  },
  {
    "qNumber": "46",
    "question": "Aşağıdaki aşılardan hangisinin akut bakteriyel menenjiti önlemede etkisi yoktur?",
    "options": [
      "Su çiçeği aşısı",
      "Konjüge Pnömokok aşısı",
      "Karma aşı",
      "Rekombinant Neisseria meningitidis grup B",
      "Neisseria meningitidis serogrup A, C, W, Y polisakkarit aşı"
    ],
    "correctAnswer": "Su çiçeği aşısı"
  },
  {
    "qNumber": "47",
    "question": "Aşağıdaki bilgilerden hangisi yanlıştır?",
    "options": [
      "Kızamık hastalığı damlacık yolu ile bulaşır.",
      "Kızamıktaki enanteme Koplik lekesi denilmektedir",
      "Kızamık virüsü Paramyxoviridea ailesinden bir RNA virüsüdür",
      "Kızamık enfeksiyonunun bulaştırıcılık süresi döküntü öncesi ve sonrası 4 gündür.",
      "Kızamık enfeksiyonunun inkübasyon süresi 8-12 gündür."
    ],
    "correctAnswer": "Kızamık hastalığı damlacık yolu ile bulaşır."
  },
  {
    "qNumber": "48",
    "question": "Aşağıdakilerden hangisi tekrarlayan akciğer enfeksiyonu nedenleri arasında yer almaz?",
    "options": [
      "Sol persistan vena cava superior",
      "Kistik Fibrozis",
      "Aspirasyon sendromu",
      "Pulmoner Sekestrasyon",
      "Kistik adenomatoid malformasyon"
    ],
    "correctAnswer": "Sol persistan vena cava superior"
  },
  {
    "qNumber": "49",
    "question": "Aşağıdakilerden hangisi ergenliğin başlaması için gonadotropinler üzerindeki inhibitör etkilerin ortadan kalkmasında rol oynayan temel periferik sinyallerden birisidir?",
    "options": [
      "Ghrelin",
      "Dopamin",
      "Nöropeptid Y",
      "GABA",
      "Kortizol"
    ],
    "correctAnswer": "Ghrelin"
  },
  {
    "qNumber": "50",
    "question": "Aşağıdaki genlerden hangisi erkek cinsiyet gelişiminde rol oynar?",
    "options": [
      "SOX9",
      "MCT8",
      "FGF3",
      "WNT4",
      "NKX1"
    ],
    "correctAnswer": "SOX9"
  },
  {
    "qNumber": "51",
    "question": "Acil servise aşırı hırçın, huzursuz halde getirilen 15 yaşında kız olgunun fizik incelemesinde pupillerde midriazis, taşikardi, hipertansiyon ve hiperrefleksisi olduğu tespit edilmiş. Takibinde nöbet geçirmeye de başlayan hastanın bu durumunun sorumlusu aşağıdakilerden hangisi olabilir?",
    "options": [
      "Kokain",
      "Benzodiazepinler",
      "Morfin",
      "Eroin",
      "Barbitüratlar"
    ],
    "correctAnswer": "Kokain"
  },
  {
    "qNumber": "52",
    "question": "Aşağıdakilerden hangisi hipokalsemi bulgularından değildir?",
    "options": [
      "EKG'de kısa QT",
      "Kardiyak kontraktilite bozukluğu",
      "Tetani",
      "Konvülsiyon",
      "Chvostek bulgusu"
    ],
    "correctAnswer": "EKG'de kısa QT"
  },
  {
    "qNumber": "53",
    "question": "Çocukluk çağı baş ağrıları ile ilişkili aşağıdaki ifadelerden hangisinde, beyin görütüleme endikasyonu değildir?",
    "options": [
      "Migren düşünülen bir çocukta",
      "6 yaşından küçük bir çocukta, yeni başlayan şiddetli başağrısında",
      "Oksipital bölgede yoğunlaşan başağrısında",
      "Baş ağrısı ile beraber, nörolojik anormallik saptanan başağrısında",
      "Baş ağrısı ile birlikte, göz dibinde papil stazı olan bir çocukta"
    ],
    "correctAnswer": "Migren düşünülen bir çocukta"
  },
  {
    "qNumber": "54",
    "question": "Febril Konvulzyonla ilişkili aşağıdaki ifadelerden hangisi yanlıştır?",
    "options": [
      "Febril konv, 15 dak dan uzun, fokal veya aynı gün için de nöbet tekrarı durumunda basit febril konvulzyon olarak adlandırılır",
      "Antiepilepik tedavi, özellikle keppra febril konvulzyonlarda, eğer tedavi verilecekse tercih edilen bir ilaçtır",
      "Febril konvuzlyon, en sık üst solunum yolu enfeksiyonu sırasında, özellikle HH6 sırasında görülebilir",
      "Febril konvulzyona bağlı status epileptikus görülebilir, ve status epileptikusların sık nedenlerinden biridir.",
      "Febril konvuzyonlarda, aile epilepsi olması, nöbetin fokal olması, mental motor gelişim geriliği olması, ileride olası epilepsi gelişim riskini artırır."
    ],
    "correctAnswer": "Febril konv, 15 dak dan uzun, fokal veya aynı gün için de nöbet tekrarı durumunda basit febril konvulzyon olarak adlandırılır"
  },
  {
    "qNumber": "55",
    "question": "Febril Konvulzyonla ile ilişkili aşağıdaki ifadelerden hangisi doğrudur?",
    "options": [
      "Febril nöbetler, Temporal lop epilepsi (mezial temporal skleroza bağlı) epilepsi ile İlişkilidir",
      "Uzamış febril nöbetlere sahip çocukların, rolandik epilepsi gelişimi açısından dikkatli olunmalıdır",
      "Ateşli haldeki nöbet, jeneralize nöbet şeklindedir",
      "Nöbet sırasında, menenjitin varlığı, hastanın febril konvulziyon tanısını dışlamaz",
      "İki yaşından küçük çocukların febril konvulzyon geçirmişi, febril nöbet tekrarı açısından risk faktörüdür"
    ],
    "correctAnswer": "Febril nöbetler, Temporal lop epilepsi (mezial temporal skleroza bağlı) epilepsi ile İlişkilidir"
  },
  {
    "qNumber": "56",
    "question": "Huzursuzluk yakınmasıyla gelen 2 aylık bir bebekte ayırıcı tanıda aşağıdakilerden hangisi/hangileri düşünülmelidir?\n1-İnfantil kolik\n2-İdrar yolu enfeksiyonu\n3-Çocuk istismarı\n4-Anal fissür\n5-Diş çıkarma\n6-İnek sütü protein alerjisi",
    "options": [
      "1,2,3,4 ve 6",
      "sadece 1",
      "hepsi",
      "hiçbiri",
      "2,3,4 ve 6"
    ],
    "correctAnswer": "1,2,3,4 ve 6"
  },
  {
    "qNumber": "57",
    "question": "2 gündür günde 6 kez bol sulu, mukussuz, kan içermeyen ishal yakınmasıyla gelen 5 yaşında hastanın kusma yakınması nedeniyle beslenmesinin iyi olmadığı öğrenildi, karın muayenesinde bir anormallik saptanmayan hastanın tedavisiyle ilgili hangisi doğru değildir?",
    "options": [
      "Hastanın ishalini azaltmak için domperidon verilebilir",
      "Kusma yakınması olan hastaya antiemetik (ondansetron) verilebilir",
      "Hastanın idrar çıkışının 2 ml/kg/ saat olması normal kabul edilir",
      "Hastanın belirgin taşikardisi, idrar çıkımında azalma ve hipotansiyonu varsa, 20 ml/kg Serum Fizyolojik iv hızlı verilmelidir",
      "Hastanın gaita tetkiklerinin yapılması gerekli değildir"
    ],
    "correctAnswer": "Hastanın ishalini azaltmak için domperidon verilebilir"
  },
  {
    "qNumber": "58",
    "question": "8 yaşında şiddetli karın travması sonrası ateşi olmayan taşikardisi, takipnesi olan santral nabzı zayıf, kapiller dolum zamanı 2 saniyenin üzerinde olan hipotansif çocuk hastada öncelikle hangi şok tipi düşünülür?",
    "options": [
      "Hipovolemik Şok",
      "Kardiyojenik şok",
      "Septik şok",
      "Anaflaktik şok",
      "Nörojenik şok"
    ],
    "correctAnswer": "Hipovolemik Şok"
  },
  {
    "qNumber": "59",
    "question": "Oral Rehidratasyon Sıvısı (ORS) ile ilgili aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "İshalli hastada Peristaltik hareketlerin artmasını sağlar ve ishal süresinin uzamasına neden olur",
      "Hastada şok belirtileri varsa ORS yerine parenteral tedavi tercih edilmelidir",
      "İshalli dehidrate hastada kalori kaybını azaltır",
      "Hafif-orta derece dehidrate olan çocukların çoğu oral rehidratasyonla başarıyla düzeltilebilir",
      "ORS tedavisi ucuzdur ve uygulanması için girişimsel işleme gerek yoktur"
    ],
    "correctAnswer": "İshalli hastada Peristaltik hareketlerin artmasını sağlar ve ishal süresinin uzamasına neden olur"
  },
  {
    "qNumber": "60",
    "question": "Aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "Aplastik aneminin ilk bulgusu hepatosplenomegali olabilir",
      "Maligniteler de hepatosplenomegali beklenen bir bulgudur",
      "İmmun trombositopenik purpurada genellikle hepatosplenomegali görülmez",
      "EBV virüsü hepatosplenomegali ve sitopeni ile başvurduğu için maligniteler ile karışabilir",
      "Hemafagositik lenfohistiyozda (HLH), splenomegali beklenen bir bulgudur"
    ],
    "correctAnswer": "Aplastik aneminin ilk bulgusu hepatosplenomegali olabilir"
  },
  {
    "qNumber": "61",
    "question": "Aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "Enfeksiyonlar lökositoz ve trombositoza neden oldukları için, sitopeni nedenleri arasında yer almazlar",
      "Antibiyotik kullanımı kazanılmış sitopeni nedenleri arasında yer alır",
      "Romatolojik hastalıklar kazanılmış sitopeni nedenleri arasında yer alır",
      "Sitopenilerin ayırıcı tanısında maliniteler yer alır",
      "Ağır B 12 eksikliği pansitopeni yapabilir"
    ],
    "correctAnswer": "Enfeksiyonlar lökositoz ve trombositoza neden oldukları için, sitopeni nedenleri arasında yer almazlar"
  },
  {
    "qNumber": "62",
    "question": "Çocukluk çağı kanserleri için hangisi yanlıştır",
    "options": [
      "Çocukluk çağı kanserlerinde erken evre ile geç evre arasında tedavi açısından farklılık yoktur",
      "Muayene çok dikkatli yapılmalı, evre ilerlemeden teşhis koyulabilmelidir",
      "Çocukluk çağı kanserleri sonrası uzun yaşam süresi düşünülmeli, en az toksik kemoterapi ajanlarının verilebileceği erken evrede hastalık teşhis edilmeye çalışılmalıdır.",
      "Palyatif bakımda amaç, hastanın ağrı ve diğer semptomlarının giderilmesidir",
      "Kanser hastalarında kullanılan ondansetron en etkili antiemetiklerdendir"
    ],
    "correctAnswer": "Çocukluk çağı kanserlerinde erken evre ile geç evre arasında tedavi açısından farklılık yoktur"
  },
  {
    "qNumber": "63",
    "question": "Aşağıdaki bulgulardan hangisi immun yetmezlik düşündürmez?",
    "options": [
      "Kreşe giden 4 yaşında erkek çocukta yılda 6 defa olan ÜSYE",
      "Tedaviye yanıtsız atipik yerleşimli egzema",
      "Yılda 3-4 kez tekrarlayan pnömoni ve otit atakları",
      "Anne baba arasında akrabalık olması, kardeş ölümü varlığı",
      "1 aylıkken başlayan kronik ishal"
    ],
    "correctAnswer": "Kreşe giden 4 yaşında erkek çocukta yılda 6 defa olan ÜSYE"
  },
  {
    "qNumber": "64",
    "question": "6 aylık ateşli ve genel durumu kötü olan bir bebeğin fizik incelemesinde ateş odağı saptayamadınız. Hangisini yapmanız uygun değildir?",
    "options": [
      "İdrar torbası takarak idrar elde etmek ve bu idrarın kültürünü ve tahlilini değerlendirmek",
      "Lomber ponksiyon yapmak. Beyin omurilik sıvısını mikrobiyolojik ve biyokimyasal olarak incelemek",
      "Gerekli tüm kültürleri hızlıca alarak sonuçlanmasını beklemeden intravenöz antibiyotik başlamak",
      "Kan kültürü almak",
      "Tam kan sayımı, sedimentasyon, CRP, prokalsitonin gibi akut faz reaktanlarını değerlendirmek, tüketim koagülopatisi yönünden PT/aPTT değerlerini çalışmak"
    ],
    "correctAnswer": "İdrar torbası takarak idrar elde etmek ve bu idrarın kültürünü ve tahlilini değerlendirmek"
  },
  {
    "qNumber": "65",
    "question": "Evre-3A kronik böbrek hastalığı olan çocukta hangisi uygun değildir?",
    "options": [
      "Transplantasyon hazırlıklarına başlamak",
      "Mutlak endikasyonu olmayan veya başka bir yöntemle değiştirilebilecek olan intravenöz radyokontrastlı madde enjeksiyonu gerektiren tetkiklerden kaçınmak",
      "Dehidratasyonun engellenmesi, yeterli sıvı alımının teşvik edilmesi, dehidratasyon tehlikesi olan kusma ishal vb gibi durumlarda gerektiğinde intravenöz sıvı replasmanı yapılması",
      "Nonsteroid antiinflamatuvar ilaçlardan mümkün olduğunca kaçınılması, ateş düşürücü amaçla tercih edilmemesi",
      "Hipertansiyon, albuminüri gibi olası komplikasyonların saptanması yönünden yakın izlem ve gerektiğinde tedavi başlanması"
    ],
    "correctAnswer": "Transplantasyon hazırlıklarına başlamak"
  },
  {
    "qNumber": "66",
    "question": "Vücudunda şişlik ile başvuran, ağır proteinüri ve hipoalbuminemi saptadığınız 4 yaşında erkek hastayı; aşağıdakilerden hangisinin varlığında minimal lezyon hastalığı dışında bir etyolojik neden düşünerek ileri tetkik için sevk etmeniz gerekmez?",
    "options": [
      "İdrarda hyalen silendir veya oval yağ cisimciği görülmesi",
      "Serum kreatinin düzeyi yüksek",
      "Kompleman C3 düşük",
      "Evre-3 hipertansiyon",
      "Makroskopik hematüri"
    ],
    "correctAnswer": "İdrarda hyalen silendir veya oval yağ cisimciği görülmesi"
  },
  {
    "qNumber": "67",
    "question": "İshal, kusma ve idrar çıkarmama yakınması ile getirilen 9 aylık 8kg, genel durumu kötü kan basıncı düşük, nabzı filiform taşikardik, kapiller geri dolum zamanı uzamış, vücut ısısı 38C cilt turgoru azalmış, fontaneli ve göz küreleri çökük, ağız mukozası kuru bir bebekte İLK tercihiniz aşağıdakilerden hangisidir?",
    "options": [
      "Derhal damar yolunu açarım ve 160ml %0.9 NaCl intravenöz infüzyonla veririm",
      "Sepsis, septik şok düşünerek geniş spektrumlu antibiyotik başlarım",
      "Kan basıncını düzeltmek ve dolaşımı sağlamak için pozitif inotrop başlarım",
      "Taşikardiyi düzeltmek için beta bloker veririm.",
      "Ateşi düşürmek için soğuk uygularım ve intravenöz parasetemol veririm."
    ],
    "correctAnswer": "Derhal damar yolunu açarım ve 160ml %0.9 NaCl intravenöz infüzyonla veririm"
  },
  {
    "qNumber": "68",
    "question": "Akut gastroenterit için aşağıdaki ifadelerden hangisi yanlıştır?",
    "options": [
      "Rotavirus yiyecek ve içeceklerden geçer, besin zehirlenmesini taklit eder.",
      "Ağır dehidratasyon varsa ilk yapılması gereken SF yüklemedir.",
      "Antiemetik olarak ondansetron kullanılabilinir.",
      "Tedavide antimotilitiklerin yeri yoktur.",
      "Antiviral tedaviler rutinde kullanılmaz."
    ],
    "correctAnswer": "Rotavirus yiyecek ve içeceklerden geçer, besin zehirlenmesini taklit eder."
  },
  {
    "qNumber": "69",
    "question": "Aşağıdaki kronik ishal nedenlerinden hangisi yenidoğan döneminde görülmez?",
    "options": [
      "Çölyak hastalığı",
      "Alerjik proktokolit",
      "Disakkaridaz eksikliği",
      "Kistik fibrozis",
      "İntestinal lenfekjiektazi"
    ],
    "correctAnswer": "Çölyak hastalığı"
  },
  {
    "qNumber": "70",
    "question": "Aşağıdakilerden hangisi Wilson hastalığında görülmez?",
    "options": [
      "Hiperparatiroidizm",
      "Coombs (-) hemolitik anemi",
      "Kayser Fleisher halkası",
      "Osteopeni",
      "Kardiyomyopati"
    ],
    "correctAnswer": "Hiperparatiroidizm"
  },
  {
    "qNumber": "71",
    "question": "Aşağıdakilerden hangisi sistemik lupus eritematozusta görülen klinik bulgudur?",
    "options": [
      "Soğuk ortamda ellerde morarma",
      "Tırnaklarda distrofik değişiklikler",
      "Saçlarda kalınlaşma ve kolay kırılma",
      "Kulaklarda düşüklük",
      "Aksiller çillenme"
    ],
    "correctAnswer": "Soğuk ortamda ellerde morarma"
  },
  {
    "qNumber": "72",
    "question": "Aşağıda sistemik başlangıçlı jüvenil idyopatik artritte görülen klinik bulgular sıralanmıştır. Yanlışı işaretleyiniz?",
    "options": [
      "Kulak arkasında döküntü",
      "Eklemlerde şişlik",
      "Eklemlerde hareket kısıtlılığı",
      "Ateş",
      "Hepatosplenomegali"
    ],
    "correctAnswer": "Kulak arkasında döküntü"
  },
  {
    "qNumber": "73",
    "question": "Aşağıdaki elektrolit bozukluklarından hangisine bağlı poliüri görülebilir?",
    "options": [
      "Hiperkalsemi",
      "Hipomagneziüri",
      "Hipermagnezemi",
      "Hipokloremi",
      "Hipokalsemi"
    ],
    "correctAnswer": "Hiperkalsemi"
  },
  {
    "qNumber": "74",
    "question": "Metabolik asidozda ve kan gazında bikarbonat değeri 7 mmol/L olan 10 kg ağırlığındaki hastaya verilmesi gereken bikarbonat miktarı aşağıdakilerden hangisidir?",
    "options": [
      "30 mmol",
      "25 mEq",
      "22 mg",
      "12 gr",
      "12 mmol"
    ],
    "correctAnswer": "30 mmol"
  },
  {
    "qNumber": "75",
    "question": "Aşağıdakilerden hangisi akut postenfeksiyöz glomerülonefritte görülen hipertansiyonda tercih edilir?",
    "options": [
      "Furosemid",
      "Sodyum nitroprussid",
      "Doksazosin",
      "Tiyazid grubu diüretikler",
      "Anjiotensin dönüştürücü enzim inhibitörleri"
    ],
    "correctAnswer": "Furosemid"
  },
  {
    "qNumber": "76",
    "question": "Aşağıdakilerden hangisi/hangileri ileride hipertansiyon gelişme riski yönünden yakından izlenmelidir?\nI. Umblikal arter kateterizasyon öyküsü olmak\nII. Yoğun Bakım Ünitesinde nazogastrik sonda takılmış olmak\nIII. Düşük doğum ağırlıklı bebek\nIV. Neonatal pnömoni geçirenler",
    "options": [
      "Yalnız I ve III",
      "Yalnız I, II ve III",
      "Yalnız I, III ve IV",
      "I, II, III ve IV",
      "Yalnız I, II ve IV"
    ],
    "correctAnswer": "Yalnız I ve III"
  },
  {
    "qNumber": "77",
    "question": "Aşağıdakilerden hangisi TNF reseptör ilişkili periyodik sendrom (TRAPS)'da görülen klinik bulgudur?",
    "options": [
      "Üç hafta süren yüksek ateş",
      "Sensörinöral tip işitme kaybı",
      "Püstüler lezyonlar",
      "Ellerde morarma",
      "Yineleyen aseptik menenjit"
    ],
    "correctAnswer": "Üç hafta süren yüksek ateş"
  },
  {
    "qNumber": "78",
    "question": "Aşağıda antihipertansif ilaçlar ve görülebilen yan etkileri eşleştirilmiştir. Doğru şıkkı işaretleyiniz.\nI. Anjiotensin dönüştürücü enzim inhibitörleri - Kanda magnezyum düzeyinde artış\nII. Kalsiyum kanal blokörleri - Hematokrit düzeyinde artış\nIII. Anjiotensin dönüştürücü enzim inhibitörleri - Kanda potasyum düzeyinde artış",
    "options": [
      "Yalnız III doğru",
      "Yalnız II ve III doğru",
      "Yalnız I ve III doğru",
      "I, II ve III doğru",
      "Yalnız I ve Il doğru"
    ],
    "correctAnswer": "Yalnız III doğru"
  },
  {
    "qNumber": "79",
    "question": "Aşağıdakilerden hangisi immünglobülin A vaskülitinde görülen laboratuvar bulgusudur?\nI. Dışkıda gizli kan pozitiflği\nII. Antinötrofil sitoplazmik antikor pozitifliği\nIII. Nefrotik düzeyde proteinüri",
    "options": [
      "Yalnız I ve III",
      "Yalnız I ve II",
      "Yalnız I",
      "Yalnız III",
      "I, II ve III"
    ],
    "correctAnswer": "Yalnız I ve III"
  },
  {
    "qNumber": "80",
    "question": "Eritema nodozumun görüldüğü hastalıklar aşağıdakilerden hangisidir?\n1. Streptokok enfeksiyonu\nII. Behçet Hastalığı\nIII. İnflamatuvar barsak hastalığı",
    "options": [
      "I, II ve III doğru",
      "Yalnız III doğru",
      "Yalnız II doğru",
      "Yalnız I ve II doğru",
      "Yalnız I ve III doğru"
    ],
    "correctAnswer": "I, II ve III doğru"
  },
  {
    "qNumber": "81",
    "question": "Aşağıda çocukluk çağında görülen vaskülitler ile klinik bulguları eşleştirilmiştir. Yanlışı işaretleyiniz?",
    "options": [
      "İmmünglobülin A vasküliti - Doku kaybına neden olan derin deri değişiklikleri",
      "Poliarteritis nodoza - Makroskobik hematüri",
      "Eozinofilik granülomatöz polianjiitis - Astım",
      "Granülomatöz polianjiitis - Laringotrakeobronşit",
      "İzole kutanöz lökositoklastik vaskülit - Ele gelen purpura"
    ],
    "correctAnswer": "İmmünglobülin A vasküliti - Doku kaybına neden olan derin deri değişiklikleri"
  },
  {
    "qNumber": "82",
    "question": "Atriyal septal defektler için aşağıdaki ifadelerden hangisi yanlıştır?",
    "options": [
      "Eşlik eden patoloji yoksa akım yönü sağdan sola doğrudur",
      "Özellikle sekundum tip tip atriyal septal defektler, izlemde kendiliğinden kapanabilir",
      "İkinci kalp sesine sabit çiftleşme duyulabilir",
      "Pulmoner odakta sistolik ejeksiyon üfürümü duyulabilir",
      "Kalbin sağ boşluklarında büyüme beklenebilir"
    ],
    "correctAnswer": "Eşlik eden patoloji yoksa akım yönü sağdan sola doğrudur"
  },
  {
    "qNumber": "83",
    "question": "Aşağıdaki patolojilerden hangisinde, izlemde pulmoner vasküler hastalık (Eisenmenger sendromu) gelişmesi beklenmez?",
    "options": [
      "Fallot tetralojisi",
      "Ventriküler septal defekt",
      "Atriyoventriküler septal defekt",
      "Atriyal septal defekt",
      "Patent duktus arteriyozus"
    ],
    "correctAnswer": "Fallot tetralojisi"
  },
  {
    "qNumber": "84",
    "question": "On sekizinci gebelik haftasında yapılan fetal ekokardiyografide aşağıdaki patolojilerden hangisinin saptanması durumunda, fetusta Down sendromu olasılığının yüksek olduğu yönünde ailenin uyarılması gerekir?",
    "options": [
      "Atriyoventriküler septal defekt",
      "Atriyal septal defekt",
      "Total anormal pulmoner venöz dönüş anomalisi",
      "Fallot tetralojisi",
      "Turunkus arteriyozus"
    ],
    "correctAnswer": "Atriyoventriküler septal defekt"
  },
  {
    "qNumber": "85",
    "question": "Altı aylık çocuk hipersiyanotik spell geçirerek getirildi. Muayenesinde siyanoz ve çomak parmak saptanan hastanın telekardiyogramında tahta pabuç görünümü vardı. Elektrokardiyografide sağ aks deviasyonu ve sağ ventrikül hipertrofisi bulguları olan hastada ağırlıklı tanınız nedir?",
    "options": [
      "Fallot tetralojisi",
      "Büyük arter transpozisyonu",
      "Triküspit kapağın Ebstein anomalisi",
      "Total anormal pulmoner venöz dönüş anomalisi",
      "Turunkus arteriyozus"
    ],
    "correctAnswer": "Fallot tetralojisi"
  },
  {
    "qNumber": "86",
    "question": "İntrauterin gelişme geriliği olan bebeklerde aşağıdaki fizik muayene bulgularından hangisinin görülmesi beklenmez?",
    "options": [
      "Verniks kazeozada artma",
      "Kulak kıkırdağında tam olgunlaşmama durumu",
      "Yüzün yaşlı adam görünümünde olması",
      "Göbek kordonunun zayıf, ince görünümde olması",
      "Subkutan yağ dokusunda azalma"
    ],
    "correctAnswer": "Verniks kazeozada artma"
  },
  {
    "qNumber": "87",
    "question": "Aşağıdaki maternal enfeksiyonlardan hangisi bebekte konjuktivit, sepsis ve menenjite neden olur?",
    "options": [
      "Neisseria gonorrhoeae",
      "Candida albicans",
      "Chlamydia trachomatis",
      "Mycobacterium tuberculosis",
      "Syphilis"
    ],
    "correctAnswer": "Neisseria gonorrhoeae"
  },
  {
    "qNumber": "88",
    "question": "KOROZİV İNTOKSİKASYONU NEDENİYLE ENDOSKOPI YAPILIP 3A ÖZEFAGUS VE MİDE ÇIKIŞINDA YANIK TESPİT EDİLEN HASTADA UZUN DÖNEMDE BEKLENEN OLASI KOMPLİKASYONLAR NELERDİR?",
    "options": [
      "HEPSİ",
      "ÖZEFAGUS STRİKTÜRÜ",
      "GASTROÖZEFAGEAL REFLÜ",
      "MALİĞNENSİ",
      "MİDE ÇIKIŞNDA DARLIK"
    ],
    "correctAnswer": "HEPSİ"
  },
  {
    "qNumber": "89",
    "question": "Hangi şıkta ki patoloji doğumsal barsak tıkanıklığı nedeni değildir?",
    "options": [
      "İnvajinasyon",
      "İntestinal Malrotasyon",
      "Anüler Pankreas",
      "Duedenal Atrezi",
      "Hirschsprung Hastalığı"
    ],
    "correctAnswer": "İnvajinasyon"
  },
  {
    "qNumber": "90",
    "question": "Dokuz aylık bir bebek aralıklı ağlama atakları, kanlı mukuslu gaita çıkarma ve konfüze görüntüde kliniğe başvuruyor. Bu hastada en olası tanıya yönelik hangi radyolojik tetkik öncelikli olarak istenmelidir?",
    "options": [
      "USG",
      "CT",
      "MR",
      "Sintigrafi",
      "Lomber ponksiyon"
    ],
    "correctAnswer": "USG"
  },
  {
    "qNumber": "91",
    "question": "Karın ağrısı şikayeti ile gelen 8 yaşındaki bir çocukta aşağıdaki tanılardan hangisi öncelikle düşünülmez?",
    "options": [
      "Nekrotizan enterokolit",
      "Mezenter lenfadenit",
      "Apandisit",
      "İdrar yolu enfeksiyonu",
      "Kolelitiazis"
    ],
    "correctAnswer": "Nekrotizan enterokolit"
  },
  {
    "qNumber": "92",
    "question": "İki yaşındaki bir çocuk acile aynı gün başalayan ağrısız vişne çürüğü renginde alt GİS kanaması ile getiriliyor. Hb 6 mg/dl olan çocukta en olası tanı ve en uygun tedavi yaklaşımı hangisi olmalıdır?",
    "options": [
      "Meckel Divertikülü- Elektif ameliyat",
      "Polipozis - Polipektomi",
      "İnvaginasyon- Baryumlu redüksiyon",
      "Meckel Divertikülü- Acil ameliyat",
      "İnvaginasyon- Acil Ameliyet"
    ],
    "correctAnswer": "Meckel Divertikülü- Elektif ameliyat"
  },
  {
    "qNumber": "93",
    "question": "Preadölesan bir kız çocuğunda vajinal kanama varlığında hangisi öncelikle düşünülmez?",
    "options": [
      "K vitamini eksikliği",
      "Genital Travma",
      "Çocuk İstismarı",
      "Yabancı Cisim",
      "Enfeksiyöz Vajinit (Shigella)"
    ],
    "correctAnswer": "K vitamini eksikliği"
  },
  {
    "qNumber": "94",
    "question": "Çocuklarda en önemli acil cerrahi gerektiren akut skrotum tablosu hangisidir?",
    "options": [
      "Testis torsiyonu",
      "Epididimit",
      "Varikosel",
      "İnkarsere kasık fıtığı",
      "Apendiks testis torsiyonu"
    ],
    "correctAnswer": "Testis torsiyonu"
  },
  {
    "qNumber": "95",
    "question": "Bir aylık bebekte boynun sol tarafında ele gelen 2x1cm'lik sert kitle mevcuttur. Çocuk sürekli karşı tarafa bakmak istemektedir. Tanı ve tedaviniz nasıl olmalıdır?",
    "options": [
      "Tortikollis, boyun egzersizleri ile izlem",
      "Brakial kleft artığı, 1 yaşında cerrahi",
      "Dermoid kist, elektif koşullarda eksizyon",
      "Tiroglossal kist, 1 yaşında cerrahi",
      "Servikal nöroblastom, cerrahi eksizyon"
    ],
    "correctAnswer": "Tortikollis, boyun egzersizleri ile izlem"
  },
  {
    "qNumber": "96",
    "question": "I. Daha önce intihar girişiminde bulunmak\nII. Tek çocuk olmak\nIII. Madde kullanıyor olmak\nIV. Panik bozukluğunun olması\nV. Ailede depresyon öyküsünün olması\nİntihar girişiminde bulunmuş çocuk ve ergenlerde yukarıdakilerden hangisi/hangileri intihar davranışının tekrarlanması açısından risk faktörleri arasında yer alır?",
    "options": [
      "Yalnız I, III, IV, V",
      "Yalnız I, II, II, V",
      "Yalnız I, III, V",
      "Yalnız III, IV, V",
      "Hepsi"
    ],
    "correctAnswer": "Yalnız I, III, IV, V"
  },
  {
    "qNumber": "97",
    "question": "Enkoprezisle ilgili olarak aşağıdaki ifadelerden hangisi doğrudur?",
    "options": [
      "Kabızlık enkoprezise sıklıkla eşlik eder ve anamnezde sorgulanmalıdır.",
      "Dışkı kaçırma davranışı en az 3 ay boyunca haftada en az 1 kez görülür.",
      "Tanı konulabilmesi için kronolojik yaş en az 5 olmalıdır.",
      "Dışkı kaçırma davranışı istemsiz bir şekilde olmalıdır.",
      "Enkoprezis cinsel istismarın özgün bir göstergesidir."
    ],
    "correctAnswer": "Kabızlık enkoprezise sıklıkla eşlik eder ve anamnezde sorgulanmalıdır."
  },
  {
    "qNumber": "98",
    "question": "Direkt grafide görülen kırık hangisidir?",
    "options": [
      "Yaş ağaç kırığı",
      "Torus kırığı",
      "Spiral kırık",
      "İmpakte kırık",
      "Parçalı kırık"
    ],
    "correctAnswer": "Yaş ağaç kırığı"
  },
  {
    "qNumber": "99",
    "question": "Aşağıdakilerden hangisi pediatrik akciğer grafisi için yanlıştır?",
    "options": [
      "5 yaşına kadar trakeanın sola doğru deviasyon göstermesi normaldir.",
      "Yenidoğanda kardiyotorasik oranın üst sınırı %65'tir.",
      "Hiler vasküler konturlar erişkindeki gibi belirgin değildir.",
      "Anterior bileşke çizgisi izlenmez.",
      "Timus gölgesi nedeni ile aorta ve ana pulmoner arteri seçmek zordur."
    ],
    "correctAnswer": "5 yaşına kadar trakeanın sola doğru deviasyon göstermesi normaldir."
  },
  {
    "qNumber": "100",
    "question": "Aşağıdakilerden hangisinde ateşin eşlik ettiği hastalık ile klinik bulgular doğru eşleştirilmiştir?",
    "options": [
      "En az beş gün süren ateş - Kawasaki Hastalığı",
      "En az bir hafta süren ateş - Sistemik jüvenil idyopatik artrit",
      "Yedi gün süren ateş - Ailesel soğuk otoinflamatuvar sendrom",
      "Altı gün süren ateş - Oligoartiküler jüvenil idyopatik artrit",
      "3-6 saat süren ateş - Periyodik ateş, adenit, farenjit aftöz ülser (PFAPA) sendromu"
    ],
    "correctAnswer": "En az beş gün süren ateş - Kawasaki Hastalığı"
  }
];


// --- Test Mantığı ---
// (Bir öncekiyle aynı, değişiklik yok)

let currentQuestionIndex = 0;
let score = 0;
let shuffledQuestions = [];

// Testi başlatan fonksiyon
function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    questionContainerElement.classList.remove('hide');
    resultsContainerElement.classList.add('hide');
    nextButton.classList.add('hide');
    
    // Soruları ve her sorunun seçeneğini karıştır
    shuffledQuestions = [...questions].sort(() => Math.random() - 0.5);
    shuffledQuestions.forEach(q => {
        // Seçenekleri karıştır
        q.options.sort(() => Math.random() - 0.5);
    });
    
    showQuestion(shuffledQuestions[currentQuestionIndex]);
}

// Soruyu ekrana getiren fonksiyon
function showQuestion(question) {
    resetState();
    
    // Soru numarasını, toplam soru sayısını ve soru metnini göster
    questionElement.innerHTML = `<strong>Soru ${currentQuestionIndex + 1} / ${questions.length} (Orijinal No: ${question.qNumber}):</strong><br>${question.question.replace(/\n/g, '<br>')}`;
    
    // Karıştırılmış seçenekler için buton oluştur
    question.options.forEach(optionText => {
        const button = document.createElement('button');
        button.innerText = optionText;
        button.classList.add('btn');
        button.addEventListener('click', () => selectAnswer(button, optionText, question.correctAnswer));
        answerButtonsElement.appendChild(button);
    });
}

// Bir önceki sorunun durumunu sıfırlayan fonksiyon
function resetState() {
    nextButton.classList.add('hide');
    while (answerButtonsElement.firstChild) {
        answerButtonsElement.removeChild(answerButtonsElement.firstChild);
    }
}

// Cevap seçildiğinde çalışan fonksiyon
function selectAnswer(selectedButton, selectedAnswer, correctAnswer) {
    // Tüm butonları devre dışı bırak
    Array.from(answerButtonsElement.children).forEach(button => {
        button.disabled = true;
        // Doğru cevabı yeşil yap
        if (button.innerText === correctAnswer) {
            button.classList.add('correct');
        }
    });

    // Seçilen cevap yanlışsa kırmızı yap
    if (selectedAnswer !== correctAnswer) {
        selectedButton.classList.add('incorrect');
    } else {
        // Doğruysa skoru artır
        score++;
    }

    // "Sonraki Soru" butonunu göster
    if (shuffledQuestions.length > currentQuestionIndex + 1) {
        nextButton.innerText = `Sonraki Soru (${currentQuestionIndex + 2} / ${questions.length})`;
        nextButton.classList.remove('hide');
    } else {
        // Test bittiyse sonuçları göster
        showResults();
    }
}

// Sonuçları gösteren fonksiyon
function showResults() {
    questionContainerElement.classList.add('hide');
    resultsContainerElement.classList.remove('hide');
    scoreElement.innerText = `${score} / ${questions.length}`;
}

// "Sonraki Soru" butonuna tıklandığında
nextButton.addEventListener('click', () => {
    currentQuestionIndex++;
    showQuestion(shuffledQuestions[currentQuestionIndex]);
});

// "Tekrar Başla" butonuna tıklandığında
restartButton.addEventListener('click', startQuiz);

// Testi Başlat
startQuiz();

// Beyond the Seven Pirs — five further Golden Chain shrines in Uzbekistan.
// Merged into SITE/I18N/ENRICH at load. No official "12 sites" list exists:
// this is the main-chain sequence as buried in Uzbekistan, with the Dahbed
// branch shrine (Maxdumi A'zam) presented separately as a 13th famous shrine.
const CHAIN = {
shrines: [
 {id:"attar", lat:38.22878, lng:67.90678, approx:false, distKm:null,
  img:"https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/%D0%A5%D0%BE%D0%B6%D0%B0_%D0%90%D0%BB%D0%BE%D1%83%D0%B4%D0%B4%D0%B8%D0%BD_%D0%90%D1%82%D1%82%D0%BE%D1%80_%D0%B7%D0%B8%D1%91%D1%80%D0%B0%D1%82%D0%B3%D0%BE%D2%B3%D0%B817.jpg/960px-%D0%A5%D0%BE%D0%B6%D0%B0_%D0%90%D0%BB%D0%BE%D1%83%D0%B4%D0%B4%D0%B8%D0%BD_%D0%90%D1%82%D1%82%D0%BE%D1%80_%D0%B7%D0%B8%D1%91%D1%80%D0%B0%D1%82%D0%B3%D0%BE%D2%B3%D0%B817.jpg",
  credit:"Jonibek Qo'zimurodov, CC BY-SA 4.0, Wikimedia Commons",
  creditUrl:"https://commons.wikimedia.org/wiki/File:%D0%A5%D0%BE%D0%B6%D0%B0_%D0%90%D0%BB%D0%BE%D1%83%D0%B4%D0%B4%D0%B8%D0%BD_%D0%90%D1%82%D1%82%D0%BE%D1%80_%D0%B7%D0%B8%D1%91%D1%80%D0%B0%D1%82%D0%B3%D0%BE%D2%B3%D0%B817.jpg"},
 {id:"ahrar", lat:39.61861, lng:66.95336, approx:false, distKm:null,
  img:"https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Madrasah_Khoja_Ahrar_4703.JPG/960px-Madrasah_Khoja_Ahrar_4703.JPG",
  credit:"Bobyrr, CC BY-SA 4.0, Wikimedia Commons",
  creditUrl:"https://commons.wikimedia.org/wiki/File:Madrasah_Khoja_Ahrar_4703.JPG"},
 {id:"zohid", lat:38.319801, lng:67.639677, approx:true, distKm:null, img:null,
  photoSource:"https://maskanlar.uz/en/places/mavlono-muhammad-zohid-ziyoratgohi"},
 {id:"darvesh", lat:39.09926, lng:66.99213, approx:false, distKm:null, img:null,
  photoSource:"https://voha-turizm.uz/en/complex/19/oq-suv-ziyoratgohi-kitob-tumani"},
 {id:"imkanagiy", lat:39.12633, lng:66.98982, approx:true, distKm:null, img:null,
  photoSource:"https://voha-turizm.uz/en/complex/20/abdulboqiy-xojagi-emkanagiy-ziyoratgohi-kitob-tumani"}
],
i18n: {
en: {
 labels:{
  beyondTitle:"Beyond the Seven Pirs — the Golden Chain in Uzbekistan",
  beyondLede:"The silsila did not end at Qasri Orifon. Five further masters of the main Golden Chain are buried in Uzbekistan — in Denov, Samarkand, Oltinsoy and Kitob. Between Attar and Ahrar stands Ya'qub Charkhi, buried in Tajikistan, so the Uzbekistan route has one honest gap.",
  countNote:"How many are there — 12 or 13? Twelve masters of the main Golden Chain are buried in Uzbekistan: the Seven Pirs of Bukhara plus Attar, Ahrar, Zohid, Darvesh Muhammad and Imkanagiy. Maxdumi A'zam at Dahbed, near Samarkand, makes a 13th famous Naqshbandi shrine, but he belongs to the Dahbediya branch, not to this main-chain sequence, so we present him as a branch addition. There is no official '12 sites' list; this is the chain as the sources give it. One identification is disputed: many chain sources place Muhammad Zohid's tomb at Vakhsh in Tajikistan, while Uzbek local tradition keeps his shrine at Vaxshuvor in Oltinsoy — we show the local shrine and say so plainly.",
  mapTitle:"Map — shrines 8 to 12",
  mapLede:"Pins 8–12 in silsila order. Pins marked approximate show the town or village area, not a surveyed shrine point. Click a pin or a name to open the shrine page.",
  noSaying:"No saying of his is recorded in a named source we can verify, so we print none rather than invent one.",
  filterPirs:"Golden Chain shrines",prevShrine:"Previous shrine",nextShrine:"Next shrine"
 },
 pirText:[
  {name:"Alauddin Attar",place:"Denov, Surkhandarya",century:"14th century · d. 1400",
   bio:"Bahauddin Naqshband's disciple, son-in-law and chief deputy. After his master's death Attar settled in Chaghaniyan, at Denov, and made it a Naqshbandi centre; Ya'qub Charkhi joined him there.",
   shrine:"His tomb is in the Sarmozor ota cemetery in Denov's Namozgoh neighbourhood, locally called Shaykh Attor Valiy or Ostona Buva; his son Hasan and grandson Yusuf lie nearby. A new mausoleum was built over the burial place in 2019–20. It is a living place of prayer — please visit with adab."},
  {name:"Ubaydullah Ahrar (Khoja Ahror)",place:"Samarkand",century:"1404–1490",
   bio:"The master under whom the Naqshbandiyya became the dominant order of Central Asia. Born near Tashkent and trained by Ya'qub Charkhi, Ahrar settled in Samarkand, farmed and traded, endowed charities and mediated between Timurid princes.",
   shrine:"He is buried beside his khanqah south of Samarkand. The present Khoja Ahrar complex — madrasa, mosques, minaret and pool — was built mainly in 1630–36 by Nadir Divan-Begi; only foundations and marble panels survive from Ahrar's own khanqah. Tradition says the Samarkand Qur'an codex was long kept here."},
  {name:"Mavlono Muhammad Zohid",place:"Vaxshuvor, Oltinsoy district, Surkhandarya",century:"15th–16th century · d. 1529/30",
   bio:"A relative of Ya'qub Charkhi who, the well-known account says, received authorisation from Khoja Ahrar at a single meeting under a tree and never met him again. His nephew Darvesh Muhammad succeeded him. Uzbek convention counts him the 20th link of the Golden Chain.",
   shrine:"Local tradition keeps his shrine at Vaxshuvor in Oltinsoy district, on the national heritage list since 2019; the listed building is dated to the 18th century. Honestly: many chain sources place Zohid's tomb at Vakhsh in present-day Tajikistan, and the Vaxshuvor shrine may conflate him with a later local scholar. We visit it as the local shrine of his name, labelled as tradition, not settled fact."},
  {name:"Darvesh Muhammad",place:"Oq-suv shrine, Khoja Isfaroz village, Kitob district, Kashkadarya",century:"d. 1562/63",
   bio:"Nephew, disciple and successor of Muhammad Zohid, and father of Khojagi Imkanagiy. Hagiography remembers fifteen years of striving, a hidden spiritual state while he taught children the Qur'an, and a life of farming and lawful earning.",
   shrine:"The Oq-suv shrine at Khoja Isfaroz, about 17 km south-east of Kitob, where local tradition also places Shaykh Shamsiddin and his son Najmiddin. A mosque is still used here; the madrasa is said by tradition to go back to Amir Temur's time. Bathing in the river for healing is a popular custom, not a tariqat teaching."},
  {name:"Khojagi Imkanagiy (Abdulboqiy)",place:"Khoja Ilmkon village, Kitob district, Kashkadarya",century:"1512–1600",
   bio:"Son and successor of Darvesh Muhammad, educated in Bukhara and Samarkand in fiqh, hadith and tafsir. His decisive act for the chain was authorising Khwaja Baqi Billah and sending him to India, through whom the order spread across South Asia.",
   shrine:"His hilltop complex at Khoja Ilmkon, about 12 km from Kitob, was formed in 1601–05 by his son Abdul Qosim: dahma, khanqah, mosque, madrasa and caravanserai remains around the cemetery, with an ancient plane tree. It was renovated in 2013. Please treat it as a living prayer site."}
 ],
 pirExtra:[
  {history:["Attar married Bahauddin's daughter and became his chief deputy (khalifa). When Bahauddin died in 1389, Attar left Bukhara for Chaghaniyan in the south and spent about eleven years there, summoning Ya'qub Charkhi to join him; Muhammad Parsa and his own son Hasan Attar were also among his deputies.",
            "He died in Rajab 802 AH, March 1400, at Denov — some later chain lists give 804/1402, and his birth year is not secure. Denov remained a Naqshbandi centre because of him."],
   works:"No work by Attar himself is known to survive. The Kalimāt-i Qudsiyya recording Bahauddin's sayings, sometimes attributed to him, is identified as Muhammad Parsa's compilation; Parsa also recorded notes from Attar's talks, which stressed sober awareness, silent dhikr and companionship (sohbat).",
   sayings:[{text:"Conversation (sohbat) is a confirmed sunnah. Keep to this sunnah always, whether alone or as a community.",note:"Reported as part of his final counsel in Altın Silsile'den Altın Halkalar."}]},
  {history:["Born in 1404 at Baghistan near Tashkent, Ahrar studied in Tashkent, Samarkand and Herat and took the path from Ya'qub Charkhi in Chaghaniyan. From 1451 he was based in Samarkand, growing wealthy through land, trade and endowments while living, by repute, very simply.",
            "He used that standing to protect ordinary people, mediate between Timurid princes and fund public works. He had more than one successor line: Muhammad Qazi leads toward Maxdumi A'zam and the Dahbediya branch, while the main chain continues through Muhammad Zohid. Jami was among his disciples. He died in 1490; the Hijri years on his headstone are given as 805–896."],
   works:"Three short treatises are usually listed — Fiqarāt al-ʿārifīn (ascribed to him), Risāla-yi Wālidiyya, written at his father's request and later versified in Turkic by Babur, and Ḥawrā'iyya — plus many surviving letters. His teaching joined earning and farming to the path: outwardly busy, inwardly undisturbed.",
   sayings:[{text:"Another task has been assigned to us: to protect the Muslims from the evil of oppressors, and for this we must deal with kings.",note:"Reported saying quoted by Hamid Algar from the Ahrar hagiographical tradition."},
            {text:"Service that pleases another Muslim takes precedence over dhikr and meditation when the moment requires it.",note:"Paraphrase of his reported teaching on service, in disciple sources."}]},
  {history:["Chain sources give his dates as 852–936 AH (born 1448/49, died 1529/30); Uzbek local literature gives about 1460–1530. He was a relative of Ya'qub Charkhi — by one account his daughter's son — first trained by a successor of Charkhi, then authorised by Ahrar.",
            "Where he is buried is disputed. Mainstream chain sources place his tomb at Vakhsh in present-day Tajikistan; Uzbek tradition identifies the shrine at Vaxshuvor in Oltinsoy as his, and there may be conflation with a later Vaxshuvor scholar of the same name. We present the local shrine honestly as tradition."],
   works:"No securely documented work by the Golden-Chain Muhammad Zohid is known. Uzbek pages attribute a Tajvizi turki, on Qur'an recitation in Turkic, to a Mavlonoiy Zohid of Vaxshuvor, but that author appears to belong to a later century, so we do not claim the work for him.",
   sayings:[]},
  {history:["Darvesh Muhammad received the path from his maternal uncle Muhammad Zohid. His birth year is badly disputed — chain lists give 846/1443, Uzbek local literature 1470 — while his death on 19 Muharram 970 AH (1562/63) is consistent.",
            "He taught in the Kitob foothills, concealed his state, farmed for a living and is reported to have taught hadith. His son Abdulboqiy, Khojagi Imkanagiy, succeeded him."],
   works:"No surviving book of his is securely identified. Uzbek sources report — as a report, not a verified manuscript — that he wrote a treatise on wahdat al-wujud under Ibn Arabi's influence. His remembered teaching is practical: silence and speech each in their season, moderation, and adherence to the Sunna.",
   sayings:[{text:"When it is time to remain silent, keep silent; when the time comes to communicate, communicate. When a place is right for you to do something, do it.",note:"Reported teaching quoted in a 2020 conference paper on the Kitob Naqshbandi scholars."}]},
  {history:["Born in 1512 at Imkana, today's Khoja Ilmkon, he was educated by his father and then in the madrasas of Bukhara and Samarkand. Chain sources often call him Muhammad Khwaja al-Amkanaki; Uzbek sources call him Abdulboqiy Khojagi Emkanagiy. He died in 1600, aged about ninety.",
            "His authorisation of Khwaja Baqi Billah, whom he sent to India, is the hinge on which the order's South Asian history turns: Baqi Billah's disciple Ahmad Sirhindi founded the Mujaddidiyya. His son Abdul Qosim was also among his deputies."],
   works:"A work called Intikhāb az kitāb-i Nasama ('Selections from the Book of Breezes') is reported in a manuscript index, with part preserved at Uzbekistan's Institute of Oriental Studies (No. 500 XVII); it is a catalogue attribution, not a published critical text. His teaching followed the older silent-dhikr way and concealment of spiritual states.",
   sayings:[{text:"The demand of this Order is to direct yourself to the state of erasure and annihilation, which leads to receiving the pure light of the Essence.",note:"Reported saying in a devotional compilation of the Golden Chain tradition; wording varies."}]}
 ],
 timelineExtra:[
  ["d. 1400","Alauddin Attar","Denov, Surkhandarya","Bahauddin's son-in-law and successor","attar"],
  ["d. 1447","Ya'qub Charkhi","buried in Tajikistan","Between Attar and Ahrar; the route's one gap outside Uzbekistan",""],
  ["1404–1490","Ubaydullah Ahrar","Samarkand","Order becomes dominant in Central Asia","ahrar"],
  ["d. 1529/30","Muhammad Zohid","Vaxshuvor, Oltinsoy (local tradition)","Authorised by Ahrar; tomb identification disputed","zohid"],
  ["d. 1562/63","Darvesh Muhammad","Khoja Isfaroz, Kitob","Nephew and successor of Zohid","darvesh"],
  ["1512–1600","Khojagi Imkanagiy","Khoja Ilmkon, Kitob","Sent Baqi Billah to India","imkanagiy"]
 ],
 packageText:{name:"Golden Chain — 12 shrines, 10 days",
  tagline:"Bukhara, Samarkand, Kitob and the south: all twelve main-chain shrines in Uzbekistan, with Dahbed as the branch addition.",
  priceRows:[["Group of 10","$1,199–1,399 per person"],["Private, 2 guests","$1,699–1,999 per person"]],
  days:["Bukhara: arrival and old town, unhurried.",
   "Seven Pirs I: Gijduvon, Revgar, Anjirbog and Romitan.",
   "Seven Pirs II: Samos, Sukhar and Qasri Orifon, ending with Bahauddin.",
   "Road to Samarkand: Khoja Ahrar complex in the afternoon.",
   "Samarkand and Dahbed: Maxdumi A'zam, the branch shrine, plus Shah-i-Zinda.",
   "South to Kitob and Shahrisabz through the foothills.",
   "Kitob shrines: Darvesh Muhammad at Oq-suv and Khojagi Imkanagiy at Khoja Ilmkon.",
   "Long road south to Denov; rest on arrival. Road time confirmed on enquiry.",
   "Denov and Oltinsoy: Alauddin Attar, then Muhammad Zohid's local shrine at Vaxshuvor.",
   "Return transfer toward Tashkent; departure. Exact routing confirmed on enquiry."],
  included:["Hotels (comfortable tier; superior on request)","Private transport and guide throughout","Daily breakfast and halal lunches","Shrine visits paced for prayer, with Jumu'ah respected"],
  excluded:["International flights","Dinners","Single-room supplement (quoted on enquiry)"]},
 sourcesExtra:[
  "Encyclopaedia Iranica: 'Ahrar, Khwaja Obaydallah', 'Charkhi, Mawlana Ya'qub' and 'Dahbidiya' (iranicaonline.org).",
  "UzA and Maskanlar.uz: Khoja Alouddin Attor shrine, Denov — Namozgoh neighbourhood, 2019–20 mausoleum, heritage listing (uza.uz; maskanlar.uz).",
  "Qashqadaryo tourism (voha-turizm.uz): Oq-suv shrine and Abdulboqiy Khojagi Emkanagiy shrine, Kitob district.",
  "Termiz National Library local-history pages and the national heritage list: Mavlono Zohid shrine, Vaxshuvor, Oltinsoy — local tradition; chain sources place Zohid's tomb at Vakhsh, Tajikistan."
 ],
 wisdomExtra:[
  {text:"Conversation (sohbat) is a confirmed sunnah; keep to it always, alone or together.",attr:"Alauddin Attar, reported"},
  {text:"Service that pleases another Muslim can take precedence over dhikr when the moment requires it.",attr:"Ubaydullah Ahrar, reported"},
  {text:"When it is time to be silent, be silent; when the time comes to speak, speak.",attr:"Darvesh Muhammad, reported"},
  {text:"Direct yourself to erasure of the self, and the pure light is received.",attr:"Khojagi Imkanagiy, reported"}
 ]
},
id: {
 labels:{
  beyondTitle:"Melampaui Tujuh Pir — Rantai Emas di Uzbekistan",
  beyondLede:"Silsilah tidak berakhir di Qasri Orifon. Lima guru lain dari Rantai Emas utama dimakamkan di Uzbekistan — di Denov, Samarkand, Oltinsoy dan Kitob. Di antara Attar dan Ahrar berdiri Ya'qub Charkhi, yang dimakamkan di Tajikistan, jadi rute Uzbekistan memiliki satu celah yang kami sampaikan apa adanya.",
  countNote:"Berapa jumlahnya — 12 atau 13? Dua belas guru Rantai Emas utama dimakamkan di Uzbekistan: Tujuh Pir Bukhara ditambah Attar, Ahrar, Zohid, Darvesh Muhammad dan Imkanagiy. Maxdumi A'zam di Dahbed, dekat Samarkand, adalah makam Naqsyabandiyah terkenal yang ke-13, tetapi beliau berasal dari cabang Dahbediya, bukan urutan rantai utama ini, jadi kami menyajikannya sebagai tambahan cabang. Tidak ada daftar resmi '12 situs'; ini adalah rantai sebagaimana diberikan sumber-sumber. Satu identifikasi diperselisihkan: banyak sumber rantai menempatkan makam Muhammad Zohid di Vakhsh, Tajikistan, sedangkan tradisi lokal Uzbek menjaga makamnya di Vaxshuvor, Oltinsoy — kami menunjukkan makam lokal itu dan menyatakannya dengan jujur.",
  mapTitle:"Peta — makam 8 sampai 12",
  mapLede:"Penanda 8–12 menurut urutan silsilah. Penanda perkiraan menunjukkan kawasan kota atau desa, bukan titik makam hasil survei. Klik penanda atau nama untuk membuka halaman makam.",
  noSaying:"Tidak ada ucapannya yang tercatat dalam sumber bernama yang dapat kami verifikasi, jadi kami tidak mencetak apa pun daripada mengarangnya.",
  filterPirs:"Makam Rantai Emas",prevShrine:"Makam sebelumnya",nextShrine:"Makam berikutnya"
 },
 pirText:[
  {name:"Alauddin Attar",place:"Denov, Surkhandarya",century:"Abad ke-14 · wafat 1400",
   bio:"Murid, menantu dan wakil utama Bahauddin Naqsyaband. Setelah gurunya wafat, Attar menetap di Chaghaniyan, di Denov, dan menjadikannya pusat Naqsyabandiyah; Ya'qub Charkhi bergabung dengannya di sana.",
   shrine:"Makamnya berada di pemakaman Sarmozor ota di lingkungan Namozgoh, Denov, yang oleh warga disebut Shaykh Attor Valiy atau Ostona Buva; putranya Hasan dan cucunya Yusuf dimakamkan di dekatnya. Mausoleum baru dibangun di atas tempat pemakaman itu pada 2019–20. Ini tempat salat yang hidup — berkunjunglah dengan adab."},
  {name:"Ubaydullah Ahrar (Khoja Ahror)",place:"Samarkand",century:"1404–1490",
   bio:"Guru yang di bawahnya Naqsyabandiyah menjadi tarekat dominan di Asia Tengah. Lahir dekat Tashkent dan dididik Ya'qub Charkhi, Ahrar menetap di Samarkand, bertani dan berdagang, mewakafkan amal dan menengahi para pangeran Timurid.",
   shrine:"Beliau dimakamkan di samping khanqahnya di selatan Samarkand. Kompleks Khoja Ahrar sekarang — madrasah, masjid, menara dan kolam — dibangun terutama pada 1630–36 oleh Nadir Divan-Begi; hanya fondasi dan panel marmer yang tersisa dari khanqah Ahrar sendiri. Tradisi mengatakan mushaf Qur'an Samarkand lama disimpan di sini."},
  {name:"Mavlono Muhammad Zohid",place:"Vaxshuvor, distrik Oltinsoy, Surkhandarya",century:"Abad ke-15–16 · wafat 1529/30",
   bio:"Kerabat Ya'qub Charkhi yang, menurut kisah terkenal, menerima ijazah dari Khoja Ahrar dalam satu pertemuan di bawah pohon dan tidak pernah bertemu lagi. Keponakannya Darvesh Muhammad menggantikannya. Konvensi Uzbek menghitungnya mata rantai ke-20 Rantai Emas.",
   shrine:"Tradisi lokal menjaga makamnya di Vaxshuvor, distrik Oltinsoy, masuk daftar warisan nasional sejak 2019; bangunan yang terdaftar berasal dari abad ke-18. Dengan jujur: banyak sumber rantai menempatkan makam Zohid di Vakhsh, Tajikistan masa kini, dan makam Vaxshuvor mungkin mencampurkannya dengan ulama lokal kemudian. Kami mengunjunginya sebagai makam lokal atas namanya, dilabeli tradisi, bukan fakta pasti."},
  {name:"Darvesh Muhammad",place:"Makam Oq-suv, desa Khoja Isfaroz, distrik Kitob, Kashkadarya",century:"Wafat 1562/63",
   bio:"Keponakan, murid dan penerus Muhammad Zohid, serta ayah Khojagi Imkanagiy. Hagiografi mengenang lima belas tahun mujahadah, keadaan batin yang tersembunyi saat mengajar anak-anak Qur'an, dan hidup bertani serta mencari rezeki halal.",
   shrine:"Makam Oq-suv di Khoja Isfaroz, sekitar 17 km tenggara Kitob, tempat tradisi lokal juga menempatkan Shaykh Shamsiddin dan putranya Najmiddin. Sebuah masjid masih digunakan di sini; madrasahnya menurut tradisi berasal dari masa Amir Temur. Mandi di sungai untuk penyembuhan adalah kebiasaan populer, bukan ajaran tarekat."},
  {name:"Khojagi Imkanagiy (Abdulboqiy)",place:"Desa Khoja Ilmkon, distrik Kitob, Kashkadarya",century:"1512–1600",
   bio:"Putra dan penerus Darvesh Muhammad, berpendidikan di Bukhara dan Samarkand dalam fikih, hadis dan tafsir. Tindakan menentukan beliau bagi rantai ini adalah memberi ijazah kepada Khwaja Baqi Billah dan mengirimnya ke India, yang melaluinya tarekat menyebar ke seluruh Asia Selatan.",
   shrine:"Kompleksnya di bukit Khoja Ilmkon, sekitar 12 km dari Kitob, dibentuk pada 1601–05 oleh putranya Abdul Qosim: dahma, khanqah, masjid, madrasah dan sisa karavanserai di sekitar pemakaman, dengan pohon chinar tua. Direnovasi pada 2013. Perlakukanlah sebagai tempat salat yang hidup."}
 ],
 pirExtra:[
  {history:["Attar menikahi putri Bahauddin dan menjadi wakil utamanya (khalifah). Ketika Bahauddin wafat pada 1389, Attar meninggalkan Bukhara ke Chaghaniyan di selatan dan menghabiskan sekitar sebelas tahun di sana, memanggil Ya'qub Charkhi untuk bergabung; Muhammad Parsa dan putranya sendiri Hasan Attar juga termasuk wakilnya.",
            "Beliau wafat pada Rajab 802 H, Maret 1400, di Denov — beberapa daftar rantai kemudian memberi 804/1402, dan tahun lahirnya tidak pasti. Denov tetap menjadi pusat Naqsyabandiyah karena beliau."],
   works:"Tidak ada karya Attar sendiri yang diketahui bertahan. Kalimāt-i Qudsiyya yang mencatat ucapan Bahauddin, kadang dinisbatkan kepadanya, teridentifikasi sebagai kompilasi Muhammad Parsa; Parsa juga mencatat catatan dari ceramah Attar, yang menekankan kesadaran yang tenang, dzikir senyap dan persahabatan (sohbat).",
   sayings:[{text:"Percakapan (sohbat) adalah sunnah yang ditegaskan. Jagalah sunnah ini selalu, sendiri maupun bersama.",note:"Dilaporkan sebagai bagian dari wasiat terakhirnya dalam Altın Silsile'den Altın Halkalar."}]},
  {history:["Lahir pada 1404 di Baghistan dekat Tashkent, Ahrar belajar di Tashkent, Samarkand dan Herat serta mengambil jalan dari Ya'qub Charkhi di Chaghaniyan. Sejak 1451 beliau berbasis di Samarkand, menjadi kaya melalui tanah, perdagangan dan wakaf sambil hidup, menurut reputasi, sangat sederhana.",
            "Beliau menggunakan kedudukan itu untuk melindungi rakyat biasa, menengahi pangeran Timurid dan membiayai pekerjaan umum. Beliau memiliki lebih dari satu garis penerus: Muhammad Qazi menuju Maxdumi A'zam dan cabang Dahbediya, sedangkan rantai utama berlanjut melalui Muhammad Zohid. Jami termasuk muridnya. Beliau wafat pada 1490; tahun Hijriah di nisannya diberikan sebagai 805–896."],
   works:"Tiga risalah pendek biasanya didaftar — Fiqarāt al-ʿārifīn (dinisbatkan kepadanya), Risāla-yi Wālidiyya, ditulis atas permintaan ayahnya dan kemudian disyairkan dalam bahasa Turkik oleh Babur, dan Ḥawrā'iyya — ditambah banyak surat yang bertahan. Ajarannya menggabungkan mencari rezeki dan bertani dengan jalan ruhani: lahir sibuk, batin tak terganggu.",
   sayings:[{text:"Tugas lain telah diberikan kepada kami: melindungi kaum Muslim dari kejahatan para penindas, dan untuk itu kami harus berurusan dengan raja-raja.",note:"Ucapan yang dilaporkan, dikutip Hamid Algar dari tradisi hagiografi Ahrar."},
            {text:"Pelayanan yang menyenangkan Muslim lain lebih utama daripada dzikir dan muraqabah ketika saatnya menuntut.",note:"Parafrase ajaran beliau tentang pelayanan yang dilaporkan, dalam sumber para murid."}]},
  {history:["Sumber rantai memberi tanggalnya 852–936 H (lahir 1448/49, wafat 1529/30); literatur lokal Uzbek memberi sekitar 1460–1530. Beliau kerabat Ya'qub Charkhi — menurut satu kisah putra dari putrinya — mula-mula dididik penerus Charkhi, lalu diijazahi Ahrar.",
            "Di mana beliau dimakamkan diperselisihkan. Sumber rantai arus utama menempatkan makamnya di Vakhsh, Tajikistan masa kini; tradisi Uzbek mengidentifikasi makam di Vaxshuvor, Oltinsoy sebagai makamnya, dan mungkin ada pencampuran dengan ulama Vaxshuvor kemudian yang senama. Kami menyajikan makam lokal itu dengan jujur sebagai tradisi."],
   works:"Tidak ada karya Muhammad Zohid Rantai Emas yang terdokumentasi pasti. Halaman Uzbek menisbatkan Tajvizi turki, tentang bacaan Qur'an dalam bahasa Turkik, kepada Mavlonoiy Zohid dari Vaxshuvor, tetapi pengarang itu tampaknya berasal dari abad kemudian, jadi kami tidak mengklaim karya itu untuknya.",
   sayings:[]},
  {history:["Darvesh Muhammad menerima jalan dari pamannya Muhammad Zohid. Tahun lahirnya sangat diperselisihkan — daftar rantai memberi 846/1443, literatur lokal Uzbek 1470 — sedangkan wafatnya pada 19 Muharram 970 H (1562/63) konsisten.",
            "Beliau mengajar di kaki bukit Kitob, menyembunyikan keadaannya, bertani untuk hidup dan dilaporkan mengajar hadis. Putranya Abdulboqiy, Khojagi Imkanagiy, menggantikannya."],
   works:"Tidak ada buku beliau yang bertahan yang teridentifikasi pasti. Sumber Uzbek melaporkan — sebagai laporan, bukan manuskrip terverifikasi — bahwa beliau menulis risalah tentang wahdat al-wujud di bawah pengaruh Ibn Arabi. Ajaran yang dikenang darinya bersifat praktis: diam dan bicara masing-masing pada musimnya, kesederhanaan, dan berpegang pada Sunnah.",
   sayings:[{text:"Ketika waktunya diam, diamlah; ketika tiba waktunya berbicara, berbicaralah. Ketika suatu tempat tepat bagimu melakukan sesuatu, lakukanlah.",note:"Ajaran yang dilaporkan, dikutip dalam makalah konferensi 2020 tentang ulama Naqsyabandiyah Kitob."}]},
  {history:["Lahir pada 1512 di Imkana, Khoja Ilmkon sekarang, beliau dididik ayahnya lalu di madrasah Bukhara dan Samarkand. Sumber rantai sering menyebutnya Muhammad Khwaja al-Amkanaki; sumber Uzbek menyebutnya Abdulboqiy Khojagi Emkanagiy. Beliau wafat pada 1600, berusia sekitar sembilan puluh tahun.",
            "Ijazahnya kepada Khwaja Baqi Billah, yang dikirimnya ke India, adalah engsel sejarah tarekat di Asia Selatan: murid Baqi Billah, Ahmad Sirhindi, mendirikan Mujaddidiyah. Putranya Abdul Qosim juga termasuk wakilnya."],
   works:"Karya bernama Intikhāb az kitāb-i Nasama ('Pilihan dari Kitab Angin') dilaporkan dalam indeks manuskrip, sebagian tersimpan di Institut Kajian Oriental Uzbekistan (No. 500 XVII); itu atribusi katalog, bukan teks kritis terbit. Ajarannya mengikuti jalan dzikir senyap lama dan menyembunyikan keadaan ruhani.",
   sayings:[{text:"Tuntutan tarekat ini adalah mengarahkan dirimu kepada keadaan penghapusan dan fana, yang membawa kepada menerima cahaya murni Dzat.",note:"Ucapan yang dilaporkan dalam kompilasi devosional tradisi Rantai Emas; redaksinya bervariasi."}]}
 ],
 timelineExtra:[
  ["Wafat 1400","Alauddin Attar","Denov, Surkhandarya","Menantu dan penerus Bahauddin","attar"],
  ["Wafat 1447","Ya'qub Charkhi","dimakamkan di Tajikistan","Di antara Attar dan Ahrar; satu-satunya celah rute di luar Uzbekistan",""],
  ["1404–1490","Ubaydullah Ahrar","Samarkand","Tarekat menjadi dominan di Asia Tengah","ahrar"],
  ["Wafat 1529/30","Muhammad Zohid","Vaxshuvor, Oltinsoy (tradisi lokal)","Diijazahi Ahrar; identifikasi makam diperselisihkan","zohid"],
  ["Wafat 1562/63","Darvesh Muhammad","Khoja Isfaroz, Kitob","Keponakan dan penerus Zohid","darvesh"],
  ["1512–1600","Khojagi Imkanagiy","Khoja Ilmkon, Kitob","Mengirim Baqi Billah ke India","imkanagiy"]
 ],
 packageText:{name:"Rantai Emas — 12 makam, 10 hari",
  tagline:"Bukhara, Samarkand, Kitob dan selatan: kedua belas makam rantai utama di Uzbekistan, dengan Dahbed sebagai tambahan cabang.",
  priceRows:[["Grup 10 orang","$1.199–1.399 per orang"],["Privat, 2 tamu","$1.699–1.999 per orang"]],
  days:["Bukhara: kedatangan dan kota tua, tanpa tergesa.",
   "Tujuh Pir I: Gijduvon, Revgar, Anjirbog dan Romitan.",
   "Tujuh Pir II: Samos, Sukhar dan Qasri Orifon, berakhir di Bahauddin.",
   "Jalan ke Samarkand: kompleks Khoja Ahrar pada sore hari.",
   "Samarkand dan Dahbed: Maxdumi A'zam, makam cabang, ditambah Shah-i-Zinda.",
   "Ke selatan menuju Kitob dan Shahrisabz melalui kaki bukit.",
   "Makam Kitob: Darvesh Muhammad di Oq-suv dan Khojagi Imkanagiy di Khoja Ilmkon.",
   "Jalan panjang ke selatan menuju Denov; istirahat setiba. Waktu jalan dikonfirmasi saat permintaan.",
   "Denov dan Oltinsoy: Alauddin Attar, lalu makam lokal Muhammad Zohid di Vaxshuvor.",
   "Transfer kembali menuju Tashkent; keberangkatan. Rute tepat dikonfirmasi saat permintaan."],
  included:["Hotel (tingkat nyaman; superior atas permintaan)","Transportasi privat dan pemandu sepanjang perjalanan","Sarapan harian dan makan siang halal","Kunjungan makam diatur untuk salat, Jumat dihormati"],
  excluded:["Penerbangan internasional","Makan malam","Tambahan kamar tunggal (dikutip saat permintaan)"]},
 sourcesExtra:[
  "Encyclopaedia Iranica: 'Ahrar, Khwaja Obaydallah', 'Charkhi, Mawlana Ya'qub' dan 'Dahbidiya' (iranicaonline.org).",
  "UzA dan Maskanlar.uz: makam Khoja Alouddin Attor, Denov — lingkungan Namozgoh, mausoleum 2019–20, daftar warisan (uza.uz; maskanlar.uz).",
  "Pariwisata Qashqadaryo (voha-turizm.uz): makam Oq-suv dan makam Abdulboqiy Khojagi Emkanagiy, distrik Kitob.",
  "Halaman sejarah lokal Perpustakaan Nasional Termiz dan daftar warisan nasional: makam Mavlono Zohid, Vaxshuvor, Oltinsoy — tradisi lokal; sumber rantai menempatkan makam Zohid di Vakhsh, Tajikistan."
 ],
 wisdomExtra:[
  {text:"Percakapan (sohbat) adalah sunnah yang ditegaskan; jagalah selalu, sendiri maupun bersama.",attr:"Alauddin Attar, dilaporkan"},
  {text:"Pelayanan yang menyenangkan Muslim lain dapat lebih utama daripada dzikir ketika saatnya menuntut.",attr:"Ubaydullah Ahrar, dilaporkan"},
  {text:"Ketika waktunya diam, diamlah; ketika tiba waktunya bicara, berbicaralah.",attr:"Darvesh Muhammad, dilaporkan"},
  {text:"Arahkan dirimu kepada penghapusan diri, maka cahaya murni diterima.",attr:"Khojagi Imkanagiy, dilaporkan"}
 ]
},
tr: {
 labels:{
  beyondTitle:"Yedi Pir'in Ötesi — Özbekistan'da Altın Silsile",
  beyondLede:"Silsile Qasri Orifon'da bitmedi. Ana Altın Silsile'nin beş mürşidi daha Özbekistan'da medfundur — Denov, Semerkant, Oltinsoy ve Kitob'da. Attar ile Ahrar arasında, Tacikistan'da medfun Ya'qub Çerhi durur; Özbekistan güzergâhının tek dürüst boşluğu budur.",
  countNote:"Kaç tane — 12 mi 13 mü? Ana Altın Silsile'nin on iki mürşidi Özbekistan'da medfundur: Buhara'nın Yedi Pir'i ile Attar, Ahrar, Zohid, Derviş Muhammed ve İmkenegi. Semerkant yakınındaki Dahbed'de Mahdûm-i Âzam, tanınmış 13. Nakşibendi türbesidir; ancak Dahbediyye koluna aittir, bu ana silsile sıralamasına değil, bu yüzden onu kol ilavesi olarak sunuyoruz. Resmî bir '12 mekân' listesi yoktur; bu, kaynakların verdiği silsiledir. Bir tespit tartışmalıdır: birçok silsile kaynağı Muhammed Zohid'in kabrini Tacikistan'daki Vahş'a koyarken Özbek yerel geleneği türbesini Oltinsoy'un Vaxşuvor'unda tutar — yerel türbeyi gösteriyor ve bunu açıkça söylüyoruz.",
  mapTitle:"Harita — 8'den 12'ye türbeler",
  mapLede:"İğneler 8–12 silsile sırasıyla. Yaklaşık işaretli iğneler ölçülmüş türbe noktasını değil, kasaba veya köy çevresini gösterir. Türbe sayfasını açmak için iğneye veya isme tıklayın.",
  noSaying:"Doğrulayabildiğimiz adlandırılmış bir kaynakta sözü kayıtlı değildir; uydurmaktansa hiçbirini basmıyoruz.",
  filterPirs:"Altın Silsile türbeleri",prevShrine:"Önceki türbe",nextShrine:"Sonraki türbe"
 },
 pirText:[
  {name:"Alaeddin Attar",place:"Denov, Surhanderya",century:"14. yüzyıl · v. 1400",
   bio:"Bahaeddin Nakşibend'in müridi, damadı ve baş halifesi. Mürşidinin vefatından sonra Attar Çağaniyan'a, Denov'a yerleşti ve orayı Nakşibendi merkezi yaptı; Ya'qub Çerhi orada ona katıldı.",
   shrine:"Kabri, Denov'un Namozgoh mahallesindeki Sarmozor ota mezarlığındadır; yörede Şeyh Attor Veli veya Ostona Buva denir; oğlu Hasan ve torunu Yusuf yakınında yatar. 2019–20'de defin yerinin üzerine yeni bir türbe inşa edildi. Yaşayan bir ibadet yeridir — lütfen edeple ziyaret edin."},
  {name:"Ubeydullah Ahrar (Hoca Ahror)",place:"Semerkant",century:"1404–1490",
   bio:"Nakşibendiliğin Orta Asya'nın hâkim tarikatı olduğu mürşid. Taşkent yakınında doğdu, Ya'qub Çerhi'den eğitim aldı, Semerkant'a yerleşti, çiftçilik ve ticaret yaptı, hayır vakıfları kurdu ve Timurî şehzadeler arasında arabuluculuk etti.",
   shrine:"Semerkant'ın güneyindeki hankâhının yanında medfundur. Bugünkü Hoca Ahror külliyesi — medrese, camiler, minare ve havuz — başlıca 1630–36'da Nadir Divan-Begi tarafından yaptırıldı; Ahrar'ın kendi hankâhından yalnız temeller ve mermer paneller kaldı. Geleneğe göre Semerkant Kur'an nüshası uzun süre burada saklandı."},
  {name:"Mevlâna Muhammed Zohid",place:"Vaxşuvor, Oltinsoy ilçesi, Surhanderya",century:"15.–16. yüzyıl · v. 1529/30",
   bio:"Ya'qub Çerhi'nin akrabası; bilinen anlatıya göre Hoca Ahrar'dan bir ağaç altındaki tek görüşmede icazet aldı ve bir daha görüşmedi. Yeğeni Derviş Muhammed halefi oldu. Özbek geleneği onu Altın Silsile'nin 20. halkası sayar.",
   shrine:"Yerel gelenek türbesini Oltinsoy ilçesinin Vaxşuvor'unda tutar; 2019'dan beri ulusal miras listesindedir, listelenen yapı 18. yüzyıla tarihlenir. Dürüstçe: birçok silsile kaynağı Zohid'in kabrini bugünkü Tacikistan'daki Vahş'a koyar ve Vaxşuvor türbesi onu aynı adlı sonraki bir yerel âlimle karıştırabilir. Onu adı adına yerel türbe olarak, gelenek etiketiyle, kesin gerçek saymadan ziyaret ediyoruz."},
  {name:"Derviş Muhammed",place:"Oq-suv türbesi, Hoca İsfiroz köyü, Kitob ilçesi, Kaşkaderya",century:"V. 1562/63",
   bio:"Muhammed Zohid'in yeğeni, müridi ve halefi, Hacegi İmkenegi'nin babası. Menkıbeler on beş yıllık mücahedeyi, çocuklara Kur'an öğretirken gizli hâlini, çiftçilik ve helal kazançla geçen hayatını hatırlar.",
   shrine:"Kitob'un yaklaşık 17 km güneydoğusundaki Hoca İsfiroz'da Oq-suv türbesi; yerel gelenek Şeyh Şemseddin ile oğlu Necmeddin'i de buraya koyar. Burada bir cami hâlâ kullanılıyor; medresenin Emir Timur zamanından kaldığı gelenekle söylenir. Şifa için nehirde yıkanmak halk âdetidir, tarikat öğretisi değildir."},
  {name:"Hacegi İmkenegi (Abdülbaki)",place:"Hoca İlmkön köyü, Kitob ilçesi, Kaşkaderya",century:"1512–1600",
   bio:"Derviş Muhammed'in oğlu ve halefi; Buhara ve Semerkant'ta fıkıh, hadis ve tefsir okudu. Silsile için belirleyici işi, Hoca Baki Billah'a icazet verip Hindistan'a göndermesiydi; tarikat onunla Güney Asya'ya yayıldı.",
   shrine:"Kitob'a yaklaşık 12 km uzaklıktaki Hoca İlmkön'de tepe üzerindeki külliyesi, oğlu Abdülkasım tarafından 1601–05'te oluşturuldu: mezarlığın çevresinde dahma, hankâh, cami, medrese ve kervansaray kalıntıları, yaşlı bir çınar. 2013'te yenilendi. Lütfen yaşayan bir ibadet yeri sayın."}
 ],
 pirExtra:[
  {history:["Attar, Bahaeddin'in kızıyla evlendi ve baş halifesi oldu. Bahaeddin 1389'da vefat edince Attar Buhara'dan güneye, Çağaniyan'a gitti ve orada yaklaşık on bir yıl geçirdi, Ya'qub Çerhi'yi yanına çağırdı; Muhammed Parsa ile kendi oğlu Hasan Attar da halifelerindendi.",
            "802 hicri Recep ayında, Mart 1400'de Denov'da vefat etti — bazı sonraki silsile listeleri 804/1402 verir, doğum yılı kesin değildir. Denov onun sayesinde Nakşibendi merkezi kaldı."],
   works:"Attar'ın kendi eserinin günümüze ulaştığı bilinmiyor. Bahaeddin'in sözlerini kaydeden ve bazen ona atfedilen Kalimāt-i Kudsiyya, Muhammed Parsa'nın derlemesi olarak tespit edilir; Parsa, Attar'ın sohbetlerinden de notlar kaydetti; bunlar ayık farkındalığı, sessiz zikri ve sohbeti vurgulardı.",
   sayings:[{text:"Sohbet, teyit edilmiş bir sünnettir. Yalnız da olsanız toplulukla da, bu sünnete her zaman sarılın.",note:"Altın Silsile'den Altın Halkalar'da son vasiyetinin parçası olarak aktarılır."}]},
  {history:["1404'te Taşkent yakınındaki Bağistan'da doğan Ahrar, Taşkent, Semerkant ve Herat'ta okudu, yolu Çağaniyan'da Ya'qub Çerhi'den aldı. 1451'den itibaren Semerkant merkezliydi; toprak, ticaret ve vakıflarla zenginleşirken, rivayete göre çok sade yaşadı.",
            "Bu konumunu sıradan insanları korumak, Timurî şehzadeler arasında arabuluculuk etmek ve kamu işlerini finanse etmek için kullandı. Birden çok halef hattı vardı: Muhammed Kadı, Mahdûm-i Âzam'a ve Dahbediyye koluna gider; ana silsile Muhammed Zohid üzerinden sürer. Cami müridlerindendi. 1490'da vefat etti; mezar taşındaki hicri yıllar 805–896 verilir."],
   works:"Genellikle üç kısa risalesi listelenir — ona atfedilen Fiqarāt al-ʿārifīn, babasının isteğiyle yazılan ve sonra Babür tarafından Türkçede nazmedilen Risāla-yi Vālidiyya ve Ḥawrā'iyya — ayrıca günümüze ulaşan pek çok mektubu. Öğretisi kazanç ve çiftçiliği yolla birleştirdi: dışarıda meşgul, içeride sarsıntısız.",
   sayings:[{text:"Bize başka bir görev verildi: Müslümanları zalimlerin şerrinden korumak; bunun için krallarla görüşmemiz gerekir.",note:"Hamid Algar'ın Ahrar menkıbe geleneğinden aktardığı söz."},
            {text:"Başka bir Müslümanı memnun eden hizmet, vakit gerektirdiğinde zikir ve murakabeden önce gelir.",note:"Hizmet hakkındaki aktarılan öğretisinin, mürid kaynaklarındaki özeti."}]},
  {history:["Silsile kaynakları tarihlerini 852–936 hicri verir (1448/49 doğum, 1529/30 vefat); Özbek yerel literatürü yaklaşık 1460–1530 verir. Ya'qub Çerhi'nin akrabasıydı — bir anlatıya göre kızının oğlu — önce Çerhi'nin bir halefinden eğitim aldı, sonra Ahrar'dan icazet aldı.",
            "Nerede medfun olduğu tartışmalıdır. Ana akım silsile kaynakları kabrini bugünkü Tacikistan'daki Vahş'a koyar; Özbek geleneği Oltinsoy'un Vaxşuvor'undaki türbeyi onunki sayar ve aynı adlı sonraki bir Vaxşuvor âlimiyle karışma olabilir. Yerel türbeyi dürüstçe gelenek olarak sunuyoruz."],
   works:"Altın Silsile Muhammed Zohid'inin kesin belgelenmiş eseri bilinmiyor. Özbek sayfaları, Türkçe Kur'an kıraati üzerine Tajvizi turki'yi Vaxşuvorlu bir Mevlânai Zohid'e atfeder; ancak o yazar sonraki bir yüzyıla ait görünüyor, bu yüzden eseri ona mal etmiyoruz.",
   sayings:[]},
  {history:["Derviş Muhammed yolu dayısı Muhammed Zohid'den aldı. Doğum yılı çok tartışmalıdır — silsile listeleri 846/1443, Özbek yerel literatürü 1470 verir — 19 Muharrem 970 hicride (1562/63) vefatı tutarlıdır.",
            "Kitob eteklerinde öğretti, hâlini gizledi, geçimini çiftçilikle sağladı ve hadis öğrettiği aktarılır. Oğlu Abdülbaki, Hacegi İmkenegi, halefi oldu."],
   works:"Günümüze ulaşan kitabı kesin tespit edilmiş değildir. Özbek kaynakları — doğrulanmış yazma değil, rivayet olarak — İbn Arabi etkisinde vahdet-i vücud üzerine bir risale yazdığını aktarır. Hatırlanan öğretisi pratiktir: susmak ve konuşmak her biri mevsiminde, ölçülülük ve Sünnet'e bağlılık.",
   sayings:[{text:"Susma vaktiyse sus; konuşma vakti gelince konuş. Bir yer bir işi yapman için uygunsa, yap.",note:"Kitob Nakşibendi âlimleri üzerine 2020 konferans bildirisinde aktarılan öğreti."}]},
  {history:["1512'de İmkena'da, bugünkü Hoca İlmkön'de doğdu; babasından, sonra Buhara ve Semerkant medreselerinde eğitim aldı. Silsile kaynakları sıkça Muhammed Hoca el-Amkanaki der; Özbek kaynakları Abdülbaki Hacegi Emkenegi der. 1600'de, yaklaşık doksan yaşında vefat etti.",
            "Hindistan'a gönderdiği Hoca Baki Billah'a icazeti, tarikatın Güney Asya tarihinin menteşesidir: Baki Billah'ın müridi Ahmed Sirhindi Müceddidiyye'yi kurdu. Oğlu Abdülkasım da halifelerindendi."],
   works:"Intikhāb az kitāb-i Nasama ('Rüzgârlar Kitabı'ndan Seçmeler) adlı eseri bir yazma indeksinde aktarılır; bir kısmı Özbekistan Şarkiyat Enstitüsü'nde (No. 500 XVII) korunur; bu katalog atfıdır, yayımlanmış tenkitli metin değildir. Öğretisi eski sessiz zikir yolunu ve hâlleri gizlemeyi izledi.",
   sayings:[{text:"Bu tarikatın isteği, kendini silinme ve fena hâline yöneltmendir; bu, Zat'ın saf nurunu almaya götürür.",note:"Altın Silsile geleneğinin bir derlemesinde aktarılan söz; ifade değişir."}]}
 ],
 timelineExtra:[
  ["V. 1400","Alaeddin Attar","Denov, Surhanderya","Bahaeddin'in damadı ve halefi","attar"],
  ["V. 1447","Ya'qub Çerhi","Tacikistan'da medfun","Attar ile Ahrar arasında; güzergâhın Özbekistan dışındaki tek boşluğu",""],
  ["1404–1490","Ubeydullah Ahrar","Semerkant","Tarikat Orta Asya'da hâkim olur","ahrar"],
  ["V. 1529/30","Muhammed Zohid","Vaxşuvor, Oltinsoy (yerel gelenek)","Ahrar'dan icazetli; kabir tespiti tartışmalı","zohid"],
  ["V. 1562/63","Derviş Muhammed","Hoca İsfiroz, Kitob","Zohid'in yeğeni ve halefi","darvesh"],
  ["1512–1600","Hacegi İmkenegi","Hoca İlmkön, Kitob","Baki Billah'ı Hindistan'a gönderdi","imkanagiy"]
 ],
 packageText:{name:"Altın Silsile — 12 türbe, 10 gün",
  tagline:"Buhara, Semerkant, Kitob ve güney: Özbekistan'daki on iki ana silsile türbesinin tamamı, kol ilavesi Dahbed ile.",
  priceRows:[["10 kişilik grup","Kişi başı $1.199–1.399"],["Özel, 2 misafir","Kişi başı $1.699–1.999"]],
  days:["Buhara: varış ve eski şehir, telaşsız.",
   "Yedi Pir I: Gijduvon, Revgar, Anjirbog ve Romitan.",
   "Yedi Pir II: Samos, Sukhar ve Qasri Orifon, Bahaeddin ile bitiş.",
   "Semerkant yolu: öğleden sonra Hoca Ahror külliyesi.",
   "Semerkant ve Dahbed: kol türbesi Mahdûm-i Âzam, ayrıca Şah-ı Zinde.",
   "Etekler üzerinden güneye, Kitob ve Şehrisebz'e.",
   "Kitob türbeleri: Oq-suv'da Derviş Muhammed ve Hoca İlmkön'de Hacegi İmkenegi.",
   "Güneye Denov'a uzun yol; varışta dinlenme. Yol süresi talepte teyit edilir.",
   "Denov ve Oltinsoy: Alaeddin Attar, sonra Vaxşuvor'da Muhammed Zohid'in yerel türbesi.",
   "Taşkent yönüne dönüş transferi; ayrılış. Kesin güzergâh talepte teyit edilir."],
  included:["Oteller (rahat sınıf; istek üzerine üstün)","Baştan sona özel ulaşım ve rehber","Günlük kahvaltı ve helal öğle yemekleri","Namaza göre ayarlanmış türbe ziyaretleri, Cuma'ya saygı"],
  excluded:["Uluslararası uçuşlar","Akşam yemekleri","Tek kişilik oda farkı (talepte fiyatlandırılır)"]},
 sourcesExtra:[
  "Encyclopaedia Iranica: 'Ahrar, Khwaja Obaydallah', 'Charkhi, Mawlana Ya'qub' ve 'Dahbidiya' (iranicaonline.org).",
  "UzA ve Maskanlar.uz: Hoca Alouddin Attor türbesi, Denov — Namozgoh mahallesi, 2019–20 türbesi, miras listesi (uza.uz; maskanlar.uz).",
  "Kaşkaderya turizmi (voha-turizm.uz): Oq-suv türbesi ve Abdülbaki Hacegi Emkenegi türbesi, Kitob ilçesi.",
  "Termiz Millî Kütüphanesi yerel tarih sayfaları ve ulusal miras listesi: Mevlâna Zohid türbesi, Vaxşuvor, Oltinsoy — yerel gelenek; silsile kaynakları Zohid'in kabrini Tacikistan Vahş'a koyar."
 ],
 wisdomExtra:[
  {text:"Sohbet teyit edilmiş bir sünnettir; yalnız da birlikte de her zaman koru.",attr:"Alaeddin Attar, aktarılan"},
  {text:"Başka bir Müslümanı memnun eden hizmet, vakit gerektirdiğinde zikirden önce gelebilir.",attr:"Ubeydullah Ahrar, aktarılan"},
  {text:"Susma vaktiyse sus; konuşma vakti gelince konuş.",attr:"Derviş Muhammed, aktarılan"},
  {text:"Kendini silinmeye yönelt, saf nur alınır.",attr:"Hacegi İmkenegi, aktarılan"}
 ]
},
ru: {
 labels:{
  beyondTitle:"За пределами Семи пиров — Золотая цепь в Узбекистане",
  beyondLede:"Силсила не закончилась в Касри Орифоне. Ещё пять наставников главной Золотой цепи погребены в Узбекистане — в Денау, Самарканде, Алтынсае и Китабе. Между Аттаром и Ахраром стоит Якуб Чархи, погребённый в Таджикистане, так что у узбекистанского маршрута есть один честный пробел.",
  countNote:"Сколько их — 12 или 13? Двенадцать наставников главной Золотой цепи погребены в Узбекистане: Семь пиров Бухары плюс Аттар, Ахрар, Захид, Дарвеш Мухаммад и Имканаги. Махдуми Азам в Дахбеде, близ Самарканда, — 13-я знаменитая накшбандийская святыня, но он принадлежит к ветви Дахбедия, а не к этой последовательности главной цепи, поэтому мы представляем его как добавление ветви. Официального списка «12 мест» нет; это цепь, как её дают источники. Одно определение спорно: многие источники цепи помещают могилу Мухаммада Захида в Вахше в Таджикистане, а узбекская местная традиция хранит его святыню в Вахшуворе в Алтынсае — мы показываем местную святыню и говорим об этом прямо.",
  mapTitle:"Карта — святыни с 8-й по 12-ю",
  mapLede:"Метки 8–12 в порядке силсилы. Метки, обозначенные приблизительными, показывают район города или села, а не измеренную точку святыни. Нажмите метку или имя, чтобы открыть страницу святыни.",
  noSaying:"Ни одного его изречения в именованном источнике, который мы можем проверить, не записано, поэтому мы не печатаем ничего, вместо того чтобы выдумывать.",
  filterPirs:"Святыни Золотой цепи",prevShrine:"Предыдущая святыня",nextShrine:"Следующая святыня"
 },
 pirText:[
  {name:"Алауддин Аттар",place:"Денау, Сурхандарья",century:"XIV век · ум. 1400",
   bio:"Ученик, зять и главный заместитель Бахауддина Накшбанда. После смерти наставника Аттар поселился в Чаганиане, в Денау, и сделал его накшбандийским центром; Якуб Чархи присоединился к нему там.",
   shrine:"Его могила — на кладбище Сармозор-ота в махалле Намозгох в Денау, местно называемая Шейх Аттор Вали или Остона Бува; рядом лежат его сын Хасан и внук Юсуф. В 2019–20 годах над местом погребения построен новый мавзолей. Это живое место молитвы — пожалуйста, посещайте с адабом."},
  {name:"Убайдуллах Ахрар (Ходжа Ахрор)",place:"Самарканд",century:"1404–1490",
   bio:"Наставник, при котором Накшбандия стала господствующим орденом Центральной Азии. Родился близ Ташкента, обучался у Якуба Чархи, поселился в Самарканде, занимался земледелием и торговлей, учреждал благотворительные вакфы и посредничал между тимуридскими царевичами.",
   shrine:"Погребён рядом со своей ханакой к югу от Самарканда. Нынешний комплекс Ходжа Ахрор — медресе, мечети, минарет и водоём — построен в основном в 1630–36 годах Надир Диван-Беги; от собственной ханаки Ахрара сохранились только фундаменты и мраморные панели. Предание говорит, что здесь долго хранился самаркандский Коран."},
  {name:"Мавлоно Мухаммад Захид",place:"Вахшувор, Алтынсайский район, Сурхандарья",century:"XV–XVI века · ум. 1529/30",
   bio:"Родственник Якуба Чархи, который, по известному рассказу, получил разрешение от Ходжи Ахрара при единственной встрече под деревом и больше с ним не встречался. Его племянник Дарвеш Мухаммад стал преемником. Узбекская традиция считает его 20-м звеном Золотой цепи.",
   shrine:"Местная традиция хранит его святыню в Вахшуворе Алтынсайского района, в национальном списке наследия с 2019 года; внесённое здание датировано XVIII веком. Честно: многие источники цепи помещают могилу Захида в Вахше в нынешнем Таджикистане, а вахшуворская святыня может смешивать его с позднейшим местным учёным. Мы посещаем её как местную святыню его имени, обозначенную как традиция, а не установленный факт."},
  {name:"Дарвеш Мухаммад",place:"Святыня Ок-сув, село Ходжа Исфароз, Китабский район, Кашкадарья",century:"Ум. 1562/63",
   bio:"Племянник, ученик и преемник Мухаммада Захида и отец Ходжаги Имканаги. Агиография помнит пятнадцать лет подвижничества, скрытое духовное состояние, пока он учил детей Корану, и жизнь земледелия и дозволенного заработка.",
   shrine:"Святыня Ок-сув в Ходжа Исфарозе, примерно в 17 км к юго-востоку от Китаба, где местная традиция помещает также шейха Шамсиддина и его сына Наджмиддина. Мечеть здесь всё ещё используется; медресе, по преданию, восходит ко времени Амира Темура. Купание в реке ради исцеления — народный обычай, а не учение тариката."},
  {name:"Ходжаги Имканаги (Абдулбокий)",place:"Село Ходжа Илмкон, Китабский район, Кашкадарья",century:"1512–1600",
   bio:"Сын и преемник Дарвеша Мухаммада, образованный в Бухаре и Самарканде в фикхе, хадисе и тафсире. Его решающим делом для цепи было разрешение Ходже Баки Биллаху и отправка его в Индию, через которого орден распространился по Южной Азии.",
   shrine:"Его комплекс на холме в Ходжа Илмконе, примерно в 12 км от Китаба, сформирован в 1601–05 годах его сыном Абдул Касимом: дахма, ханака, мечеть, медресе и остатки караван-сарая вокруг кладбища, со старинной чинарой. Отреставрирован в 2013 году. Пожалуйста, относитесь как к живому месту молитвы."}
 ],
 pirExtra:[
  {history:["Аттар женился на дочери Бахауддина и стал его главным заместителем (халифой). Когда Бахауддин умер в 1389 году, Аттар ушёл из Бухары на юг, в Чаганиан, и провёл там около одиннадцати лет, призвав Якуба Чархи присоединиться; Мухаммад Парса и его собственный сын Хасан Аттар также были среди его заместителей.",
            "Он умер в раджабе 802 года хиджры, в марте 1400 года, в Денау — некоторые поздние списки цепи дают 804/1402, а год рождения не надёжен. Денау остался накшбандийским центром благодаря ему."],
   works:"Ни одного произведения самого Аттара, как известно, не сохранилось. «Калимат-и Кудсия», записывающая изречения Бахауддина и иногда приписываемая ему, определена как компиляция Мухаммада Парсы; Парса также записал заметки из бесед Аттара, подчёркивавших трезвое осознание, безмолвный зикр и общение (сохбат).",
   sayings:[{text:"Беседа (сохбат) — подтверждённая сунна. Держитесь этой сунны всегда, в одиночестве или в общине.",note:"Передаётся как часть его последнего наставления в «Алтын Силсиле'ден Алтын Халкалар»."}]},
  {history:["Родившийся в 1404 году в Багистане близ Ташкента, Ахрар учился в Ташкенте, Самарканде и Герате и принял путь от Якуба Чархи в Чаганиане. С 1451 года он базировался в Самарканде, богатея землёй, торговлей и вакфами и живя, по репутации, очень просто.",
            "Он использовал это положение, чтобы защищать простых людей, посредничать между тимуридскими царевичами и финансировать общественные работы. У него было более одной линии преемников: Мухаммад Кази ведёт к Махдуми Азаму и ветви Дахбедия, а главная цепь продолжается через Мухаммада Захида. Джами был среди его учеников. Он умер в 1490 году; годы хиджры на его надгробии даны как 805–896."],
   works:"Обычно перечисляют три коротких трактата — «Фикарат ал-арифин» (приписывается ему), «Рисала-йи Валидия», написанную по просьбе отца и позже переложенную в стихи по-тюркски Бабуром, и «Хавраия» — плюс многие сохранившиеся письма. Его учение соединяло заработок и земледелие с путём: внешне занят, внутренне невозмутим.",
   sayings:[{text:"Нам поручено другое дело: защищать мусульман от зла угнетателей, и для этого мы должны иметь дело с царями.",note:"Передаваемое изречение, цитируемое Хамидом Алгаром из агиографической традиции Ахрара."},
            {text:"Служение, радующее другого мусульманина, имеет преимущество перед зикром и медитацией, когда момент требует.",note:"Пересказ его передаваемого учения о служении в источниках учеников."}]},
  {history:["Источники цепи дают его даты как 852–936 годы хиджры (родился в 1448/49, умер в 1529/30); узбекская местная литература даёт около 1460–1530. Он был родственником Якуба Чархи — по одному рассказу, сыном его дочери — сначала обучался у преемника Чархи, затем получил разрешение от Ахрара.",
            "Где он погребён, спорно. Основные источники цепи помещают его могилу в Вахше в нынешнем Таджикистане; узбекская традиция определяет святыню в Вахшуворе в Алтынсае как его, и возможно смешение с позднейшим вахшуворским учёным того же имени. Мы представляем местную святыню честно как традицию."],
   works:"Ни одного надёжно документированного произведения Мухаммада Захида Золотой цепи не известно. Узбекские страницы приписывают «Тадживизи турки», о чтении Корана по-тюркски, некоему Мавлонои Захиду из Вахшувора, но тот автор, по-видимому, принадлежит к позднейшему веку, поэтому мы не приписываем произведение ему.",
   sayings:[]},
  {history:["Дарвеш Мухаммад принял путь от своего дяди по матери Мухаммада Захида. Год рождения сильно спорен — списки цепи дают 846/1443, узбекская местная литература 1470 — а смерть 19 мухаррама 970 года хиджры (1562/63) последовательна.",
            "Он учил в предгорьях Китаба, скрывал своё состояние, жил земледелием и, по сообщениям, преподавал хадис. Его сын Абдулбокий, Ходжаги Имканаги, стал преемником."],
   works:"Ни одной сохранившейся книги его надёжно не определено. Узбекские источники сообщают — как сообщение, а не проверенную рукопись — что он написал трактат о вахдат ал-вуджуд под влиянием Ибн Араби. Его памятное учение практично: молчание и речь каждое в свой срок, умеренность и приверженность Сунне.",
   sayings:[{text:"Когда время молчать, молчи; когда приходит время говорить, говори. Когда место подходит тебе сделать что-то, делай.",note:"Передаваемое учение, цитируемое в докладе конференции 2020 года о китабских накшбандийских учёных."}]},
  {history:["Родившийся в 1512 году в Имкане, нынешнем Ходжа Илмконе, он обучался у отца, затем в медресе Бухары и Самарканда. Источники цепи часто называют его Мухаммад Ходжа ал-Амканаки; узбекские источники — Абдулбокий Ходжаги Эмканаги. Он умер в 1600 году, около девяноста лет.",
            "Его разрешение Ходже Баки Биллаху, которого он отправил в Индию, — шарнир, на котором поворачивается южноазиатская история ордена: ученик Баки Биллаха Ахмад Сирхинди основал Муджаддидию. Его сын Абдул Касим также был среди заместителей."],
   works:"Произведение под названием «Интихаб аз китаб-и Насама» («Избранное из Книги ветров») сообщается в рукописном указателе, часть сохранена в Институте востоковедения Узбекистана (№ 500 XVII); это каталожная атрибуция, а не опубликованный критический текст. Его учение следовало старому пути безмолвного зикра и сокрытию духовных состояний.",
   sayings:[{text:"Требование этого ордена — направить себя к состоянию стирания и уничтожения, что ведёт к получению чистого света Сущности.",note:"Передаваемое изречение в благочестивой компиляции традиции Золотой цепи; формулировка варьируется."}]}
 ],
 timelineExtra:[
  ["Ум. 1400","Алауддин Аттар","Денау, Сурхандарья","Зять и преемник Бахауддина","attar"],
  ["Ум. 1447","Якуб Чархи","погребён в Таджикистане","Между Аттаром и Ахраром; единственный пробел маршрута вне Узбекистана",""],
  ["1404–1490","Убайдуллах Ахрар","Самарканд","Орден становится господствующим в Центральной Азии","ahrar"],
  ["Ум. 1529/30","Мухаммад Захид","Вахшувор, Алтынсай (местная традиция)","Разрешён Ахраром; определение могилы спорно","zohid"],
  ["Ум. 1562/63","Дарвеш Мухаммад","Ходжа Исфароз, Китаб","Племянник и преемник Захида","darvesh"],
  ["1512–1600","Ходжаги Имканаги","Ходжа Илмкон, Китаб","Отправил Баки Биллаха в Индию","imkanagiy"]
 ],
 packageText:{name:"Золотая цепь — 12 святынь, 10 дней",
  tagline:"Бухара, Самарканд, Китаб и юг: все двенадцать святынь главной цепи в Узбекистане, с Дахбедом как добавлением ветви.",
  priceRows:[["Группа из 10","$1 199–1 399 с человека"],["Частно, 2 гостя","$1 699–1 999 с человека"]],
  days:["Бухара: прибытие и старый город, без спешки.",
   "Семь пиров I: Гиждуван, Ревгар, Анжирбог и Ромитан.",
   "Семь пиров II: Самос, Сухар и Касри Орифон, завершение у Бахауддина.",
   "Дорога в Самарканд: комплекс Ходжа Ахрор днём.",
   "Самарканд и Дахбед: Махдуми Азам, святыня ветви, плюс Шахи-Зинда.",
   "На юг в Китаб и Шахрисабз через предгорья.",
   "Святыни Китаба: Дарвеш Мухаммад в Ок-суве и Ходжаги Имканаги в Ходжа Илмконе.",
   "Долгая дорога на юг в Денау; отдых по прибытии. Время дороги подтверждается при запросе.",
   "Денау и Алтынсай: Алауддин Аттар, затем местная святыня Мухаммада Захида в Вахшуворе.",
   "Обратный трансфер в сторону Ташкента; отъезд. Точный маршрут подтверждается при запросе."],
  included:["Отели (комфортный уровень; повышенный по запросу)","Частный транспорт и гид на всём пути","Ежедневный завтрак и халяльные обеды","Посещения святынь с ритмом для молитвы, с уважением к пятнице"],
  excluded:["Международные перелёты","Ужины","Доплата за одноместное размещение (по запросу)"]},
 sourcesExtra:[
  "Encyclopaedia Iranica: «Ahrar, Khwaja Obaydallah», «Charkhi, Mawlana Ya'qub» и «Dahbidiya» (iranicaonline.org).",
  "UzA и Maskanlar.uz: святыня Ходжа Алоуддин Аттор, Денау — махалля Намозгох, мавзолей 2019–20, список наследия (uza.uz; maskanlar.uz).",
  "Туризм Кашкадарьи (voha-turizm.uz): святыня Ок-сув и святыня Абдулбокий Ходжаги Эмканаги, Китабский район.",
  "Краеведческие страницы Термезской национальной библиотеки и национальный список наследия: святыня Мавлоно Захид, Вахшувор, Алтынсай — местная традиция; источники цепи помещают могилу Захида в Вахше, Таджикистан."
 ],
 wisdomExtra:[
  {text:"Беседа (сохбат) — подтверждённая сунна; держитесь её всегда, в одиночестве или вместе.",attr:"Алауддин Аттар, передаётся"},
  {text:"Служение, радующее другого мусульманина, может иметь преимущество перед зикром, когда момент требует.",attr:"Убайдуллах Ахрар, передаётся"},
  {text:"Когда время молчать, молчи; когда приходит время говорить, говори.",attr:"Дарвеш Мухаммад, передаётся"},
  {text:"Направь себя к стиранию себя, и чистый свет будет получен.",attr:"Ходжаги Имканаги, передаётся"}
 ]
},
uz: {
 labels:{
  beyondTitle:"Yetti Pirdan keyin — Özbekistondagi Oltin silsila",
  beyondLede:"Silsila Qasri Orifonda tugamagan. Asosiy Oltin silsilaning yana beş murşidi Özbekistonda dafn etilgan — Denov, Samarqand, Oltinsoy va Kitobda. Attor bilan Ahror orasida Tojikistonda dafn etilgan Yaqub Çarxiy turadi, şunıŋ uçun Özbekiston yönalişida bitta halol boşliq bor.",
  countNote:"Neçta — 12 mi, 13 mi? Asosiy Oltin silsilaning ön ikki murşidi Özbekistonda dafn etilgan: Buxoroning Yetti Piri hamda Attor, Ahror, Zohid, Darveş Muhammad va Imkanagiy. Samarqand yaqinidagi Dahbedda Maxdumi A'zam meşhur 13-naqşbandiy ziyoratgohni taşkil etadi, ammo u Dahbediya tarmoğiga tegışli, bu asosiy silsila tartibiga emas, şunıŋ uçun uni tarmoq qoşimçasi sifatida taqdim etamiz. Rasmiy «12 maskan» röyxati yöq; bu manbalar bergan silsila. Bitta aniqlaş tartışmalı: köp silsila manbalari Muhammad Zohid qabrini Tojikistondagi Vaxşga qöyadi, özbek mahalliy an'anasi esa uning ziyoratgohini Oltinsoydagi Vaxşuvorda saqlaydi — mahalliy ziyoratgohni körsatamiz va buni oçiq aytamiz.",
  mapTitle:"Xarita — 8-dan 12-gaça ziyoratgohlar",
  mapLede:"8–12 belgilar silsila tartibida. Taxminiy deb belgilangan nuqtalar ölçangan ziyoratgoh nuqtasini emas, şahar yoki qişloq hududini körsatadi. Ziyoratgoh sahifasini oçiş uçun belgi yoki ismni bosing.",
  noSaying:"Tekşira oladigan nomlangan manbada uning birorta sözü yozilmagan, şunıŋ uçun öylab topmasdan heç narsa çop etmaymiz.",
  filterPirs:"Oltin silsila ziyoratgohlari",prevShrine:"Oldingi ziyoratgoh",nextShrine:"Keyingi ziyoratgoh"
 },
 pirText:[
  {name:"Xoja Alouddin Attor",place:"Denov, Surxondaryo",century:"XIV asr · vaf. 1400",
   bio:"Bahouddin Naqşbandning şogirdi, kuyovi va boş xalifasi. Ustozining vafotidan keyin Attor Çağaniyonda, Denovda joylaşdi va uni naqşbandiy markazga aylantirdi; Yaqub Çarxiy u yerda unga qoşildi.",
   shrine:"Uning qabri Denovning Namozgoh mahallasidagi Sarmozor ota qabristonida, mahalliylar uni Şayx Attor Valiy yoki Ostona Buva deb ataydi; ögli Hasan va nabirasi Yusuf yaqinida yotadi. 2019–20-yillarda dafn joyi ustida yangi maqbara qurildi. Bu tirik ibodat joyi — iltimos, adab bilan ziyorat qiling."},
  {name:"Xoja Ahror Valiy",place:"Samarqand",century:"1404–1490",
   bio:"Uning davrida Naqşbandiya Markaziy Osiyoning yetakçi tariqatiga aylangan murşid. Toşkent yaqinida tuğilib, Yaqub Çarxiyda ta'lim olgan Ahror Samarqandda joylaşdi, dehqonçilik va savdo qildi, xayriya vaqflari tuzdi hamda temuriy şaxzodalar orasida vositaçilik qildi.",
   shrine:"U Samarqand janubidagi xonaqohi yonida dafn etilgan. Hozirgi Xoja Ahror majmuasi — madrasa, masjidlar, minora va hovuz — asosan 1630–36-yillarda Nodir Devonbegi tomonidan qurilgan; Ahrorning öz xonaqohidan faqat poydevor va marmar lavhalar saqlangan. An'anaga köra Samarqand Qur'oni uzoq vaqt şu yerda saqlangan."},
  {name:"Mavlono Muhammad Zohid",place:"Vaxşuvor, Oltinsoy tumani, Surxondaryo",century:"XV–XVI asr · vaf. 1529/30",
   bio:"Yaqub Çarxiyning qarindoşi; meşhur rivoyatga köra Xoja Ahrordan daraxt ostidagi bitta uçraşuvda ijozat olgan va boşqa uçraşmagan. Jiyani Darveş Muhammad uning vorisi bölgan. Özbek an'anasi uni Oltin silsilaning 20-halqasi deb hisoblaydi.",
   shrine:"Mahalliy an'ana uning ziyoratgohini Oltinsoy tumanining Vaxşuvorida saqlaydi, 2019-yildan milliy meros röyxatida; röyxatdagi bino XVIII asrga tegışli deb belgilanadi. Halol aytamiz: köp silsila manbalari Zohid qabrini hozirgi Tojikistondagi Vaxşga qöyadi, Vaxşuvor ziyoratgohi esa uni keyinroqdagi mahalliy olim bilan aralaştirişi mumkin. Uni an'ana deb belgilab, aniq fakt emas, uning nomidagi mahalliy ziyoratgoh sifatida ziyorat qilamiz."},
  {name:"Darveş Muhammad",place:"Oq-suv ziyoratgohi, Xoja Isfaroz qişloği, Kitob tumani, Qaşqadaryo",century:"Vaf. 1562/63",
   bio:"Muhammad Zohidning jiyani, şogirdi va vorisi, Xojagi Imkanagiyning otasi. Manoqiblar ön beş yillik riyozatni, bolalarga Qur'on örgetayotganda yaşirin botiniy holatni hamda dehqonçilik va halol tirikçilik hayotini eslaydi.",
   shrine:"Kitobdan taxminan 17 km janubi-şarqdagi Xoja Isfarozdagi Oq-suv ziyoratgohi, mahalliy an'ana Şayx Şamsiddin va uning ögli Najmiddinni ham şu yerga qöyadi. Bu yerda masjid hali ham işlatiladi; madrasa an'anaga köra Amir Temur davridan qolgan. Davo uçun daryoda çömiş xalq odati, tariqat ta'limi emas."},
  {name:"Xojagi Imkanagiy (Abdulboqiy)",place:"Xoja Ilmkon qişloği, Kitob tumani, Qaşqadaryo",century:"1512–1600",
   bio:"Darveş Muhammadning ögli va vorisi, Buxoro va Samarqandda fiqh, hadis va tafsir örgangan. Silsila uçun hal qiluvçi işi Xoja Boqiy Billahga ijozat berib Hindistonga yuborişi bölgan, u orqali tariqat Janubiy Osiyoga tarqalgan.",
   shrine:"Kitobdan taxminan 12 km uzoqdagi Xoja Ilmkondagi tepalik majmuasi ögli Abdul Qosim tomonidan 1601–05-yillarda şakllangan: qabriston atrofida daxma, xonaqoh, masjid, madrasa va karvonsaroy qoldiqlari, qadimiy çinor bilan. 2013-yilda ta'mirlangan. Iltimos, tirik ibodat joyi deb biling."}
 ],
 pirExtra:[
  {history:["Attor Bahouddinning qiziga uylangan va uning boş xalifasi bölgan. Bahouddin 1389-yilda vafot etganda Attor Buxorodan janubga, Çağaniyonga ketgan va u yerda taxminan ön bir yil ötkazgan, Yaqub Çarxiyni yoniga çaqirgan; Muhammad Porso va öz ögli Hasan Attor ham xalifalaridan bölgan.",
            "U 802-hijriy rajabda, 1400-yil martda Denovda vafot etgan — ba'zi keyingi silsila röyxatlari 804/1402 beradi, tuğilgan yili aniq emas. Denov u sababli naqşbandiy markaz bölib qolgan."],
   works:"Attorning özidan qolgan asar ma'lum emas. Bahouddin sözlarini yozgan va ba'zan unga nisbat beriladigan Kalimāt-i Qudsiyya Muhammad Porso tuplami deb aniqlangan; Porso Attor suhbatlaridan ham qaydlar yozgan, ular huşyor anglaş, jim zikr va suhbatni ta'kidlagan.",
   sayings:[{text:"Suhbat tasdiqlangan sunnatdir. Yolgiz bölsangiz ham, jamoa bilan bölsangiz ham bu sunnatga har doim amal qiling.",note:"Altın Silsile'den Altın Halkalar asarida uning sönggi vasiyati qismi sifatida rivoyat qilinadi."}]},
  {history:["1404-yilda Toşkent yaqinidagi Boğistonda tuğilgan Ahror Toşkent, Samarqand va Hirotda öqigan, yölni Çağaniyonda Yaqub Çarxiydan olgan. 1451-yildan Samarqandda turgan, yer, savdo va vaqflar orqali boyigan, özi esa rivoyatga köra juda sodda yaşagan.",
            "U bu mavqeni oddiy odamlarni himoya qiliş, temuriy şaxzodalar orasida vositaçilik va jamoat işlarini moliyalaştiriş uçun işlatgan. Uning bir neça voris çiziği bölgan: Muhammad Qozi Maxdumi A'zam va Dahbediya tarmoğiga olib boradi, asosiy silsila esa Muhammad Zohid orqali davom etadi. Jomiy şogirdlaridan bölgan. U 1490-yilda vafot etgan; qabr toşidagi hijriy yillar 805–896 deb beriladi."],
   works:"Odatda uç qisqa risola sanaladi — unga nisbat beriladigan Fiqarāt al-ʿārifīn, otasi iltimosi bilan yozilgan va keyin Bobur tomonidan turkiy nazmga aylantirilgan Risāla-yi Vālidiyya hamda Ḥawrā'iyya — yana köp saqlangan xatlar. Uning ta'limi tirikçilik va dehqonçilikni yöl bilan birlaştirgan: taşqarida band, içkarida bezovta emas.",
   sayings:[{text:"Bizga boşqa vazifa yuklatilgan: musulmonlarni zolimlar yomonligidan himoya qiliş, buning uçun podşohlar bilan muomala qilişimiz kerak.",note:"Hamid Algar Ahror manqibaviy an'anasidan keltirgan rivoyat söz."},
            {text:"Boşqa musulmonni xursand qiladigan xizmat, vaqt talab qilsa, zikr va muraqabadan oldin turadi.",note:"Şogird manbalaridagi xizmat haqidagi rivoyat ta'limining qayta bayoni."}]},
  {history:["Silsila manbalari uning sanalarini 852–936-hijriy beradi (1448/49 tuğilgan, 1529/30 vafot); özbek mahalliy adabiyoti taxminan 1460–1530 beradi. U Yaqub Çarxiyning qarindoşi bölgan — bir rivoyatga köra qizining ögli — avval Çarxiy vorisidan ta'lim olgan, keyin Ahrordan ijozat olgan.",
            "Qayerda dafn etilgani tartışmalı. Asosiy silsila manbalari qabrini hozirgi Tojikistondagi Vaxşga qöyadi; özbek an'anasi Oltinsoydagi Vaxşuvor ziyoratgohini uning deb biladi va şu nomdagi keyinroqdagi Vaxşuvor olimi bilan aralaşişi mumkin. Mahalliy ziyoratgohni halol an'ana sifatida taqdim etamiz."],
   works:"Oltin silsila Muhammad Zohidining aniq hujjatlangan asari ma'lum emas. Özbek sahifalar turkiy Qur'on qiroati haqidagi Tajvizi turki asarini Vaxşuvorlik Mavlonoiy Zohidga nisbat beradi, ammo u muallif keyinroqdagi asrga tegışli körinadi, şunıŋ uçun asarni unga da'vo qilmaymiz.",
   sayings:[]},
  {history:["Darveş Muhammad yölni togasi Muhammad Zohiddan olgan. Tuğilgan yili juda tartışmalı — silsila röyxatlari 846/1443, özbek mahalliy adabiyoti 1470 beradi — 970-hijriy 19-muharramdagi (1562/63) vafoti esa izçil.",
            "U Kitob etaklarida örgetgan, holatini yaşirgan, dehqonçilik bilan tirikçilik qilgan va hadis örgetgani rivoyat qilinadi. Ögli Abdulboqiy, Xojagi Imkanagiy, vorisi bölgan."],
   works:"Saqlangan kitobi aniq belgilanmagan. Özbek manbalar — tekşirilgan qölyozma emas, rivoyat sifatida — Ibn Arabiy ta'sirida vahdat al-vujud haqida risola yozganini xabar qiladi. Esda qolgan ta'limi amaliy: jimlik va söz har biri öz vaqtida, me'yor va Sunnatga bağliqlik.",
   sayings:[{text:"Jim turiş vaqti bölsa, jim turing; sözlaş vaqti kelsa, sözlaşing. Bir joy bir işni qilişingiz uçun mos bölsa, qiling.",note:"Kitob naqşbandiy olimlari haqidagi 2020-konferensiya maqolasida keltirilgan rivoyat ta'lim."}]},
  {history:["1512-yilda Imkanada, hozirgi Xoja Ilmkonda tuğilgan, otasidan, keyin Buxoro va Samarqand madrasalarida ta'lim olgan. Silsila manbalari köpinça uni Muhammad Xoja al-Amkanagiy deydi; özbek manbalar Abdulboqiy Xojagi Emkanagiy deydi. U 1600-yilda, taxminan toqson yaşda vafot etgan.",
            "Hindistonga yuborgan Xoja Boqiy Billahga ijozati tariqatning Janubiy Osiyo tarixi menteşasi: Boqiy Billah şogirdi Ahmad Sirhindiy Mujaddidiyani asoslagan. Ögli Abdul Qosim ham xalifalaridan bölgan."],
   works:"Intikhāb az kitāb-i Nasama («Şamollar kitabidan tanlanganlar») nomli asar qölyozma körsatkiçida xabar qilinadi, qismi Özbekiston Şarqşunoslik institutida (500 XVII) saqlanadi; bu katalog nisbati, naşr etilgan tanqidiy matn emas. Uning ta'limi eski jim zikr yöli va botiniy holatlarni yaşirişga ergaşgan.",
   sayings:[{text:"Bu tariqat talabi özingizni yoq boliş va fano holatiga yönaltiriş, bu Zotning sof nurini qabul qilişga olib boradi.",note:"Oltin silsila an'anasi toplamida rivoyat söz; ifoda özgaradi."}]}
 ],
 timelineExtra:[
  ["Vaf. 1400","Xoja Alouddin Attor","Denov, Surxondaryo","Bahouddinning kuyovi va vorisi","attar"],
  ["Vaf. 1447","Yaqub Çarxiy","Tojikistonda dafn etilgan","Attor bilan Ahror orasida; yönalişning Özbekistondan taşqaridagi yagona boşliği",""],
  ["1404–1490","Xoja Ahror Valiy","Samarqand","Tariqat Markaziy Osiyoda yetakçi böladi","ahrar"],
  ["Vaf. 1529/30","Mavlono Muhammad Zohid","Vaxşuvor, Oltinsoy (mahalliy an'ana)","Ahrordan ijozatli; qabr aniqlaşi tartışmalı","zohid"],
  ["Vaf. 1562/63","Darveş Muhammad","Xoja Isfaroz, Kitob","Zohidning jiyani va vorisi","darvesh"],
  ["1512–1600","Xojagi Imkanagiy","Xoja Ilmkon, Kitob","Boqiy Billahni Hindistonga yuborgan","imkanagiy"]
 ],
 packageText:{name:"Oltin silsila — 12 ziyoratgoh, 10 kun",
  tagline:"Buxoro, Samarqand, Kitob va janub: Özbekistondagi ön ikki asosiy silsila ziyoratgohining barçasi, tarmoq qoşimçasi Dahbed bilan.",
  priceRows:[["10 kişilik guruh","Kişi boşiga $1 199–1 399"],["Xususiy, 2 mehmon","Kişi boşiga $1 699–1 999"]],
  days:["Buxoro: yetib keliş va eski şahar, şoşilmasdan.",
   "Yetti Pir I: Ğijduvon, Revgar, Anjirboğ va Romitan.",
   "Yetti Pir II: Samos, Suxar va Qasri Orifon, Bahouddin bilan yakun.",
   "Samarqandga yöl: kundan keyin Xoja Ahror majmuasi.",
   "Samarqand va Dahbed: Maxdumi A'zam, tarmoq ziyoratgohi, yana Şohi Zinda.",
   "Eteklardan janubga, Kitob va Şahrisabzga.",
   "Kitob ziyoratgohlari: Oq-suvda Darveş Muhammad va Xoja Ilmkonda Xojagi Imkanagiy.",
   "Janubga Denovga uzun yöl; yetib kelganda dam. Yöl vaqti sörovda tasdiqlanadi.",
   "Denov va Oltinsoy: Xoja Alouddin Attor, keyin Vaxşuvorda Muhammad Zohid mahalliy ziyoratgohi.",
   "Toşkent tomon qaytiş transferi; jönab ketiş. Aniq yönaliş sörovda tasdiqlanadi."],
  included:["Mehmonxonalar (qulay daraja; sörov böyıça yuqori)","Butun yöl xususiy transport va gid","Har kuni nonuşta va halol tuşliklar","Namozga moslangan ziyoratgoh taşriflari, juma hurmat qilinadi"],
  excluded:["Xalqaro parvozlar","Keçki ovqatlar","Bir kişilik xona qoşimçasi (sörovda narxlanadi)"]},
 sourcesExtra:[
  "Encyclopaedia Iranica: «Ahrar, Khwaja Obaydallah», «Charkhi, Mawlana Ya'qub» va «Dahbidiya» (iranicaonline.org).",
  "UzA va Maskanlar.uz: Xoja Alouddin Attor ziyoratgohi, Denov — Namozgoh mahallasi, 2019–20 maqbarasi, meros röyxati (uza.uz; maskanlar.uz).",
  "Qaşqadaryo turizmi (voha-turizm.uz): Oq-suv ziyoratgohi va Abdulboqiy Xojagi Emkanagiy ziyoratgohi, Kitob tumani.",
  "Termiz Milliy kutubxonasi ölkaşunoslik sahifalari va milliy meros röyxati: Mavlono Zohid ziyoratgohi, Vaxşuvor, Oltinsoy — mahalliy an'ana; silsila manbalari Zohid qabrini Tojikiston Vaxşiga qöyadi."
 ],
 wisdomExtra:[
  {text:"Suhbat tasdiqlangan sunnatdir; yolgiz ham, birga ham har doim saqlang.",attr:"Xoja Alouddin Attor, rivoyat"},
  {text:"Boşqa musulmonni xursand qiladigan xizmat, vaqt talab qilsa, zikrdan oldin turişi mumkin.",attr:"Xoja Ahror Valiy, rivoyat"},
  {text:"Jim turiş vaqti bölsa, jim turing; sözlaş vaqti kelsa, sözlaşing.",attr:"Darveş Muhammad, rivoyat"},
  {text:"Özingizni yoq bolişga yönaltiring, sof nur qabul qilinadi.",attr:"Xojagi Imkanagiy, rivoyat"}
 ]
}
},
photos:{attar:[{img:"https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/%D0%A5%D0%BE%D0%B6%D0%B0_%D0%90%D0%BB%D0%BE%D1%83%D0%B4%D0%B4%D0%B8%D0%BD_%D0%90%D1%82%D1%82%D0%BE%D1%80_%D0%B7%D0%B8%D1%91%D1%80%D0%B0%D1%82%D0%B3%D0%BE%D2%B3%D0%B817.jpg/960px-%D0%A5%D0%BE%D0%B6%D0%BE_%D0%90%D0%BB%D0%BE%D1%83%D0%B4%D0%B4%D0%B8%D0%BD_%D0%90%D1%82%D1%82%D0%BE%D1%80_%D0%B7%D0%B8%D1%91%D1%80%D0%B0%D1%82%D0%B3%D0%BE%D2%B3%D0%B817.jpg",credit:"Jonibek Qo'zimurodov, CC BY-SA 4.0, Wikimedia Commons"}],ahrar:[{img:"https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Madrasah_Khoja_Ahrar_4703.JPG/960px-Madrasah_Khoja_Ahrar_4703.JPG",credit:"Bobyrr, CC BY-SA 4.0, Wikimedia Commons"},{img:"https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/Khoja_Ahrar_entrance.jpg/960px-Khoja_Ahrar_entrance.jpg",credit:"GMM, CC BY-SA 3.0, Wikimedia Commons"}]}
};
// Merge into the site data structures.
(function(){
  if (typeof SITE==="undefined" || typeof I18N==="undefined" || typeof ENRICH==="undefined") return;
  SITE.pirs = SITE.pirs.concat(CHAIN.shrines);
  SITE.packages = SITE.packages.concat([{id:"golden",priceKey:"golden"}]);
  Object.keys(CHAIN.i18n).forEach(function(l){
    var c = CHAIN.i18n[l];
    I18N[l].pirText = I18N[l].pirText.concat(c.pirText);
    I18N[l].packagesText = I18N[l].packagesText.concat([c.packageText]);
    I18N[l].ui.filters.pirs = c.labels.filterPirs;
    ENRICH.i18n[l].pirExtra = ENRICH.i18n[l].pirExtra.concat(c.pirExtra);
    ENRICH.i18n[l].timeline = ENRICH.i18n[l].timeline.concat(c.timelineExtra);
    ENRICH.i18n[l].sources = ENRICH.i18n[l].sources.concat(c.sourcesExtra);
    ENRICH.i18n[l].wisdomExtra = ENRICH.i18n[l].wisdomExtra.concat(c.wisdomExtra);
  });
  Object.keys(CHAIN.photos).forEach(function(id){ ENRICH.photos[id]=CHAIN.photos[id]; });
  CHAIN.shrines.forEach(function(s){ if(!ENRICH.photos[s.id]) ENRICH.photos[s.id]=[]; });
  // Khoja Ahrar gallery photo becomes shrine 9.
  ENRICH.galleryExtra.forEach(function(g){
    if (g.place==="khojaahror"){ g.cat="pirs"; g.pir=8; delete g.place; }
  });
})();
// Tier 2 — more Naqshbandi shrines beyond the chain (not silsila-numbered).
// Sayfiddin Bakharzi was researched and dropped: Kubrawiyya, pre-Naqshbandi.
CHAIN.tier2 = {
shrines:[
 {id:"parsa",lat:39.774609,lng:64.422985,approx:false,img:null,
  photoSource:"https://uzbekistan.travel/uz/o/gijduvon-viloyatining-diqqatga-sazovor-joylariga-sayohat/"},
 {id:"chorbakr",lat:39.77444,lng:64.33444,approx:false,
  img:"https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/Chor-Bakr_Mausoleum_03.jpg/960px-Chor-Bakr_Mausoleum_03.jpg",
  credit:"Bgag (Bernard Gagnon), CC0, Wikimedia Commons",
  creditUrl:"https://commons.wikimedia.org/wiki/File:Chor-Bakr_Mausoleum_03.jpg"},
 {id:"dahbed",lat:39.762659,lng:66.917296,approx:false,
  img:"https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Makhdumi_Azam_Mausoleum_02.jpg/960px-Makhdumi_Azam_Mausoleum_02.jpg",
  credit:"Shukhrat Sadiev, CC BY-SA 4.0, Wikimedia Commons",
  creditUrl:"https://commons.wikimedia.org/wiki/File:Makhdumi_Azam_Mausoleum_02.jpg"},
 {id:"sufiolloyor",lat:38.328896,lng:67.621684,approx:true,img:null,
  photoSource:"https://tridm.uz/en/guides/unified-texts/?r=surxondaryo&o=16"}
],
i18n:{
en:{labels:{title:"More Naqshbandi shrines",lede:"Beyond the chain: four well-documented Naqshbandi places pilgrims often ask for. They are not numbered in the silsila — Maxdumi A'zam is the 13th famous shrine, of the Dahbediya branch.",
 mapTitle:"Map — more shrines",mapLede:"Unnumbered pins; approximate pins show the village area. Click a pin or a name to open the page.",
 addon:"Add-on days: Parsa and Chor Bakr fit a Bukhara day, Dahbed a Samarkand day, and Sufi Olloyor the southern leg — added to any package and quoted on enquiry."},
 items:[
 {name:"Muhammad Parsa — madrasa and symbolic tomb",place:"Bukhara old town",century:"c.1345/48–1419/20",
  bio:"Bahauddin Naqshband's leading disciple, given the epithet Parsa, 'the pious', and author of the Risala-yi Qudsiyya recording his master's teachings.",
  history:"Parsa died on hajj in 1419/20 and is buried in Jannat al-Baqi in Medina — not in Bukhara. His Timurid madrasa and mosque in Bukhara, first mentioned in a waqf deed of 1407/08, contain a symbolic tomb; his relatives lie in its gurkhana.",
  shrine:"The heritage-listed complex on Khoja Porso street is visited as a pilgrimage place. We say plainly: symbolic tomb — Parsa himself rests in Medina. Please visit with adab."},
 {name:"Chor Bakr — Juybari necropolis",place:"Sumitan, about 5 km west of Bukhara",century:"16th century complex",
  bio:"Family necropolis of the Juybari shaykhs, hereditary Naqshbandi leaders of Bukhara. Khoja Muhammad Islam Juybari (d.1563), deputy of Maxdumi A'zam, headed the order and backed Abdullah Khan II.",
  history:"The walled 'city of the dead' grew around the tomb of Abu Bakr Sa'd (d.970), claimed ancestor of the family. Abdullah Khan II ordered the mosque, madrasa and khanqah in 1558–59, completed by 1569, with a tree-lined avenue from Bukhara.",
  shrine:"A restored, active pilgrimage site, inscribed in 2023 in the UNESCO Silk Roads: Zarafshan–Karakum Corridor. Family hazira courtyards fill the walls; please keep voices low."},
 {name:"Maxdumi A'zam Dahbed — the 13th shrine",place:"Dahbed, near Samarkand",century:"1461–1542",
  bio:"Sayyid Ahmad Khojagi Kasani, disciple of Muhammad Qazi in Khoja Ahrar's line and founder of the Dahbediya hereditary branch — hence the 13th famous shrine, beside the twelve of the main chain.",
  history:"He moved to Dahbed at Janibek Sultan's invitation and died there in 1542. Yalangtush Bahodir built the shrine in 1619: twelve-domed khanqah, Friday mosque and the great marble dahma with his and his descendants' tombstones.",
  shrine:"In sanctity second only to Khoja Ahrar in the Samarkand region. A large reconstruction began in 2025–26, so visitor arrangements may differ from older photographs; we confirm before travel. A living prayer site — adab, please."},
 {name:"Sufi Olloyor (Sufi Allahyar)",place:"Katta Vaxshuvor, Oltinsoy district, Surkhandarya",century:"c.1644–1721 (dates disputed)",
  bio:"Naqshbandiyya-Mujaddidiyya shaykh and Turkic and Persian Sufi poet, author of Sabotul ojizin and Maslakul muttaqin, still read across Central Asia.",
  history:"Educated in Bukhara, he settled at Katta Vaxshuvor about 1710 and died and was buried there. The mausoleum and mosque stand by the Vaxshuvor stream; an inscription is read as completed in 1713, though parts may be older and later repaired.",
  shrine:"A protected, much-visited local shrine, on the national heritage list since 2019, a short way from Muhammad Zohid's local shrine at Vaxshuvor. Our map pin is approximate, village-level. Please visit with adab."}
 ]},
id:{labels:{title:"Makam Naqsyabandiyah lainnya",lede:"Melampaui rantai: empat tempat Naqsyabandiyah terdokumentasi baik yang sering ditanyakan peziarah. Mereka tidak dinomori dalam silsilah — Maxdumi A'zam adalah makam terkenal ke-13, dari cabang Dahbediya.",
 mapTitle:"Peta — makam lainnya",mapLede:"Penanda tanpa nomor; penanda perkiraan menunjukkan kawasan desa. Klik penanda atau nama untuk membuka halaman.",
 addon:"Hari tambahan: Parsa dan Chor Bakr cocok untuk hari Bukhara, Dahbed untuk hari Samarkand, dan Sufi Olloyor untuk jalur selatan — ditambahkan ke paket mana pun dan dikutip saat permintaan."},
 items:[
 {name:"Muhammad Parsa — madrasah dan makam simbolis",place:"Kota tua Bukhara",century:"Sekitar 1345/48–1419/20",
  bio:"Murid utama Bahauddin Naqsyaband, diberi gelar Parsa, 'yang saleh', dan pengarang Risala-yi Qudsiyya yang mencatat ajaran gurunya.",
  history:"Parsa wafat saat haji pada 1419/20 dan dimakamkan di Jannat al-Baqi di Madinah — bukan di Bukhara. Madrasah dan masjid Timuridnya di Bukhara, pertama disebut dalam akta wakaf 1407/08, berisi makam simbolis; kerabatnya berbaring di gurkhana-nya.",
  shrine:"Kompleks terdaftar warisan di jalan Khoja Porso dikunjungi sebagai tempat ziarah. Kami katakan apa adanya: makam simbolis — Parsa sendiri beristirahat di Madinah. Berkunjunglah dengan adab."},
 {name:"Chor Bakr — nekropolis Juybari",place:"Sumitan, sekitar 5 km barat Bukhara",century:"Kompleks abad ke-16",
  bio:"Nekropolis keluarga syekh Juybari, pemimpin Naqsyabandiyah turun-temurun Bukhara. Khoja Muhammad Islam Juybari (wafat 1563), wakil Maxdumi A'zam, memimpin tarekat dan mendukung Abdullah Khan II.",
  history:"'Kota orang mati' berdinding ini tumbuh di sekitar makam Abu Bakr Sa'd (wafat 970), leluhur yang diklaim keluarga itu. Abdullah Khan II memerintahkan masjid, madrasah dan khanqah pada 1558–59, selesai pada 1569, dengan jalan berpohon dari Bukhara.",
  shrine:"Situs ziarah aktif yang telah direstorasi, terdaftar pada 2023 dalam Jalur Sutra UNESCO: Koridor Zarafshan–Karakum. Halaman hazira keluarga memenuhi dindingnya; jagalah suara tetap pelan."},
 {name:"Maxdumi A'zam Dahbed — makam ke-13",place:"Dahbed, dekat Samarkand",century:"1461–1542",
  bio:"Sayyid Ahmad Khojagi Kasani, murid Muhammad Qazi dalam garis Khoja Ahrar dan pendiri cabang turun-temurun Dahbediya — karena itu makam terkenal ke-13, di samping dua belas rantai utama.",
  history:"Beliau pindah ke Dahbed atas undangan Janibek Sultan dan wafat di sana pada 1542. Yalangtush Bahodir membangun makam itu pada 1619: khanqah berkubah dua belas, masjid Jumat dan dahma marmer besar dengan nisan beliau dan keturunannya.",
  shrine:"Dalam kesucian hanya kalah dari Khoja Ahrar di wilayah Samarkand. Rekonstruksi besar dimulai pada 2025–26, jadi pengaturan kunjungan mungkin berbeda dari foto lama; kami konfirmasi sebelum perjalanan. Tempat salat yang hidup — adab, mohon."},
 {name:"Sufi Olloyor (Sufi Allahyar)",place:"Katta Vaxshuvor, distrik Oltinsoy, Surkhandarya",century:"Sekitar 1644–1721 (tanggal diperselisihkan)",
  bio:"Syekh Naqsyabandiyah-Mujaddidiyah dan penyair Sufi Turkik dan Persia, pengarang Sabotul ojizin dan Maslakul muttaqin, masih dibaca di seluruh Asia Tengah.",
  history:"Berpendidikan di Bukhara, beliau menetap di Katta Vaxshuvor sekitar 1710 lalu wafat dan dimakamkan di sana. Mausoleum dan masjid berdiri di tepi sungai Vaxshuvor; sebuah prasasti dibaca selesai pada 1713, meski sebagian mungkin lebih tua dan diperbaiki kemudian.",
  shrine:"Makam lokal terlindungi yang banyak dikunjungi, dalam daftar warisan nasional sejak 2019, tidak jauh dari makam lokal Muhammad Zohid di Vaxshuvor. Penanda peta kami perkiraan, tingkat desa. Berkunjunglah dengan adab."}
 ]},
tr:{labels:{title:"Diğer Nakşibendi türbeleri",lede:"Silsilenin ötesi: ziyaretçilerin sık sorduğu, iyi belgelenmiş dört Nakşibendi mekânı. Silsilede numaralanmazlar — Mahdûm-i Âzam, Dahbediyye kolundan tanınmış 13. türbedir.",
 mapTitle:"Harita — diğer türbeler",mapLede:"Numarasız iğneler; yaklaşık iğneler köy çevresini gösterir. Sayfayı açmak için iğneye veya isme tıklayın.",
 addon:"Ek günler: Parsa ve Chor Bakr Buhara gününe, Dahbed Semerkant gününe, Sufi Olloyor güney hattına uyar — her pakete eklenir, talepte fiyatlandırılır."},
 items:[
 {name:"Muhammed Parsa — medrese ve sembolik kabir",place:"Buhara eski şehri",century:"Yaklaşık 1345/48–1419/20",
  bio:"Bahaeddin Nakşibend'in önde gelen müridi, 'sofu' anlamında Parsa lakabı verildi, mürşidinin öğretilerini kaydeden Risala-yi Kudsiyya'nın yazarı.",
  history:"Parsa 1419/20'de hacda vefat etti ve Medine'de Cennetü'l-Baki'ye gömüldü — Buhara'ya değil. Buhara'daki Timurî medresesi ve camisi, ilk kez 1407/08 vakfiyesinde anılır, sembolik bir kabir içerir; akrabaları gurhanasında yatar.",
  shrine:"Hoca Porso sokağındaki miras listeli külliye ziyaret yeri olarak gezilir. Açıkça söylüyoruz: sembolik kabir — Parsa'nın kendisi Medine'de yatar. Lütfen edeple ziyaret edin."},
 {name:"Chor Bakr — Cuybari nekropolü",place:"Sumitan, Buhara'nın yaklaşık 5 km batısı",century:"16. yüzyıl külliyesi",
  bio:"Buhara'nın irsî Nakşibendi önderleri Cuybari şeyhlerinin aile nekropolü. Mahdûm-i Âzam'ın halifesi Hoca Muhammed İslam Cuybari (v.1563) tarikatı yönetti ve Abdullah Han II'yi destekledi.",
  history:"Surlarla çevrili 'ölüler şehri', ailenin atası sayılan Ebu Bekir Sa'd'ın (v.970) kabri çevresinde büyüdü. Abdullah Han II cami, medrese ve hankâhı 1558–59'da emretti, 1569'a kadar tamamlandı, Buhara'dan ağaçlı bir yol ile.",
  shrine:"Restore edilmiş, aktif bir ziyaret yeri, 2023'te UNESCO İpek Yolları: Zarafşan–Karakum Koridoru'na yazıldı. Aile hazire avluları surları doldurur; lütfen sesleri alçak tutun."},
 {name:"Mahdûm-i Âzam Dahbed — 13. türbe",place:"Dahbed, Semerkant yakını",century:"1461–1542",
  bio:"Seyyid Ahmed Hacegi Kasani, Hoca Ahrar hattında Muhammed Kadı'nın müridi ve Dahbediyye irsî kolunun kurucusu — bu yüzden ana silsilenin on ikisinin yanında tanınmış 13. türbe.",
  history:"Canibek Sultan'ın davetiyle Dahbed'e taşındı ve 1542'de orada vefat etti. Yalangtush Bahodir türbeyi 1619'da yaptırdı: on iki kubbeli hankâh, Cuma camisi ve kendisinin ve soyundan gelenlerin mezar taşlarıyla büyük mermer dahma.",
  shrine:"Kutsallıkta Semerkant bölgesinde yalnız Hoca Ahrar'dan sonra gelir. 2025–26'da büyük bir yeniden inşa başladı, ziyaret düzeni eski fotoğraflardan farklı olabilir; seyahatten önce teyit ederiz. Yaşayan ibadet yeri — edep, lütfen."},
 {name:"Sufi Olloyor (Sufi Allahyar)",place:"Katta Vaxşuvor, Oltinsoy ilçesi, Surhanderya",century:"Yaklaşık 1644–1721 (tarihler tartışmalı)",
  bio:"Nakşibendiyye-Müceddidiyye şeyhi ve Türkî ve Farsça Sufi şairi, Orta Asya'da hâlâ okunan Sabotul ojizin ve Maslakul muttaqin yazarı.",
  history:"Buhara'da eğitim aldı, yaklaşık 1710'da Katta Vaxşuvor'a yerleşti, orada vefat etti ve gömüldü. Türbe ve cami Vaxşuvor deresi kıyısındadır; bir kitabe 1713'te tamamlanmış okunur, bazı kısımlar daha eski ve sonradan onarılmış olabilir.",
  shrine:"Korunan, çok ziyaret edilen yerel türbe, 2019'dan beri ulusal miras listesinde, Muhammed Zohid'in Vaxşuvor'daki yerel türbesine yakın. Harita iğnemiz yaklaşıktır, köy düzeyinde. Lütfen edeple ziyaret edin."}
 ]},
ru:{labels:{title:"Другие накшбандийские святыни",lede:"За пределами цепи: четыре хорошо документированных накшбандийских места, о которых часто спрашивают паломники. Они не нумеруются в силсиле — Махдуми Азам 13-я знаменитая святыня, ветви Дахбедия.",
 mapTitle:"Карта — другие святыни",mapLede:"Метки без номеров; приблизительные метки показывают район села. Нажмите метку или имя, чтобы открыть страницу.",
 addon:"Дополнительные дни: Парса и Чор Бакр подходят к дню в Бухаре, Дахбед — к дню в Самарканде, Суфи Оллоёр — к южному отрезку; добавляются к любому пакету и оцениваются при запросе."},
 items:[
 {name:"Мухаммад Парса — медресе и символическая могила",place:"Старый город Бухары",century:"Около 1345/48–1419/20",
  bio:"Главный ученик Бахауддина Накшбанда, получивший прозвище Парса, «благочестивый», автор «Рисала-йи Кудсия», записывающей учения наставника.",
  history:"Парса умер во время хаджа в 1419/20 году и погребён в Джаннат ал-Баки в Медине — не в Бухаре. Его тимуридское медресе и мечеть в Бухаре, впервые упомянутые в вакфной грамоте 1407/08 года, содержат символическую могилу; родственники лежат в его гурхане.",
  shrine:"Комплекс из списка наследия на улице Ходжа Порсо посещается как место паломничества. Говорим прямо: символическая могила — сам Парса покоится в Медине. Пожалуйста, посещайте с адабом."},
 {name:"Чор Бакр — некрополь Джуйбари",place:"Сумитан, около 5 км к западу от Бухары",century:"Комплекс XVI века",
  bio:"Семейный некрополь шейхов Джуйбари, наследственных накшбандийских лидеров Бухары. Ходжа Мухаммад Ислам Джуйбари (ум. 1563), заместитель Махдуми Азама, возглавлял орден и поддерживал Абдулла-хана II.",
  history:"Обнесённый стенами «город мёртвых» вырос вокруг могилы Абу Бакра Сада (ум. 970), считаемого предком семьи. Абдулла-хан II приказал построить мечеть, медресе и ханаку в 1558–59 годах, завершённые к 1569 году, с обсаженной деревьями аллеей от Бухары.",
  shrine:"Отреставрированное, действующее место паломничества, внесённое в 2023 году в Шёлковые пути ЮНЕСКО: коридор Зеравшан–Каракум. Семейные хазира-дворы заполняют стены; пожалуйста, говорите тихо."},
 {name:"Махдуми Азам Дахбед — 13-я святыня",place:"Дахбед, близ Самарканда",century:"1461–1542",
  bio:"Саййид Ахмад Ходжаги Касани, ученик Мухаммада Кази в линии Ходжи Ахрара и основатель наследственной ветви Дахбедия — отсюда 13-я знаменитая святыня, рядом с двенадцатью главной цепи.",
  history:"Он переехал в Дахбед по приглашению Джанибек-султана и умер там в 1542 году. Ялангтуш Баходир построил святыню в 1619 году: двенадцатикупольную ханаку, пятничную мечеть и большую мраморную дахму с его надгробиями и надгробиями потомков.",
  shrine:"По святости вторая после Ходжи Ахрара в Самаркандском регионе. В 2025–26 годах началась большая реконструкция, поэтому условия посещения могут отличаться от старых фотографий; мы подтверждаем перед поездкой. Живое место молитвы — адаб, пожалуйста."},
 {name:"Суфи Оллоёр (Суфи Аллахяр)",place:"Катта Вахшувор, Алтынсайский район, Сурхандарья",century:"Около 1644–1721 (даты спорны)",
  bio:"Шейх Накшбандии-Муджаддидии и тюркский и персидский суфийский поэт, автор «Саботул оджизин» и «Маслакул муттакин», до сих пор читаемых по всей Центральной Азии.",
  history:"Образованный в Бухаре, он поселился в Катта Вахшуворе около 1710 года, умер и погребён там. Мавзолей и мечеть стоят у ручья Вахшувор; надпись читается как завершённая в 1713 году, хотя части могут быть старше и позже отремонтированы.",
  shrine:"Охраняемая, много посещаемая местная святыня, в национальном списке наследия с 2019 года, недалеко от местной святыни Мухаммада Захида в Вахшуворе. Наша метка на карте приблизительная, на уровне села. Пожалуйста, посещайте с адабом."}
 ]},
uz:{labels:{title:"Boşqa naqşbandiy ziyoratgohlar",lede:"Silsiladan taşqarida: ziyoratçilar köp söraydigan, yahşi hujjatlangan tört naqşbandiy joy. Ular silsilada raqamlanmaydi — Maxdumi A'zam Dahbediya tarmoğidan meşhur 13-ziyoratgoh.",
 mapTitle:"Xarita — boşqa ziyoratgohlar",mapLede:"Raqamsiz belgilar; taxminiy belgilar qişloq hududini körsatadi. Sahifani oçiş uçun belgi yoki ismni bosing.",
 addon:"Qoşimça kunlar: Porso va Çor Bakr Buxoro kuniga, Dahbed Samarqand kuniga, Sufi Olloyor janubiy qismga mos keladi — har qanday paketga qoşiladi va sörovda narxlanadi."},
 items:[
 {name:"Muhammad Porso — madrasa va ramziy qabr",place:"Buxoro eski şahari",century:"Taxminan 1345/48–1419/20",
  bio:"Bahouddin Naqşbandning yetakçi şogirdi, unga Porso, «taqvodor» laqabi berilgan, ustozi ta'limlarini yozgan Risāla-yi Qudsiyya muallifi.",
  history:"Porso 1419/20-yilda hajda vafot etgan va Madinadagi Jannat al-Baqi'da dafn etilgan — Buxoroda emas. Uning Buxorodagi temuriy madrasasi va masjidi, birinçi marta 1407/08 vaqf hujjatida tilga olingan, ramziy qabrni öz içiga oladi; qarindoşlari gurxonasida yotadi.",
  shrine:"Xoja Porso köçasidagi meros röyxatidagi majmua ziyorat joyi sifatida taşrif buyuriladi. Oçiq aytamiz: ramziy qabr — Porso özi Madinada tinç yotadi. Iltimos, adab bilan ziyorat qiling."},
 {name:"Çor Bakr — Jöybariy nekropoli",place:"Sumitan, Buxorodan taxminan 5 km ğarbda",century:"XVI asr majmuasi",
  bio:"Buxoroning merosiy naqşbandiy yetakçilari Jöybariy şayxlarining oilaviy nekropoli. Maxdumi A'zam xalifasi Xoja Muhammad Islom Jöybariy (vaf. 1563) tariqatni boşqargan va Abdulloh Xon II ni qöllagan.",
  history:"Devor bilan öralgan «ölilar şahari» oila ajdodi hisoblangan Abu Bakr Sa'd (vaf. 970) qabri atrofida ösgan. Abdulloh Xon II 1558–59-yillarda masjid, madrasa va xonaqoh qurişni buyurgan, 1569-yilgaça tugallangan, Buxorodan daraxtzor yöl bilan.",
  shrine:"Ta'mirlangan, faol ziyorat joyi, 2023-yilda UNESCO Ipak yöllari: Zarafşon–Qoraqum koridoriga kiritilgan. Oilaviy hazira hovlilari devorlarni töldiradi; iltimos, ovozlarni past tuting."},
 {name:"Maxdumi A'zam Dahbed — 13-ziyoratgoh",place:"Dahbed, Samarqand yaqinida",century:"1461–1542",
  bio:"Sayyid Ahmad Xojagi Kasoniy, Xoja Ahror çiziğida Muhammad Qozi şogirdi va Dahbediya merosiy tarmoği asosçisi — şunıŋ uçun asosiy silsila ön ikkitasi yonida meşhur 13-ziyoratgoh.",
  history:"U Jonibek Sulton taklifi bilan Dahbedga köçgan va 1542-yilda u yerda vafot etgan. Yalangtöş Bahodir ziyoratgohni 1619-yilda qurgan: ön ikki gumbazli xonaqoh, juma masjidi va uning hamda avlodlari qabr toşlari bilan katta marmar daxma.",
  shrine:"Muqaddaslikda Samarqand mintaqasida faqat Xoja Ahrordan keyin turadi. 2025–26-yillarda katta qayta quriş boşlangan, şunıŋ uçun taşrif tartibi eski suratlardan farq qilişi mumkin; sayohatdan oldin tasdiqlaymiz. Tirik ibodat joyi — adab, iltimos."},
 {name:"Sufi Olloyor",place:"Katta Vaxşuvor, Oltinsoy tumani, Surxondaryo",century:"Taxminan 1644–1721 (sanalar tartışmalı)",
  bio:"Naqşbandiya-Mujaddidiya şayxi va turkiy hamda forsiy sufi şoiri, Markaziy Osiyoda hali ham öqiladigan Sabotul ojizin va Maslakul muttaqin muallifi.",
  history:"Buxoroda ta'lim olgan, taxminan 1710-yilda Katta Vaxşuvorda joylaşgan, u yerda vafot etgan va dafn etilgan. Maqbara va masjid Vaxşuvor soyı böyida turadi; yozuv 1713-yilda tugallangan deb öqiladi, qisimlari eskiroq va keyin ta'mirlangan bölişi mumkin.",
  shrine:"Qöriqlanadigan, köp taşrif buyuriladigan mahalliy ziyoratgoh, 2019-yildan milliy meros röyxatida, Muhammad Zohidning Vaxşuvordagi mahalliy ziyoratgohiga yaqin. Xarita belgimiz taxminiy, qişloq darajasida. Iltimos, adab bilan ziyorat qiling."}
 ]}
}};

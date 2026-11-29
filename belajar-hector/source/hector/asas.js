/* ===== ASAS Tertulis Semester Ganjil 2026/2027 · 1–4 Desember 2026 ===== */
(function(){
let sd=97;const rnd=()=>{sd=(sd*9301+49297)%233280;return sd/233280};
const ri=(a,b)=>a+Math.floor(rnd()*(b-a+1));
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const uniq=a=>[...new Set(a)];
const opt3=(a,w)=>shuf([a,...shuf(uniq(w.filter(x=>x!==a))).slice(0,2)]);
const mk=(arr,b)=>(list)=>list.forEach(([q,a,w,n,read])=>arr.push({bab:b,q,o:shuf([a,...w]),a,n:n||`Jawaban: <b>${a}</b>.`,...(read?{read}:{})}));

/* ---------- Rencana malam ---------- */
PLAN.splice(0,PLAN.length,
 {key:'min',day:'Minggu malam',for:'Senin, 30 Nov',school:[['Persiapan','Pemanasan di rumah']],
  tasks:[['mand','Mandarin: ulang Bab 1–3 (kosakata dan kalimat)','15 mnt'],['pak','Agama Kristen Bab 3–4','10 mnt'],['math','Matematika Bab 1: nilai tempat','10 mnt']],tip:'Mulai pelan-pelan. Pilih 10 soal per mapel dulu.'},
 {key:'sen',day:'Senin malam',for:'Selasa, 1 Des',school:[['Mandarin','ASAS: sesuai kisi-kisi'],['Agama Kristen','ASAS: Bab 3, 4, 5, 6']],
  tasks:[['mand','Mandarin Bab 4–6 + soal campuran Bab 1–6','15 mnt'],['pak','Agama Kristen Bab 5–6, lalu semua bab','15 mnt']],tip:'Besok Mandarin dan Agama Kristen. Bawa bekal makan dan minum.'},
 {key:'sel',day:'Selasa malam',for:'Rabu, 2 Des',school:[['B. Indonesia','ASAS: Bab 1 teks petunjuk, Bab 2 fabel']],
  tasks:[['indo','B. Indonesia: teks petunjuk dan fabel','20 mnt'],['indo','Ulang kata benda, kata sifat, antonim, suku kata, kata tanya','10 mnt']],tip:'Satu mapel saja besok. Baca cerita fabel pelan-pelan.'},
 {key:'rab',day:'Rabu malam',for:'Kamis, 3 Des',school:[['B. Inggris','ASAS: present tense, a/an/some/any, preposition, there is/are, would you'],['Pendidikan Pancasila','ASAS: Bab 1 Garuda Pancasila, Bab 2 aturan di rumah']],
  tasks:[['eng','B. Inggris: grammar sesuai kisi-kisi','15 mnt'],['pkn','Pendidikan Pancasila Bab 1–2','15 mnt']],tip:'Dua mapel besok. Latih B. Inggris dulu, lalu Pancasila.'},
 {key:'kam',day:'Kamis malam',for:'Jumat, 4 Des',school:[['Matematika','ASAS: Bab 1–4']],
  tasks:[['math','Matematika Bab 1–2: bilangan, menjumlah, mengurang','15 mnt'],['math','Matematika Bab 3–4: bangun datar, bangun ruang, pola','15 mnt']],tip:'Hari terakhir ASAS. Tidur cukup, lalu dijemput tepat waktu.'});

/* ---------- Agama Kristen ---------- */
const PAK=[];const pa=b=>mk(PAK,b);
pa('b3')([
 ['Cara kita menunjukkan kasih kepada Tuhan adalah …','berdoa dan bersyukur setiap hari',['bermain terus tanpa berdoa','marah kepada teman'],'Kita mengasihi Tuhan dengan <b>berdoa dan bersyukur</b>.'],
 ['Sebelum makan, kita sebaiknya …','berdoa mengucap syukur',['langsung makan','bermain HP'],'Kita <b>berdoa</b> sebelum makan sebagai ucapan syukur.'],
 ['Saat ibadah di gereja, sikap yang baik adalah …','duduk tenang dan mendengarkan firman',['berlari-lari','berbicara keras dengan teman'],'Saat ibadah kita <b>tenang dan mendengarkan</b>.'],
 ['Kitab suci umat Kristen adalah …','Alkitab',['buku cerita','kamus'],'Firman Tuhan tertulis di <b>Alkitab</b>.'],
 ['Memuji Tuhan bisa dilakukan dengan …','bernyanyi lagu pujian',['mengejek teman','berbohong'],'Kita memuji Tuhan dengan <b>bernyanyi</b>.'],
 ['Taat kepada Tuhan artinya …','melakukan perintah Tuhan',['melupakan Tuhan','hanya berdoa saat sedih'],'Taat = <b>melakukan perintah Tuhan</b>.'],
 ['Hari Minggu, keluarga Kristen biasanya …','beribadah ke gereja',['pergi ke pasar saja','tidur seharian'],'Hari Minggu kita <b>beribadah</b>.'],
 ['Kita bersyukur kepada Tuhan karena …','Tuhan memberi kita hidup dan berkat',['kita tidak punya apa-apa','teman memberi hadiah saja'],'Semua berkat berasal dari <b>Tuhan</b>.'],
 ['Saat berdoa, mata kita sebaiknya …','terpejam dan tangan terlipat',['melihat ke sana kemari','sambil bermain'],'Berdoa dengan <b>sikap hormat</b>.']]);
pa('b4')([
 ['Petugas yang menjaga keamanan sekolah adalah …','satpam',['guru','pustakawan'],'<b>Satpam</b> menjaga keamanan sekolah.'],
 ['Petugas yang menjaga kebersihan sekolah adalah …','petugas kebersihan',['satpam','kepala sekolah'],'<b>Petugas kebersihan</b> membersihkan sekolah.'],
 ['Petugas yang mengurus buku di perpustakaan adalah …','pustakawan',['satpam','petugas kantin'],'<b>Pustakawan</b> mengurus perpustakaan.'],
 ['Saat bertemu satpam di pagi hari, kita …','menyapa dan memberi salam',['diam saja','berlari menghindar'],'Kita <b>menyapa</b> petugas sekolah dengan sopan.'],
 ['Setelah dibantu petugas sekolah, kita mengucapkan …','terima kasih',['maaf','selamat tinggal'],'Ucapkan <b>terima kasih</b>.'],
 ['Cara menghargai petugas kebersihan adalah …','membuang sampah pada tempatnya',['membuang sampah di lantai','mencoret dinding'],'Kita <b>menjaga kebersihan</b> supaya tugas mereka ringan.'],
 ['Sikap kepada petugas kantin yang baik adalah …','antre dengan tertib dan sopan',['berebut dan mendorong','berteriak'],'<b>Antre dan sopan</b>.'],
 ['Kita menghormati petugas sekolah karena …','mereka membantu kita di sekolah',['mereka lebih kecil','tidak perlu dihormati'],'Petugas sekolah <b>membantu kita</b>.']]);
pa('b5')([
 ['Allah memelihara kita melalui …','keluarga',['mainan','televisi'],'Allah memelihara kita melalui <b>keluarga</b>.'],
 ['Siapa yang merawat kita di rumah?','ayah dan ibu',['tetangga saja','tidak ada'],'<b>Ayah dan ibu</b> merawat dan mengasihi kita.'],
 ['"Hormatilah ayahmu dan ibumu" adalah perintah Tuhan dari …','Sepuluh Hukum',['lagu anak','cerita fabel'],'Hukum kelima dari <b>Sepuluh Hukum</b> (Keluaran 20:12).'],
 ['Cara menghormati orang tua adalah …','menurut nasihat orang tua',['membantah','pura-pura tidak dengar'],'Anak yang baik <b>menurut</b> kepada orang tua.'],
 ['Saat ibu sedang memasak, kita bisa …','membantu menyiapkan piring',['meminta makanan sambil marah','bermain sendiri saja'],'Kita <b>membantu</b> orang tua.'],
 ['Kakek dan nenek juga bagian dari …','keluarga',['sekolah','teman sekelas'],'Kakek dan nenek termasuk <b>keluarga</b>.'],
 ['Tanda Allah memelihara keluarga kita adalah …','kita mendapat makanan, rumah, dan kasih sayang',['kita selalu bertengkar','kita tidak punya rumah'],'Semua itu <b>pemeliharaan Allah</b>.'],
 ['Kita berdoa untuk keluarga supaya …','Tuhan menjaga dan memberkati keluarga',['keluarga bertengkar','kita dapat mainan'],'Doakan <b>keluarga</b>.']]);
pa('b6')([
 ['Allah menolong kita bertumbuh di sekolah melalui …','guru dan teman',['mainan baru','gawai'],'Guru dan teman membantu kita <b>bertumbuh</b>.'],
 ['Sikap baik kepada guru adalah …','mendengarkan saat guru menjelaskan',['mengobrol di kelas','tidur di kelas'],'Kita <b>mendengarkan</b> guru.'],
 ['Teman jatuh di lapangan. Kita sebaiknya …','menolongnya berdiri',['menertawakannya','pergi saja'],'<b>Saling menolong</b> seperti kasih Yesus.'],
 ['Supaya pintar, kita harus …','rajin belajar',['malas belajar','sering bolos'],'Bertumbuh dengan <b>rajin belajar</b>.'],
 ['Teman meminjam pensil. Kita …','meminjamkan dengan senang hati',['marah','menyembunyikan pensil'],'Kita <b>berbagi</b> dengan teman.'],
 ['Bertumbuh di sekolah artinya kita …','semakin pintar dan berperilaku baik',['semakin nakal','tidak mau belajar'],'Bertumbuh = makin <b>pintar dan baik</b>.'],
 ['Sebelum ulangan, kita sebaiknya …','belajar dan berdoa',['mencontek','tidak belajar'],'Kita <b>belajar dan berdoa</b>, tidak mencontek.'],
 ['Yesus mengajarkan kita untuk … sesama.','mengasihi',['membenci','mengejek'],'Kasihilah sesamamu.']]);
add_sort();
function add_sort(){PAK.push({bab:'b4',sort:{bins:[['ya','Sikap baik','menghargai'],['tdk','Tidak baik','tidak menghargai']],items:[['menyapa satpam','ya'],['berterima kasih','ya'],['membuang sampah di tempatnya','ya'],['mencoret dinding','tdk'],['berteriak di perpustakaan','tdk'],['menyerobot antrean kantin','tdk']]},q:'Seret setiap sikap ke kotak yang benar.',n:'Sikap baik: menyapa, berterima kasih, menjaga kebersihan.'})}

/* ---------- B. Indonesia ---------- */
const IND=[];const ia=b=>mk(IND,b);
const TP='Cara Mencuci Tangan\n1. Basahi tangan dengan air bersih.\n2. Gosok tangan dengan sabun.\n3. Bilas tangan dengan air mengalir.\n4. Keringkan tangan dengan lap bersih.'.replace(/\n/g,'<br>');
ia('b1')([
 ['Teks yang berisi langkah-langkah melakukan sesuatu disebut teks …','petunjuk',['cerita','puisi'],'Langkah-langkah = <b>teks petunjuk</b>.'],
 ['Langkah pertama mencuci tangan adalah …','membasahi tangan dengan air bersih',['mengeringkan tangan','menggosok dengan sabun'],'Langkah 1: <b>basahi tangan</b>.',TP],
 ['Setelah menggosok tangan dengan sabun, langkah berikutnya adalah …','membilas dengan air mengalir',['membasahi tangan','mengeringkan tangan'],'Langkah 3: <b>bilas</b>.',TP],
 ['Langkah terakhir mencuci tangan adalah …','mengeringkan tangan dengan lap bersih',['menggosok sabun','membasahi tangan'],'Langkah 4: <b>keringkan</b>.',TP],
 ['Berapa langkah dalam teks petunjuk di atas?','4',['3','5'],'Ada <b>4 langkah</b>.',TP],
 ['Kata yang tepat untuk menunjukkan urutan langkah adalah …','pertama, kemudian, terakhir',['kemarin, besok, lusa','besar, kecil, tinggi'],'Teks petunjuk memakai <b>pertama, kemudian, selanjutnya, terakhir</b>.'],
 ['Jika langkah teks petunjuk tidak diikuti dengan urut, maka …','hasilnya bisa salah',['hasilnya selalu benar','tidak ada bedanya'],'Ikuti <b>urutan</b> langkah.'],
 ['Tanggapan yang baik terhadap teks petunjuk mencuci tangan adalah …','Teksnya jelas dan mudah diikuti',['Aku tidak suka tangan bersih','Teksnya tentang kucing'],'Tanggapan = pendapat tentang isi teks.']]);
IND.push({bab:'b1',build:['Basahi tangan dengan air.','Gosok tangan dengan sabun.','Bilas dengan air mengalir.','Keringkan dengan lap.'],bid:1,q:'Urutkan langkah mencuci tangan',sub:'Ketuk langkah dari yang pertama sampai terakhir.',n:'Basahi → gosok sabun → bilas → keringkan.'});
IND.push({bab:'b1',build:['Siapkan gelas dan susu bubuk.','Masukkan dua sendok susu ke gelas.','Tuang air hangat.','Aduk sampai rata.'],bid:1,q:'Urutkan langkah membuat segelas susu',sub:'Ketuk langkah dari yang pertama sampai terakhir.',n:'Siapkan → masukkan susu → tuang air → aduk.'});
const FB='Kura-kura dan Kelinci\nKelinci sangat sombong. Ia suka mengejek Kura-kura yang lambat. Suatu hari mereka lomba lari. Kelinci berlari cepat, lalu tidur di bawah pohon. Kura-kura terus berjalan pelan tanpa berhenti. Akhirnya Kura-kura sampai lebih dulu di garis akhir. Kelinci menyesal.'.replace(/\n/,'<br>');
ia('b2')([
 ['Cerita tentang hewan yang bisa berbicara dan bertingkah seperti manusia disebut …','fabel',['puisi','teks petunjuk'],'<b>Fabel</b> = cerita hewan seperti manusia.'],
 ['Tokoh dalam cerita di atas adalah …','Kelinci dan Kura-kura',['Kancil dan Buaya','Semut dan Belalang'],'Tokohnya <b>Kelinci dan Kura-kura</b>.',FB],
 ['Sifat Kelinci dalam cerita adalah …','sombong',['rajin','rendah hati'],'Kelinci suka mengejek: <b>sombong</b>.',FB],
 ['Sifat Kura-kura dalam cerita adalah …','tekun dan pantang menyerah',['malas','sombong'],'Kura-kura terus berjalan: <b>tekun</b>.',FB],
 ['Siapa yang menang lomba?','Kura-kura',['Kelinci','tidak ada'],'<b>Kura-kura</b> sampai lebih dulu.',FB],
 ['Di mana Kelinci tidur?','di bawah pohon',['di rumah','di sungai'],'Kelinci tidur <b>di bawah pohon</b>.',FB],
 ['Pesan (amanat) cerita di atas adalah …','jangan sombong dan teruslah berusaha',['boleh mengejek teman','tidur lebih penting'],'Amanat: <b>jangan sombong, tekun berusaha</b>.',FB],
 ['Unsur fabel yang menunjukkan tempat terjadinya cerita disebut …','latar',['tokoh','amanat'],'Tempat dan waktu = <b>latar</b>.'],
 ['Unsur fabel yang berisi pesan baik disebut …','amanat',['latar','tokoh'],'Pesan = <b>amanat</b>.'],
 ['Kata benda dalam kalimat "Kelinci tidur di bawah pohon" adalah …','pohon',['tidur','di'],'<b>Pohon</b> = nama benda.'],
 ['Kata sifat dalam kalimat "Kelinci sangat sombong" adalah …','sombong',['Kelinci','sangat'],'<b>Sombong</b> = sifat.'],
 ['Manakah yang termasuk kata benda?','meja',['cepat','berlari'],'<b>Meja</b> adalah benda.'],
 ['Manakah yang termasuk kata sifat?','rajin',['buku','menulis'],'<b>Rajin</b> menunjukkan sifat.'],
 ['Antonim (lawan kata) "cepat" adalah …','lambat',['kencang','tinggi'],'Cepat >< <b>lambat</b>.'],
 ['Antonim "sombong" adalah …','rendah hati',['angkuh','marah'],'Sombong >< <b>rendah hati</b>.'],
 ['Antonim "menang" adalah …','kalah',['juara','senang'],'Menang >< <b>kalah</b>.'],
 ['Antonim "rajin" adalah …','malas',['pintar','tekun'],'Rajin >< <b>malas</b>.'],
 ['Antonim "besar" adalah …','kecil',['tinggi','luas'],'Besar >< <b>kecil</b>.'],
 ['Kata dasar dari "berlari" adalah …','lari',['berlar','ari'],'ber + <b>lari</b>.'],
 ['Kata dasar dari "mengejek" adalah …','ejek',['ngejek','mengej'],'meng + <b>ejek</b>.'],
 ['Kata dasar dari "tertidur" adalah …','tidur',['ter','tertid'],'ter + <b>tidur</b>.'],
 ['Kata dasar dari "berjalan" adalah …','jalan',['berja','alan'],'ber + <b>jalan</b>.'],
 ['Suku kata dari "kelinci" adalah …','ke-lin-ci',['kel-in-ci','kelin-ci'],'<b>ke-lin-ci</b> (3 suku kata).'],
 ['Suku kata dari "pohon" adalah …','po-hon',['poh-on','p-ohon'],'<b>po-hon</b>.'],
 ['Kata "ku-ra-ku-ra" terdiri dari berapa suku kata?','4',['2','3'],'ku-ra-ku-ra = <b>4</b> suku kata.'],
 ['Kata tanya untuk menanyakan tempat adalah …','di mana',['siapa','kapan'],'Tempat → <b>di mana</b>.'],
 ['Kata tanya untuk menanyakan orang atau tokoh adalah …','siapa',['apa','berapa'],'Orang → <b>siapa</b>.'],
 ['Kata tanya untuk menanyakan waktu adalah …','kapan',['di mana','mengapa'],'Waktu → <b>kapan</b>.'],
 ['Kata tanya untuk menanyakan alasan adalah …','mengapa',['siapa','di mana'],'Alasan → <b>mengapa</b>.'],
 ['"… Kura-kura bisa menang?" Kata tanya yang tepat adalah …','Bagaimana',['Siapa','Di mana'],'Cara → <b>bagaimana</b>.']]);
IND.push({bab:'b2',build:['Kelinci mengejek Kura-kura.','Mereka lomba lari.','Kelinci tidur di bawah pohon.','Kura-kura sampai lebih dulu.'],bid:1,q:'Susun kalimat menjadi cerita sederhana',sub:'Ketuk kalimat dari awal cerita sampai akhir.',n:'Mengejek → lomba → tidur → Kura-kura menang.'});
IND.push({bab:'b2',build:['ke','lin','ci'],bid:1,q:'Susun suku kata menjadi kata "kelinci"',sub:'Ketuk suku kata sesuai urutan.',n:'ke-lin-ci.'});
IND.push({bab:'b2',sort:{bins:[['kb','Kata benda','nama benda'],['ks','Kata sifat','sifat / keadaan']],items:[['pohon','kb'],['sungai','kb'],['meja','kb'],['sombong','ks'],['rajin','ks'],['lambat','ks']]},q:'Seret kata ke kotak yang benar.',n:'Kata benda: pohon, sungai, meja. Kata sifat: sombong, rajin, lambat.'});

/* ---------- B. Inggris ---------- */
const ENG=[];const ea=b=>mk(ENG,b);
ea('tense')([
 ['She … to school every day.','goes',['go','going'],'He/she/it + verb<b>-s/-es</b>: she <b>goes</b>.'],
 ['He … football on Sunday.','plays',['play','playing'],'He <b>plays</b>.'],
 ['My cat … milk.','drinks',['drink','drinking'],'It/cat + <b>drinks</b>.'],
 ['They … rice every morning.','eat',['eats','eating'],'They + verb tanpa -s: <b>eat</b>.'],
 ['I … my teeth before bed.','brush',['brushes','brushing'],'I + <b>brush</b>.'],
 ['Hector … TV in the evening.','watches',['watch','watchs'],'Kata berakhiran -ch ditambah <b>-es</b>: watches.'],
 ['My mother … a red bag.','has',['have','haves'],'He/she + <b>has</b>.'],
 ['The baby … a lot.','cries',['crys','cry'],'cry → <b>cries</b>.'],
 ['Does he like apples? Yes, he …','does',['do','is'],'Jawaban pendek: Yes, he <b>does</b>.'],
 ['My brother … not like vegetables.','does',['do','is'],'He + <b>does not</b> like.']]);
ea('article')([
 ['I have … apple.','an',['a','some'],'Bunyi vokal (a, e, i, o, u) memakai <b>an</b>.'],
 ['She has … book.','a',['an','any'],'Bunyi konsonan memakai <b>a</b>.'],
 ['There is … egg in the box.','an',['a','any'],'egg → <b>an</b> egg.'],
 ['He has … umbrella.','an',['a','some'],'umbrella → <b>an</b>.'],
 ['I want … water, please.','some',['a','an'],'Kalimat positif dengan benda tak terhitung: <b>some</b>.'],
 ['Do you have … pencils?','any',['some','a'],'Kalimat tanya: <b>any</b>.'],
 ['There aren\'t … cookies in the jar.','any',['some','a'],'Kalimat negatif: <b>any</b>.'],
 ['There are … books on the table.','some',['any','an'],'Kalimat positif jamak: <b>some</b>.'],
 ['Is there … milk in the fridge?','any',['an','a'],'Kalimat tanya: <b>any</b>.'],
 ['I eat … orange.','an',['a','any'],'orange → <b>an</b>.']]);
ea('prep')([
 ['The cat is … the table. (di bawah)','under',['on','in'],'di bawah = <b>under</b>.'],
 ['The book is … the bag. (di dalam)','in',['on','under'],'di dalam = <b>in</b>.'],
 ['The ball is … the box. (di atas)','on',['in','behind'],'di atas = <b>on</b>.'],
 ['The dog is … the door. (di belakang)','behind',['in front of','on'],'di belakang = <b>behind</b>.'],
 ['The chair is … the table. (di sebelah)','next to',['under','in'],'di sebelah = <b>next to</b>.'],
 ['The bird is … the two trees. (di antara)','between',['under','on'],'di antara = <b>between</b>.'],
 ['I wake up … 6 o\'clock.','at',['on','in'],'Jam memakai <b>at</b>.'],
 ['We go to church … Sunday.','on',['in','at'],'Hari memakai <b>on</b>.'],
 ['My birthday is … May.','in',['on','at'],'Bulan memakai <b>in</b>.'],
 ['I study … the evening.','in',['on','at'],'in the morning / afternoon / <b>evening</b>.'],
 ['We sleep … night.','at',['in','on'],'<b>at night</b>.']]);
ea('there')([
 ['There … a cat on the bed.','is',['are','am'],'Satu benda: <b>there is</b>.'],
 ['There … three books on the desk.','are',['is','am'],'Banyak benda: <b>there are</b>.'],
 ['There … an apple in my bag.','is',['are','be'],'an apple = satu → <b>is</b>.'],
 ['There … some children in the park.','are',['is','am'],'children (jamak) → <b>are</b>.'],
 ['… there a ruler in your bag? Yes, there is.','Is',['Are','Am'],'Tanya satu benda: <b>Is there</b>?'],
 ['Are there any eggs? No, there …','aren\'t',['isn\'t','is'],'Jawaban jamak: No, there <b>aren\'t</b>.']]);
ea('would')([
 ['Would you like some cake? Jawaban sopan jika mau:','Yes, please.',['Yes, I do.','No, I am.'],'Menerima tawaran: <b>Yes, please.</b>'],
 ['Would you like some tea? Jawaban sopan jika tidak mau:','No, thank you.',['No, I don\'t.','Yes, please.'],'Menolak dengan sopan: <b>No, thank you.</b>'],
 ['"Would you like a sandwich?" artinya …','Apakah kamu mau roti lapis?',['Di mana roti lapis?','Aku suka roti lapis.'],'<b>Would you like…</b> = apakah kamu mau…'],
 ['Kalimat untuk menawarkan dengan sopan adalah …','Would you like some juice?',['Give me juice!','You drink juice.'],'Menawarkan: <b>Would you like…?</b>'],
 ['Would you like … orange?','an',['a','any'],'orange → <b>an</b>.']]);
ENG.push({bab:'prep',sort:{bins:[['at','at','jam / night'],['on','on','hari'],['in','in','bulan / pagi-sore']],items:[['7 o\'clock','at'],['night','at'],['Monday','on'],['Friday','on'],['July','in'],['the morning','in']]},q:'Seret ke preposition of time yang benar.',n:'at + jam/night · on + hari · in + bulan/the morning.'});
ENG.push({bab:'article',sort:{bins:[['a','a','bunyi konsonan'],['an','an','bunyi vokal']],items:[['book','a'],['cat','a'],['pencil','a'],['apple','an'],['egg','an'],['umbrella','an']]},q:'Seret kata ke a atau an.',n:'an untuk bunyi vokal: apple, egg, umbrella.'});

/* ---------- Pendidikan Pancasila ---------- */
const PKN=[];const pk=b=>mk(PKN,b);
pk('garuda')([
 ['Lambang negara Indonesia adalah …','Garuda Pancasila',['bendera merah putih','Monas'],'Lambang negara = <b>Garuda Pancasila</b>.'],
 ['Semboyan yang ditulis pada pita Garuda adalah …','Bhinneka Tunggal Ika',['Merdeka','Indonesia Raya'],'Pita bertuliskan <b>Bhinneka Tunggal Ika</b>.'],
 ['Arti Bhinneka Tunggal Ika adalah …','berbeda-beda tetapi tetap satu',['bersatu kita teguh','merdeka atau mati'],'<b>Berbeda-beda tetapi tetap satu</b>.'],
 ['Burung Garuda mencengkeram pita dengan …','kakinya',['paruhnya','sayapnya'],'Kaki Garuda <b>mencengkeram pita</b>.'],
 ['Di dada burung Garuda terdapat …','perisai berisi lima simbol sila',['bendera','mahkota'],'Perisai berisi <b>lima simbol</b> Pancasila.'],
 ['Kepala burung Garuda menoleh ke arah …','kanan',['kiri','atas'],'Garuda menoleh ke <b>kanan</b>.'],
 ['Jumlah bulu pada setiap sayap Garuda adalah …','17',['8','45'],'17 bulu sayap = tanggal <b>17</b> Agustus.'],
 ['Jumlah bulu ekor Garuda adalah …','8',['17','19'],'8 bulu ekor = bulan <b>8</b> (Agustus).'],
 ['Jumlah bulu pada leher Garuda adalah …','45',['17','19'],'45 bulu leher = tahun 19<b>45</b>.'],
 ['Bulu-bulu Garuda melambangkan tanggal …','17 Agustus 1945',['1 Juni 1945','28 Oktober 1928'],'Hari kemerdekaan <b>17-8-1945</b>.'],
 ['Pancasila terdiri dari … sila.','5',['4','6'],'Pancasila = <b>lima</b> sila.'],
 ['Sikap kita terhadap lambang Garuda Pancasila adalah …','menghormati dan memasangnya dengan rapi',['mencoretnya','membuangnya'],'Kita <b>menghormati</b> lambang negara.']]);
PKN.push({bab:'garuda',sort:{bins:[['1','Sila 1','Ketuhanan'],['2','Sila 2','Kemanusiaan'],['3','Sila 3','Persatuan']],items:[['bintang','1'],['berdoa sebelum belajar','1'],['rantai','2'],['menolong teman yang jatuh','2'],['pohon beringin','3'],['bermain dengan semua teman','3']]},q:'Seret simbol dan contoh sikap ke silanya.',n:'Bintang: sila 1 · rantai: sila 2 · pohon beringin: sila 3.'});
PKN.push({bab:'garuda',sort:{bins:[['4','Sila 4','Kerakyatan'],['5','Sila 5','Keadilan sosial']],items:[['kepala banteng','4'],['musyawarah memilih ketua kelas','4'],['padi dan kapas','5'],['berbagi bekal dengan adil','5']]},q:'Seret simbol dan contoh sikap ke silanya.',n:'Kepala banteng: sila 4 · padi dan kapas: sila 5.'});

/* ---------- Matematika ---------- */
const MTH=[];const ma=b=>mk(MTH,b);
const SAT=['','satu','dua','tiga','empat','lima','enam','tujuh','delapan','sembilan'];
const nama=n=>{const r=Math.floor(n/100),p=Math.floor(n%100/10),s=n%10;const R=r===0?'':r===1?'seratus':SAT[r]+' ratus';let P='';const ps=n%100;
 if(ps===0)P='';else if(ps<10)P=SAT[ps];else if(ps===10)P='sepuluh';else if(ps===11)P='sebelas';else if(ps<20)P=SAT[s]+' belas';else P=SAT[p]+' puluh'+(s?' '+SAT[s]:'');return (R+' '+P).trim()};
for(let k=0;k<8;k++){const n=ri(101,999);const sw=[n+ri(1,9)*10,n-ri(1,9),Math.floor(n/10)+(n%10)*100].filter(x=>x>0&&x<1000&&x!==n);
 MTH.push({bab:'b1',q:`Lambang bilangan dari "${nama(n)}" adalah …`,o:opt3(String(n),sw.map(String)),a:String(n),n:`${nama(n)} = <b>${n}</b>.`});
 const m=ri(101,999),mw=[m+ri(1,9),m+ri(1,9)*100].filter(x=>x<1000);MTH.push({bab:'b1',q:`Nama bilangan ${m} adalah …`,o:opt3(nama(m),mw.map(nama)),a:nama(m),n:`${m} = <b>${nama(m)}</b>.`})}
const PL=['ratusan','puluhan','satuan'];
for(let k=0;k<8;k++){const n=ri(123,987),d=String(n);const i=k%3;const dig=d[i];
 if(dig==='0')continue;
 MTH.push({bab:'b1',q:`Pada bilangan ${n}, angka ${dig} menempati nilai tempat …`,o:shuf(PL),a:PL[i],n:`${d.split('').map((c,j)=>j===i?`<b>${c}</b>`:c).join('')}: angka ${dig} di tempat <b>${PL[i]}</b>.`});
 const val=Number(dig)*[100,10,1][i];MTH.push({bab:'b1',q:`Nilai angka ${dig} pada bilangan ${n} adalah …`,o:opt3(String(val),[String(Number(dig)),String(Number(dig)*[10,100,10][i]),String(val*10)]),a:String(val),n:`${dig} di tempat ${PL[i]} bernilai <b>${val}</b>.`})}
for(let k=0;k<6;k++){const a=ri(100,999);let b=k%3===0?a:ri(100,999);const s=a>b?'>':a<b?'<':'=';MTH.push({bab:'b1',q:`${a} … ${b}`,o:['>','<','='],a:s,n:`${a} ${s} ${b}. Bandingkan ratusan dulu, lalu puluhan, lalu satuan.`})}
for(let k=0;k<4;k++){const xs=uniq([ri(100,999),ri(100,999),ri(100,999)]);if(xs.length<3)continue;const up=k%2===0;const sorted=xs.slice().sort((p,q)=>up?p-q:q-p);
 MTH.push({bab:'b1',q:`Urutkan dari yang ${up?'terkecil':'terbesar'}: ${xs.join(', ')}`,o:opt3(sorted.join(', '),[xs.slice().sort((p,q)=>up?q-p:p-q).join(', '),[sorted[1],sorted[0],sorted[2]].join(', ')]),a:sorted.join(', '),n:`Urutan ${up?'naik':'turun'}: <b>${sorted.join(', ')}</b>.`})}
for(let k=0;k<6;k++){const a=ri(11,48),b=ri(11,49);const carry=k%2===0;let x=a,y=b;if(carry){x=ri(15,59);y=ri(15,39);if(x%10+y%10<10)y+=10-(x%10+y%10)}else{x=ri(11,54);y=ri(11,44);if(x%10+y%10>=10)y-=(x%10+y%10-9)}
 const s=x+y;MTH.push({bab:'b2',q:`${x} + ${y} = …`,o:opt3(String(s),[String(s+10),String(s-10),String(s+1)]),a:String(s),n:`${carry?'Dengan menyimpan':'Tanpa menyimpan'}: <b>${s}</b>.`})}
for(let k=0;k<6;k++){const borrow=k%2===0;let x=ri(41,98),y=ri(11,39);if(borrow&&x%10>=y%10)y=Math.floor(y/10)*10+Math.min(9,x%10+1);if(!borrow&&x%10<y%10)y=Math.floor(y/10)*10+x%10;
 const s=x-y;if(s<=0)continue;MTH.push({bab:'b2',q:`${x} − ${y} = …`,o:opt3(String(s),[String(s+10),String(s-10>0?s-10:s+2),String(s+1)]),a:String(s),n:`${borrow?'Dengan meminjam':'Tanpa meminjam'}: <b>${s}</b>.`})}
const STORY=[['Hector punya 25 kelereng. Ayah memberi 18 kelereng lagi. Berapa kelereng Hector sekarang?',43],['Di kelas ada 32 kursi. 15 kursi dipindahkan ke aula. Berapa kursi yang tersisa?',17],['Ibu membeli 46 jeruk dan 27 apel. Berapa jumlah buah semuanya?',73],['Ada 60 burung di pohon. 24 burung terbang. Berapa burung yang masih di pohon?',36],['Hector membaca 28 halaman hari ini dan 35 halaman besok. Berapa halaman semuanya?',63],['Kakak punya 52 permen, dibagikan 19 kepada teman. Sisa permen kakak …',33]];
STORY.forEach(([q,a])=>MTH.push({bab:'b2',q,o:opt3(String(a),[String(a+10),String(a-10),String(a+1)]),a:String(a),n:`Jawaban: <b>${a}</b>.`}));
ma('b3')([
 ['Bangun datar yang memiliki 3 sisi dan 3 sudut adalah …','segitiga',['persegi','lingkaran'],'<b>Segitiga</b>: 3 sisi, 3 sudut.'],
 ['Bangun datar dengan 4 sisi sama panjang adalah …','persegi',['persegi panjang','segitiga'],'<b>Persegi</b>: 4 sisi sama panjang.'],
 ['Bangun datar yang tidak memiliki sudut adalah …','lingkaran',['segitiga','persegi'],'<b>Lingkaran</b> dibentuk garis lengkung.'],
 ['Persegi panjang memiliki … sudut.','4',['3','0'],'Persegi panjang: <b>4</b> sudut.'],
 ['Contoh benda berbentuk lingkaran adalah …','jam dinding',['buku','penggaris'],'Jam dinding berbentuk <b>lingkaran</b>.'],
 ['Contoh benda berbentuk persegi panjang adalah …','papan tulis',['koin','roda'],'Papan tulis = <b>persegi panjang</b>.'],
 ['Bangun datar yang dibentuk oleh garis lengkung adalah …','lingkaran',['segitiga','persegi'],'Garis lengkung → <b>lingkaran</b>.'],
 ['Bangun ruang yang semua sisinya berbentuk persegi adalah …','kubus',['balok','tabung'],'<b>Kubus</b>: 6 sisi persegi.'],
 ['Contoh benda berbentuk kubus adalah …','dadu',['bola','kaleng'],'Dadu = <b>kubus</b>.'],
 ['Contoh benda berbentuk tabung adalah …','kaleng susu',['dadu','kotak pensil'],'Kaleng = <b>tabung</b>.'],
 ['Contoh benda berbentuk bola adalah …','bola sepak',['lemari','buku'],'Bola sepak = <b>bola</b>.'],
 ['Contoh benda berbentuk balok adalah …','kotak pensil',['bola','topi ulang tahun'],'Kotak pensil = <b>balok</b>.'],
 ['Contoh benda berbentuk kerucut adalah …','topi ulang tahun',['dadu','kaleng'],'Topi ulang tahun = <b>kerucut</b>.'],
 ['Bangun ruang yang permukaannya semua lengkung adalah …','bola',['kubus','balok'],'<b>Bola</b>: hanya permukaan lengkung.'],
 ['Bangun ruang yang permukaannya semua datar adalah …','kubus dan balok',['bola dan tabung','kerucut'],'<b>Kubus dan balok</b>: semua sisi datar.'],
 ['Tabung memiliki permukaan …','datar dan lengkung',['datar saja','lengkung saja'],'Tutup tabung datar, selimutnya <b>lengkung</b>.']]);
MTH.push({bab:'b3',sort:{bins:[['datar','Bangun datar','2 dimensi'],['ruang','Bangun ruang','punya isi']],items:[['segitiga','datar'],['persegi','datar'],['lingkaran','datar'],['kubus','ruang'],['tabung','ruang'],['bola','ruang']]},q:'Seret ke bangun datar atau bangun ruang.',n:'Datar: segitiga, persegi, lingkaran. Ruang: kubus, tabung, bola.'});
MTH.push({bab:'b3',sort:{bins:[['lurus','Garis lurus','bersudut'],['lengkung','Garis lengkung','tanpa sudut']],items:[['segitiga','lurus'],['persegi','lurus'],['persegi panjang','lurus'],['lingkaran','lengkung'],['setengah lingkaran','lengkung']]},q:'Seret bangun datar ke jenis garis pembentuknya.',n:'Lingkaran dan setengah lingkaran memakai garis lengkung.'});

/* ---------- tambahan soal ---------- */
pa('b3')([
 ['Tuhan menciptakan kita, jadi kita harus …','mengasihi Tuhan',['melupakan Tuhan','marah kepada Tuhan'],'Kita <b>mengasihi Tuhan</b> yang menciptakan kita.'],
 ['Doa yang diajarkan Tuhan Yesus kepada murid-murid-Nya adalah doa …','Bapa Kami',['makan','tidur'],'Yesus mengajarkan doa <b>Bapa Kami</b>.'],
 ['Saat bangun tidur, kita berdoa untuk …','bersyukur atas hari yang baru',['meminta mainan saja','mengeluh'],'Bangun tidur: <b>bersyukur</b>.'],
 ['Saat teman berdoa di kelas, kita …','ikut tenang dan tidak mengganggu',['berteriak','tertawa keras'],'Kita <b>menghormati</b> waktu berdoa.'],
 ['Sekolah Minggu adalah tempat anak-anak …','belajar firman Tuhan',['bermain HP','tidur'],'Di Sekolah Minggu kita <b>belajar firman Tuhan</b>.'],
 ['Persembahan di gereja kita berikan dengan …','hati yang tulus dan senang',['terpaksa','marah'],'Memberi dengan <b>sukacita</b>.']]);
PAK.push({bab:'b3',sort:{bins:[['ya','Mengasihi Tuhan','sikap baik'],['tdk','Tidak mengasihi Tuhan','perlu diubah']],items:[['berdoa sebelum tidur','ya'],['bernyanyi memuji Tuhan','ya'],['membaca Alkitab','ya'],['bermain saat ibadah','tdk'],['malas berdoa','tdk'],['berbohong kepada ibu','tdk']]},q:'Seret setiap sikap ke kotak yang benar.',n:'Berdoa, memuji, dan membaca Alkitab = mengasihi Tuhan.'});
pa('b4')([
 ['Petugas yang membuatkan atau menjual makanan di sekolah adalah …','petugas kantin',['pustakawan','satpam'],'<b>Petugas kantin</b>.'],
 ['Petugas yang mengatur kendaraan antar-jemput di depan sekolah biasanya …','satpam',['guru kelas','pustakawan'],'<b>Satpam</b> membantu menyeberang dan mengatur kendaraan.'],
 ['Di perpustakaan kita harus …','tenang dan merawat buku',['berlari','merobek buku'],'Perpustakaan: <b>tenang</b>, buku dirawat.'],
 ['Petugas UKS membantu kita ketika …','kita sakit atau terluka',['kita lapar','kita bermain'],'<b>UKS</b> menolong murid yang sakit.'],
 ['Kata yang sopan saat meminta tolong kepada petugas sekolah adalah …','tolong',['cepat!','hei!'],'Gunakan kata <b>tolong</b>.'],
 ['Mengapa kita perlu mendoakan petugas sekolah?','supaya Tuhan menjaga dan memberkati mereka',['supaya mereka pergi','tidak perlu'],'Kita <b>mendoakan</b> orang yang membantu kita.']]);
pa('b5')([
 ['Anggota keluarga inti terdiri dari …','ayah, ibu, dan anak',['guru dan murid','teman sekelas'],'Keluarga inti: <b>ayah, ibu, anak</b>.'],
 ['Ayah bekerja untuk …','memenuhi kebutuhan keluarga',['bermain saja','membuat kita sedih'],'Ayah bekerja <b>untuk keluarga</b>.'],
 ['Adik menangis karena jatuh. Sebagai kakak kita …','menolong dan menghiburnya',['memarahinya','membiarkannya'],'Kakak <b>menyayangi</b> adik.'],
 ['Saat ibu sakit, kita bisa …','mendoakan dan membantu ibu',['bermain terus','membuat rumah berantakan'],'<b>Mendoakan dan membantu</b>.'],
 ['Membereskan mainan sendiri setelah bermain adalah cara …','membantu orang tua',['membuat orang tua marah','bermalas-malasan'],'Itu <b>membantu orang tua</b>.'],
 ['Kita bersyukur kepada Tuhan atas keluarga dengan …','berdoa dan saling menyayangi',['bertengkar','tidak peduli'],'<b>Bersyukur</b> dan saling menyayangi.']]);
PAK.push({bab:'b5',sort:{bins:[['ya','Menghormati orang tua','anak baik'],['tdk','Tidak menghormati','perlu diubah']],items:[['menurut nasihat ibu','ya'],['membantu ayah mencuci mobil','ya'],['mengucapkan terima kasih','ya'],['membantah orang tua','tdk'],['berteriak kepada ibu','tdk'],['pura-pura tidak mendengar','tdk']]},q:'Seret setiap sikap ke kotak yang benar.',n:'Menurut, membantu, berterima kasih = hormat kepada orang tua.'});
pa('b6')([
 ['Di sekolah kita mendapat banyak teman. Kita harus …','berteman dengan semua',['memilih-milih teman','mengejek teman baru'],'Berteman dengan <b>semua</b>.'],
 ['Teman baru belum punya teman bermain. Kita …','mengajaknya bermain',['menjauhinya','menertawakannya'],'<b>Ajak bermain</b>.'],
 ['Jika berbuat salah kepada teman, kita harus …','meminta maaf',['diam saja','menyalahkan teman'],'<b>Minta maaf</b>.'],
 ['Jika teman meminta maaf, kita …','memaafkannya',['tetap marah','membalasnya'],'Yesus mengajar kita <b>mengampuni</b>.'],
 ['Datang ke sekolah tepat waktu menunjukkan sikap …','disiplin',['malas','sombong'],'Tepat waktu = <b>disiplin</b>.'],
 ['Allah memberi kita kepandaian. Kita menggunakannya untuk …','belajar dan menolong orang lain',['menyombongkan diri','mengejek teman'],'Pakai kepandaian untuk <b>kebaikan</b>.']]);
PAK.push({bab:'b6',sort:{bins:[['ya','Bertumbuh baik','di sekolah'],['tdk','Tidak baik','perlu diubah']],items:[['mengerjakan PR','ya'],['meminjamkan pensil','ya'],['meminta maaf','ya'],['mencontek','tdk'],['mengejek teman','tdk'],['datang terlambat','tdk']]},q:'Seret setiap sikap ke kotak yang benar.',n:'Rajin, berbagi, minta maaf = bertumbuh baik.'});
const TP2='Cara Menanam Biji Kacang Hijau\n1. Siapkan gelas plastik dan kapas.\n2. Basahi kapas dengan air, lalu letakkan di dalam gelas.\n3. Taruh biji kacang hijau di atas kapas.\n4. Letakkan gelas di tempat yang terkena cahaya matahari.\n5. Siram kapas setiap hari.'.replace(/\n/g,'<br>');
ia('b1')([
 ['Judul teks petunjuk di atas adalah …','Cara Menanam Biji Kacang Hijau',['Cara Mencuci Tangan','Kacang Goreng'],'Judul ada di baris pertama.',TP2],
 ['Bahan yang diperlukan menurut teks adalah …','gelas plastik, kapas, air, dan biji kacang hijau',['tanah dan pot besar','pasir dan batu'],'Lihat langkah 1–3.',TP2],
 ['Gelas diletakkan di tempat yang …','terkena cahaya matahari',['gelap','di dalam lemari'],'Langkah 4: <b>terkena cahaya matahari</b>.',TP2],
 ['Langkah ke-3 adalah …','menaruh biji kacang hijau di atas kapas',['menyiram kapas setiap hari','menyiapkan gelas'],'Langkah 3: <b>taruh biji di atas kapas</b>.',TP2],
 ['Kapas disiram …','setiap hari',['seminggu sekali','tidak pernah'],'Langkah 5: <b>setiap hari</b>.',TP2],
 ['Tanggapan yang sesuai dengan isi teks adalah …','Langkahnya urut, jadi aku bisa mencoba di rumah',['Teks ini tentang mencuci baju','Aku tidak tahu judulnya'],'Tanggapan harus <b>sesuai isi teks</b>.',TP2],
 ['Teks petunjuk biasanya ditulis dengan …','nomor urut langkah',['gambar saja','lagu'],'Langkah diberi <b>nomor urut</b>.'],
 ['Kalimat petunjuk yang benar adalah …','Masukkan buku ke dalam tas.',['Buku itu warna merah.','Aku suka buku.'],'Kalimat petunjuk berisi <b>perintah langkah</b>.'],
 ['Contoh teks petunjuk adalah …','cara membuat jus jeruk',['cerita Kancil','puisi ibu'],'Cara membuat sesuatu = <b>teks petunjuk</b>.'],
 ['Jika kita menulis teks petunjuk, langkah pertama yang ditulis adalah …','menyiapkan alat dan bahan',['hasil akhirnya','membersihkan alat'],'Mulai dari <b>menyiapkan alat dan bahan</b>.']]);
IND.push({bab:'b1',build:['Siapkan sikat dan pasta gigi.','Oleskan pasta gigi pada sikat.','Gosok gigi pelan-pelan.','Berkumur dengan air bersih.'],bid:1,q:'Tulis teks petunjuk: urutkan langkah menggosok gigi',sub:'Ketuk langkah dari yang pertama sampai terakhir.',n:'Siapkan → oleskan → gosok → berkumur.'});
for(let k=0;k<6;k++){const carry=k%2===0;let x,y;do{x=ri(25,75);y=ri(12,24)}while(carry!==((x%10)+(y%10)>=10));
 MTH.push({bab:'b2',q:`${x} + ${y} = …`,o:opt3(String(x+y),[String(x+y+10),String(x+y-10),String(x+y-1)]),a:String(x+y),n:`${carry?'Satuan '+(x%10)+' + '+(y%10)+' = '+((x%10)+(y%10))+', simpan 1 ke puluhan':'Tanpa menyimpan'}: <b>${x+y}</b>.`})}
for(let k=0;k<6;k++){const borrow=k%2===0;let x,y;do{x=ri(40,95);y=ri(12,35)}while(borrow!==((x%10)<(y%10))||x<=y);
 MTH.push({bab:'b2',q:`${x} − ${y} = …`,o:opt3(String(x-y),[String(x-y+10),String(x-y+1),String(Math.abs(x-y-10)||2)]),a:String(x-y),n:`${borrow?'Satuan '+(x%10)+' kurang dari '+(y%10)+', pinjam 1 puluhan':'Tanpa meminjam'}: <b>${x-y}</b>.`})}
[['Ada 38 siswa laki-laki dan 29 siswa perempuan. Berapa jumlah siswa?',67],['Bu guru punya 75 buku. Dibagikan 48 buku. Sisa buku …',27],['Hector menabung 45 ribu, lalu 36 ribu. Jumlah tabungan Hector … ribu.',81],['Di kebun ada 91 bunga. 57 bunga dipetik. Berapa bunga yang tersisa?',34]].forEach(([q,a])=>MTH.push({bab:'b2',q,o:opt3(String(a),[String(a+10),String(a-10),String(a+1)]),a:String(a),n:`Jawaban: <b>${a}</b>.`}));

/* ---------- pasang ke aplikasi ---------- */
QS.pak=PAK;
QS.indo.forEach(q=>q.bab='umum');QS.indo=[...IND,...QS.indo];
QS.eng.forEach(q=>q.bab='umum');QS.eng=[...ENG,...QS.eng];
QS.math.forEach(q=>q.bab='b4');QS.math=[...MTH,...QS.math];
const pkn0=QS.pkn.filter(q=>q.bab==='umum'),pknA=QS.pkn.filter(q=>q.bab==='aturan'),pknS=QS.pkn.filter(q=>q.bab==='sederhana');
QS.pkn=[...PKN,...pkn0.map(q=>Object.assign(q,{bab:/aturan|melanggar/i.test(q.q)?'aturan':'garuda'})),...pknA,...pknS];
const keep=k=>SUBJ[k];const old={mand:keep('mand'),indo:keep('indo'),eng:keep('eng'),pkn:keep('pkn'),math:keep('math')};
Object.keys(SUBJ).forEach(k=>delete SUBJ[k]);
Object.assign(SUBJ,{
 mand:Object.assign(old.mand,{sub:'Selasa 1 Des · sesuai kisi-kisi Bab 1–6'}),
 pak:{name:'Agama Kristen',sub:'Selasa 1 Des · Bab 3, 4, 5, 6',c:'#8A5A2B',check:true,babs:['b3','b4','b5','b6'],blbl:{b3:'Bab 3 Sikap kepada Tuhan',b4:'Bab 4 Petugas sekolah',b5:'Bab 5 Keluarga',b6:'Bab 6 Bertumbuh di sekolah'},allLbl:'Bab 3–6'},
 indo:Object.assign(old.indo,{sub:'Rabu 2 Des · teks petunjuk dan fabel',check:false,babs:['b1','b2','umum'],bonus:['umum'],blbl:{b1:'Bab 1 Teks petunjuk',b2:'Bab 2 Fabel dan kata',umum:'Pengayaan'},allLbl:'Bab 1–2'}),
 eng:Object.assign(old.eng,{sub:'Kamis 3 Des · grammar sesuai kisi-kisi',check:false,babs:['tense','article','prep','there','would','umum'],bonus:['umum'],blbl:{tense:'Present tense (he/she)',article:'a, an, some, any',prep:'Preposition place & time',there:'There is / there are',would:'Would you like…?',umum:'Kosakata Unit 1–4'},allLbl:'Semua grammar'}),
 pkn:Object.assign(old.pkn,{name:'Pendidikan Pancasila',sub:'Kamis 3 Des · Bab 1 Garuda, Bab 2 aturan di rumah',babs:['garuda','aturan','sederhana'],bonus:['sederhana'],blbl:{garuda:'Bab 1 Garuda Pancasila',aturan:'Bab 2 Aturan di rumah',sederhana:'Hidup sederhana'},allLbl:'Bab 1–2'}),
 math:Object.assign(old.math,{sub:'Jumat 4 Des · Bab 1–4',babs:['b1','b2','b3','b4'],blbl:{b1:'Bab 1 Bilangan',b2:'Bab 2 Tambah & kurang',b3:'Bab 3 Bangun datar & ruang',b4:'Bab 4 Posisi & pola'},allLbl:'Bab 1–4'})});
})();
SUBJ_COL.pak=['#6E52A0','#B9A3E0'];applyTheme();
SICO.pak='<path d="M12 3v18M7 8h10"/>';
if(!SAVE.day)V.day='min';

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
 {key:'sen',day:'Senin malam',for:'Selasa, 1 Des',school:[['Info','Masuk 07.00–09.45 · pakai seragam putih kotak'],['Mandarin','ASAS: pelajari sesuai kisi-kisi'],['Agama Kristen','ASAS: pelajari sesuai kisi-kisi (Bab 3, 4, 5, 6)']],
  tasks:[['mand','Mandarin: ⭐ Kisi-kisi ASAS (lembar latihan sekolah)','20 mnt'],['mand','Mandarin Bab 4–6 + soal campuran','10 mnt'],['pak','Agama Kristen Bab 5–6, lalu semua bab','15 mnt']],tip:'Besok masuk 07.00, pulang 09.45. Siapkan seragam putih kotak malam ini. Bawa bekal.'},
 {key:'sel',day:'Selasa malam',for:'Rabu, 2 Des',school:[['B. Indonesia','ASAS: Bab 1 teks petunjuk, Bab 2 fabel']],
  tasks:[['indo','B. Indonesia: 🎯 Simulasi ASAS (43 soal)','20 mnt'],['indo','Ulangi soal yang salah + lembar PDF latihan menulis','20 mnt']],tip:'Satu mapel saja besok. Baca cerita fabel pelan-pelan.'},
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
{/* ---------- B. Indonesia dari buku Erlangga Sprint & lembar sekolah ---------- */
const I0=IND.length;
const RB='Mencuci Rambut<br>Arya rajin mencuci rambutnya agar rambutnya bersih. Rambut Arya menjadi sehat dan wangi.<br>1. Arya menyiram rambutnya dengan air.<br>2. Arya mengambil sampo, lalu menuangkan ke telapak tangan.<br>3. Arya mengusapkan sampo ke rambutnya sampai berbusa.<br>4. Setelah itu, Arya membilas rambutnya dengan air sampai bersih.<br>5. Arya mengeringkan rambutnya dengan handuk.';
const SP='Membuang Sampah Sesuai Jenisnya<br>1. Perhatikan jenis sampah yang ingin kamu buang.<br>2. Masukkan sampah sisa makanan ke tempat sampah hijau.<br>3. Masukkan sampah plastik ke tempat sampah kuning.<br>4. Masukkan sampah baterai bekas ke tempat sampah merah.<br>5. Tutuplah tempat sampah setelah digunakan.<br>6. Cucilah tanganmu setelah membuang sampah.';
const TH='Cara Membuat Teh Manis Hangat<br>1. Tuangkan air panas ke dalam gelas.<br>2. Masukkan kantong teh celup.<br>3. Tambahkan gula sesuai selera.<br>4. Aduklah teh hingga gula larut.<br>5. Diamkan selama 3 menit.<br>6. Teh manis siap disajikan.';
const SPD='Membersihkan Sepeda<br>Rudi mencuci sepedanya dibantu ayahnya.<br>1. Siapkan ember berisi air sabun.<br>2. Basahi sepeda dengan air.<br>3. Celupkan kain lap ke ember berisi air sabun.<br>4. Gosoklah semua bagian sepeda dengan kain lap.<br>5. Bilaslah kembali sepeda dengan air bersih.';
ia('b1')([
 ['Teks yang berisi langkah-langkah melakukan suatu kegiatan disebut teks …','petunjuk',['cerita','fabel'],'Teks <b>petunjuk</b>.'],
 ['Teks petunjuk dapat disebut juga teks …','instruksi',['penjelas','cerita'],'Teks petunjuk = teks <b>instruksi</b>. (Di buku Hector memilih "penjelas"; yang benar instruksi.)'],
 ['Teks petunjuk memberi …','arahan',['hiburan','hadiah'],'Teks petunjuk memberi <b>arahan</b> yang membantu kita melakukan sesuatu.'],
 ['Langkah-langkah adalah urutan kegiatan dari … hingga …','awal … akhir',['akhir … awal','tengah … awal'],'Dari <b>awal hingga akhir</b>.'],
 ['Dengan membaca teks petunjuk, kita dapat melakukan sesuatu dengan …','benar',['salah','asal-asalan'],'Supaya kita melakukannya dengan <b>benar</b>.'],
 ['Apa yang terjadi jika kita tidak mengikuti langkah yang benar?','hasilnya bisa salah',['hasilnya pasti lebih bagus','tidak ada akibatnya'],'Langkah harus <b>urut</b> supaya hasilnya benar.'],
 ['KBBI kependekan dari …','Kamus Besar Bahasa Indonesia',['Kitab Bahasa Bacaan Indonesia','Kamus Bacaan Bahasa Inggris'],'KBBI = <b>Kamus Besar Bahasa Indonesia</b>, untuk mencari makna kata.'],
 ['Makna kata "membilas" adalah …','mencuci yang kedua kalinya dengan air bersih',['memegang sesuatu lalu membawanya','membersihkan dengan sabun saja'],'<b>Membilas</b> = mencuci kedua kalinya (air bersih).'],
 ['Makna kata "mengambil" adalah …','memegang sesuatu lalu membawanya',['membersihkan dengan air','menuang air'],'<b>Mengambil</b> = memegang sesuatu lalu membawanya.'],
 ['Makna kata "menyiram" adalah …','membersihkan dengan mengguyurkan air',['memegang lalu membawa','mengeringkan dengan handuk'],'<b>Menyiram</b> = mengguyurkan air.'],
 ['Makna kata "mencuci" adalah …','membersihkan dengan menggunakan air atau barang cair',['mengeringkan dengan handuk','memotong kuku'],'<b>Mencuci</b>.'],
 ['Kata-kata sederhana adalah kata yang …','mudah dipahami dan sering dipakai sehari-hari',['sulit dan jarang dipakai','hanya ada di kamus'],'Kata sederhana <b>mudah dipahami</b>.'],
 ['Mengapa Arya mencuci rambut?','agar rambutnya bersih',['agar rambutnya basah','karena disuruh teman'],'Arya mencuci rambut <b>agar rambutnya bersih</b>.',RB],
 ['Dua benda yang digunakan untuk mencuci rambut adalah …','sampo dan air',['sabun cuci dan sapu','pasta gigi dan sikat'],'<b>Sampo dan air</b>.',RB],
 ['Benda untuk mengeringkan rambut Arya adalah …','handuk',['sisir','tisu'],'Arya mengeringkan rambut dengan <b>handuk</b>.',RB],
 ['Apa yang terjadi jika rambut tidak dicuci?','rambut menjadi kotor dan bau',['rambut menjadi wangi','rambut makin bersih'],'Rambut <b>kotor dan bau</b>.'],
 ['Langkah ke-3 mencuci rambut adalah …','mengusapkan sampo sampai berbusa',['menyiram rambut dengan air','mengeringkan dengan handuk'],'Langkah 3: <b>usapkan sampo sampai berbusa</b>.',RB],
 ['Sampah sisa makanan dimasukkan ke tempat sampah berwarna …','hijau',['kuning','merah'],'Sisa makanan → <b>hijau</b>.',SP],
 ['Sampah plastik dimasukkan ke tempat sampah berwarna …','kuning',['hijau','merah'],'Plastik → <b>kuning</b>.',SP],
 ['Sampah baterai bekas dimasukkan ke tempat sampah berwarna …','merah',['kuning','hijau'],'Baterai bekas → <b>merah</b>.',SP],
 ['Setelah membuang sampah, kita harus …','mencuci tangan',['bermain lagi','langsung makan'],'Langkah 6: <b>cucilah tanganmu</b>.',SP],
 ['Teks petunjuk di atas dibuat untuk menunjukkan cara …','membuat teh manis hangat',['menjual teh manis hangat','meminum teh manis hangat'],'Cara <b>membuat</b>. (Di buku Hector memilih "meminum".)',TH],
 ['Langkah pertama untuk membuat teh manis hangat adalah …','tuangkan air panas ke dalam gelas',['aduklah teh hingga larut','diamkan selama 3 menit'],'Langkah 1: <b>tuangkan air panas</b>.',TH],
 ['Bahan yang bisa ditambahkan sesuai selera adalah …','gula',['garam','sirop'],'Tambahkan <b>gula</b> sesuai selera.',TH],
 ['"Adik mencuci … sebelum makan." Kata yang tepat adalah …','tangan',['kaki','baju'],'Mencuci <b>tangan</b> sebelum makan.'],
 ['Gambar: Nisa mencuci tangan. Langkah pertama mencuci tangan adalah …','basahkan tangan dengan air',['keringkan tangan dengan tisu','bilaslah tangan'],'Langkah 1: <b>basahkan tangan dengan air</b>.'],
 ['Langkah pertama mencuci gelas adalah …','basahi gelas dengan air',['bilaslah gelas','letakkan gelas di rak'],'<b>Basahi gelas</b> dulu. Bilas itu langkah ke-3. (Hector menulis "Bilas" di langkah 1.)'],
 ['Saat menggunting kuku, setelah menjepitkan gunting pada ujung kuku, kita …','menggunting kuku perlahan dengan hati-hati',['membuang gunting','langsung mencuci rambut'],'<b>Guntinglah kuku secara perlahan</b>. Mintalah bimbingan orang tua.'],
 ['Sisa potongan kuku sebaiknya …','dikumpulkan lalu dibuang ke tempat sampah',['dibiarkan di lantai','dimasukkan ke saku'],'<b>Kumpulkan lalu buang</b> ke tempat sampah.'],
 ['Benda untuk menggunting kuku adalah …','gunting kuku',['sabun','sikat gigi'],'<b>Gunting kuku</b>. Sabun membersihkan tubuh; sikat gigi untuk menyikat gigi.'],
 ['Manakah langkah membersihkan sepeda yang sesuai teks?','Basahi sepeda dengan air.',['Siapkan ember berisi kain.','Keringkan sepeda dengan handuk dulu.'],'Sesuai teks: <b>Basahi sepeda dengan air</b>. Embernya berisi air <b>sabun</b>, bukan kain.',SPD],
 ['Setelah dibantu Ayah, sebaiknya Rudi mengucapkan …','"Terima kasih, Ayah, sudah membantu aku."',['"Maaf, Ayah."','"Permisi, Ayah."'],'Kata ajaib <b>terima kasih</b> karena Ayah sudah membantu.',SPD],
 ['Kata ajaib yang diucapkan ketika ingin bertanya adalah …','permisi',['silakan','terima kasih'],'<b>Permisi</b> diucapkan ketika ingin berbicara, bertanya, dan lewat di depan orang.'],
 ['Kata ajaib yang diucapkan ketika memberi izin kepada orang lain adalah …','silakan',['tolong','maaf'],'<b>Silakan</b> = memberi izin.'],
 ['Kata ajaib yang diucapkan ketika meminta bantuan adalah …','tolong',['silakan','permisi'],'<b>Tolong</b> = meminta bantuan.'],
 ['Kata ajaib yang diucapkan ketika menerima bantuan, hadiah, atau pujian adalah …','terima kasih',['maaf','permisi'],'<b>Terima kasih</b>.'],
 ['Kata ajaib yang diucapkan ketika berbuat salah, menolak ajakan, atau menyela pembicaraan adalah …','maaf',['silakan','tolong'],'<b>Maaf</b>.'],
 ['Saat menerima hadiah, kita TIDAK mengucapkan …','maaf',['terima kasih','terima kasih banyak'],'Saat dapat hadiah ucapkan <b>terima kasih</b>, bukan maaf.'],
 ['Saat menceritakan kembali teks petunjuk, kita menggunakan bahasa yang …','sopan',['kasar','sesuka hati'],'Bahasa <b>sopan</b> terdengar ramah, teman senang mendengarkan.'],
 ['Menceritakan kembali isi teks petunjuk dilakukan dengan bahasa …','sendiri',['asing','daerah saja'],'Ceritakan dengan <b>bahasamu sendiri</b>.'],
 ['Sikap sopan sebelum bercerita di depan kelas adalah …','mengangkat tangan',['berteriak','langsung maju tanpa izin'],'<b>Mengangkat tangan</b> termasuk sikap sopan.'],
 ['"… kita harus menyikat gigi?" (alasan) Kata tanya yang tepat adalah …','Mengapa',['Siapa','Di mana'],'Alasan → <b>Mengapa</b>.'],
 ['"… cara menyikat gigi yang benar?" Kata tanya yang tepat adalah …','Bagaimana',['Siapa','Kapan'],'Cara → <b>Bagaimana</b>.'],
 ['Jawab: "Rina ingin mejanya terlihat rapi." Pertanyaannya adalah …','Siapa yang ingin mejanya terlihat rapi?',['Mengapa meja Rina rapi?','Di mana meja Rina?'],'Orang → <b>Siapa</b> yang ingin mejanya terlihat rapi?'],
 ['Jawab: "Boby menangis karena jatuh dari sepeda." Pertanyaannya adalah …','Mengapa Boby menangis?',['Siapa yang jatuh?','Kapan Boby menangis?'],'Ada kata "karena" → <b>Mengapa Boby menangis?</b>'],
 ['Kata tanya "adiksimba" tidak termasuk …','bilamana',['kapan','bagaimana'],'adiksimba: apa, di mana, kapan, siapa, mengapa, bagaimana.'],
 ['Posisi tubuh yang benar saat menulis adalah …','duduk tegak',['bungkuk','berbaring'],'<b>Duduk tegak</b>, tidak bungkuk.'],
 ['Kita sebaiknya menulis di tempat yang …','terang',['gelap','berisik'],'Tempat yang <b>terang</b>.'],
 ['Alas untuk menulis sebaiknya …','rata',['miring','bergelombang'],'Alas yang <b>rata</b>.'],
 ['Tema dalam teks petunjuk adalah …','hal utama yang dibahas',['nama penulis','gambar di teks'],'Tema = <b>hal utama</b> yang dibahas.'],
 ['Menulis teks petunjuk bermanfaat untuk …','membantu orang lain melakukan sesuatu dengan benar',['membuat orang bingung','menghibur saja'],'<b>Membantu orang lain</b>.'],
 ['Kata dasar "menyiram" adalah …','siram',['nyiram','menyir'],'me + <b>siram</b>.'],
 ['Kata dasar "menuangkan" adalah …','tuang',['nuang','tuangkan'],'me + <b>tuang</b> + kan.'],
 ['Kata dasar "mengusapkan" adalah …','usap',['ngusap','usapkan'],'meng + <b>usap</b> + kan.'],
 ['Kata dasar "mengeringkan" adalah …','kering',['ngering','eringkan'],'meng + <b>kering</b> + kan.'],
 ['Suku kata "menuangkan" adalah …','me-nu-ang-kan',['me-nuang-kan','men-u-ang-kan'],'<b>me-nu-ang-kan</b> (4 suku kata).'],
 ['Suku kata "mengeringkan" adalah …','me-nge-ring-kan',['meng-er-ing-kan','me-ngering-kan'],'<b>me-nge-ring-kan</b>.'],
 ['Suku kata "menyiram" adalah …','me-nyi-ram',['meny-i-ram','me-nyiram'],'<b>me-nyi-ram</b>.']]);
IND.push({bab:'b1',sort:{bins:[['h','Hijau','sisa makanan'],['k','Kuning','plastik'],['m','Merah','baterai']]},q:'Hubungkan sampah dengan warna tempat sampahnya. (sumber: buku hal. 11)',n:'Sisa makanan → hijau, plastik → kuning, baterai bekas → merah.',...{}});
IND[IND.length-1].sort.items=[['kulit pisang','h'],['nasi sisa','h'],['botol plastik','k'],['kantong plastik','k'],['baterai bekas','m']];
IND.push({bab:'b1',sort:{bins:[['pm','Permisi','bertanya / lewat'],['tl','Tolong','minta bantuan'],['tk','Terima kasih','dibantu / hadiah'],['mf','Maaf','berbuat salah']],items:[['ingin bertanya kepada guru','pm'],['lewat di depan orang','pm'],['minta diambilkan buku','tl'],['menerima hadiah ulang tahun','tk'],['dipuji guru','tk'],['menabrak teman','mf'],['menolak ajakan bermain','mf']]},q:'Seret setiap keadaan ke kata ajaib yang tepat.',n:'Permisi, tolong, terima kasih, maaf (dan silakan untuk memberi izin).'});
IND.push({bab:'b1',build:['Ambillah gunting kukumu.','Arahkan gunting kuku ke jari tanganmu.','Jepitkan gunting kuku pada ujung kuku.','Guntinglah kuku secara perlahan.','Buanglah sisa potongan kuku ke tempat sampah.'],bid:1,q:'Urutkan langkah Cara Menggunting Kuku',sub:'Ketuk langkah dari pertama sampai terakhir.',n:'Ambil → arahkan → jepitkan → gunting perlahan → buang.'});
IND.push({bab:'b1',build:['Basahkan tangan dengan air.','Ambillah sabun secukupnya.','Gosoklah telapak dan punggung tangan.','Gosok sela-sela jari.','Bilaslah tangan dengan air bersih.','Keringkan tangan dengan tisu.'],bid:1,q:'Urutkan langkah Cara Mencuci Tangan yang Benar',sub:'Ketuk langkah dari pertama sampai terakhir.',n:'Basahkan → sabun → gosok telapak → sela jari → bilas → keringkan.'});
IND.push({bab:'b1',build:['Ambil sepatu.','Longgarkan tali sepatu.','Masukkan kaki ke sepatu.','Ikat tali sepatu.'],bid:1,q:'Urutkan langkah Cara Memakai Sepatu',sub:'Ketuk langkah dari pertama sampai terakhir.',n:'Ambil → longgarkan tali → masukkan kaki → ikat.'});
IND.push({bab:'b1',build:['Basahi gelas dengan air.','Gosok gelas dengan sabun.','Bilaslah hingga bersih dari sabun.','Letakkan gelas di rak.'],bid:1,q:'Urutkan langkah Cara Mencuci Gelas',sub:'Ketuk langkah dari pertama sampai terakhir.',n:'Basahi → gosok sabun → bilas → letakkan di rak.'});
IND.push({bab:'b1',build:['Ambil sapu.','Peganglah sapu dengan tangan kanan.','Sapu lantai dari pinggir ke tengah.','Kumpulkan sampah.','Buanglah sampah ke tempat sampah.'],bid:1,q:'Urutkan langkah Menyapu Lantai',sub:'Ketuk langkah dari pertama sampai terakhir.',n:'Ambil sapu → pegang → sapu dari pinggir → kumpulkan → buang.'});
const DTP='Dua Tupai Bersahabat<br>Di hutan yang lebat, tinggal dua tupai bernama Tina dan Tutu. Suatu sore, Tutu kelaparan. Tina mengajak Tutu ke sarangnya di dekat sungai dan berbagi kacang. Tutu sangat senang.';
const KRO='Di hutan, hiduplah Karo si kura-kura. Karo adalah kura-kura yang sabar. Ia juga suka menolong. Suatu pagi, ia melihat Rubi si rubah. Rubi tampak gelisah. Karo pun menghampirinya dan bertanya, "Ada apa, Rubi?" "Aku tersesat," kata Rubi. Rubi ingin pergi ke mata air. Akhirnya Karo menuntun Rubi ke sana.';
const MK='Moli dan Kuku<br>Di hutan, hiduplah Moli dan Kuku, dua beruang petualang. Pada pagi hari, mereka pergi ke sungai menggunakan peta. Kuku bertugas membaca peta. Moli bertugas mengawasi keadaan sekitar. "Maaf Moli, sepertinya kita tersesat. Aku tidak jelas melihat karena mengantuk," kata Kuku. Moli menggantikan Kuku membaca peta. Akhirnya, mereka tiba di sungai pada sore hari.';
const SMB='Kisah Semut dan Burung Merpati<br>Seekor Semut kehausan dan hanyut di sungai. Burung Merpati yang baik hati menjatuhkan sehelai daun. Semut naik ke daun dan selamat. Beberapa hari kemudian, seorang pemburu mengarahkan senapan ke Merpati. Semut menggigit kaki pemburu. "Aduh!" teriak pemburu kesakitan. Merpati terbang menjauh. Mereka berjanji saling menolong sebagai sahabat.';
const SK='Kisah Sisi dan Ciko<br>Pada pagi hari di hutan, Sisi si merak suka memamerkan bulunya yang indah. Ia sombong dan tidak mau bermain dengan Ciko si macan tutul. Suatu hari bulu Sisi tersangkut semak berduri. Ciko yang suka menolong membantunya. Sisi malu dan berjanji tidak sombong lagi.';
const BB='Bebek Hitam dan Bebek Putih<br>Bebek Hitam suka menyelam, Bebek Putih suka berenang cepat. Keduanya baik hati dan suka menolong. Suatu sore hujan turun dan sungai menjadi deras. Mereka saling membantu sampai ke tepi. Esok paginya mereka bermain lagi bersama.';
ia('b2')([
 ['Fabel adalah cerita yang tokohnya …','hewan',['manusia','tumbuhan'],'Tokoh fabel = <b>hewan</b> yang bertingkah seperti manusia.'],
 ['Dalam fabel biasanya berisi pesan yang baik. Pesan itu diharapkan dapat … oleh pembacanya.','dicontoh',['dibiarkan','ditertawakan'],'Pesan baik untuk <b>dicontoh</b>.'],
 ['Kabar atau berita tentang sesuatu disebut …','informasi',['amanat','latar'],'<b>Informasi</b> = kabar atau berita.'],
 ['Kata "lebat" dalam "hutan yang lebat" bermakna …','tebal dan rapat sekali',['jarang dan tipis','basah sekali'],'Lebat = <b>tebal dan rapat</b>.',DTP],
 ['Makna kata "sarang" adalah …','tempat kediaman atau persembunyian',['aliran air yang besar','tanah luas berisi pohon'],'Sarang = <b>tempat tinggal/persembunyian</b>.'],
 ['Makna kata "sungai" adalah …','aliran air yang besar',['tanah luas berpohon','tempat persembunyian'],'Sungai = <b>aliran air yang besar</b>.'],
 ['Makna kata "senang" adalah …','suka; gembira',['sedih','takut'],'Senang = <b>suka, gembira</b>.'],
 ['Watak Tina dalam cerita adalah …','suka berbagi',['sombong','pelit'],'Tina <b>suka berbagi</b>.',DTP],
 ['Judul yang tepat untuk fabel di atas adalah …','"Karo Si Penolong"',['"Rubi Penolong Karo"','"Karo dan Rubi Tersesat"'],'Karo yang menolong → <b>Karo Si Penolong</b>.',KRO],
 ['Watak tokoh Karo adalah …','penolong',['sombong','pemalas'],'Karo sabar dan <b>suka menolong</b>.',KRO],
 ['Latar waktu dalam fabel Karo adalah …','pagi hari',['siang hari','sore hari'],'"Suatu <b>pagi</b> …"',KRO],
 ['Latar tempat dalam fabel Karo adalah …','hutan',['kebun','pasar'],'"Di <b>hutan</b> …"',KRO],
 ['Kata "menghampiri" jika diceraikan menurut suku katanya adalah …','meng-ham-pi-ri',['meng-ham-piri','me-ng-ham-pi-ri'],'<b>meng-ham-pi-ri</b>.',KRO],
 ['Persamaan kata "menghampiri" adalah …','mendekati',['menjauhi','membiarkan'],'Menghampiri = <b>mendekati</b>.'],
 ['Latar tempat dan waktu di awal cerita Moli dan Kuku adalah …','di hutan dan pagi hari',['di sungai dan sore hari','di kebun binatang dan siang hari'],'Awal cerita: <b>di hutan, pagi hari</b>.',MK],
 ['Tokoh dalam fabel Moli dan Kuku adalah …','hewan beruang',['monyet dan kelinci','beruang dan kancil'],'Moli dan Kuku = dua <b>beruang</b>.',MK],
 ['Moli dan Kuku menggunakan peta agar …','tidak tersesat',['mudah melihat gambar','kelihatan keren'],'Peta dipakai agar <b>tidak tersesat</b>.',MK],
 ['Mengapa Kuku tidak jelas membaca peta?','karena mengantuk',['karena petanya hilang','karena hujan'],'Kuku <b>mengantuk</b>.',MK],
 ['Watak Kuku yang mengaku tersesat adalah …','jujur',['sombong','pemarah'],'Kuku berkata terus terang: <b>jujur</b>.',MK],
 ['Lawan kata "pergi" adalah …','pulang',['berangkat','jalan-jalan'],'Pergi >< <b>pulang</b>.'],
 ['Kata "menggantikan" jika diceraikan menurut suku katanya adalah …','meng-gan-ti-kan',['meng-gan-tikan','meng-ganti-kan'],'<b>meng-gan-ti-kan</b>.',MK],
 ['Ada berapa tokoh dalam Kisah Semut dan Burung Merpati?','3, yaitu Semut, Merpati, dan Pemburu',['2, yaitu Semut dan Merpati','4, yaitu Semut, Merpati, Pemburu, dan Kancil'],'<b>3 tokoh</b>: Semut, Burung Merpati, Pemburu.',SMB],
 ['Watak Pemburu dalam cerita adalah …','jahat',['baik hati','suka menolong'],'Pemburu ingin menembak Merpati: <b>jahat</b>.',SMB],
 ['Tokoh yang dapat ditiru dan alasannya adalah …','Semut dan Merpati, karena mereka saling menolong',['Pemburu, karena ia pemberani','Semut, karena ia hanyut'],'Tulis tokohnya <b>dan alasannya</b> ("karena …").',SMB],
 ['Pesan cerita Semut dan Burung Merpati adalah …','kita harus saling menolong dan berhati-hati',['kita boleh menembak burung','kita tidak perlu berteman'],'<b>Saling menolong dan berhati-hati</b>.',SMB],
 ['Watak Sisi si merak adalah …','sombong',['penolong','rajin'],'Sisi suka pamer: <b>sombong</b>.',SK],
 ['Watak Ciko si macan tutul adalah …','suka menolong',['sombong','pemalas'],'Ciko <b>suka menolong</b>.',SK],
 ['Latar dalam Kisah Sisi dan Ciko adalah …','hutan, pagi hari',['sungai, malam hari','sekolah, siang hari'],'<b>Hutan, pagi hari</b>.',SK],
 ['Watak Bebek Hitam dan Bebek Putih adalah …','baik hati dan suka menolong',['sangat penakut','sombong'],'<b>Baik hati, suka menolong</b>. (Jangan centang "sangat penakut".)',BB],
 ['Bebek yang suka menyelam adalah …','Bebek Hitam',['Bebek Putih','keduanya tidak suka'],'Hitam menyelam, Putih berenang cepat.',BB],
 ['Unsur fabel yang berupa pelaku dalam cerita disebut …','tokoh',['latar','alur'],'<b>Tokoh</b> = pelaku cerita (dalam fabel: hewan).'],
 ['Sifat tokoh dalam cerita disebut …','watak',['amanat','alur'],'<b>Watak</b>: ada watak baik dan buruk.'],
 ['Jalan cerita berupa urutan peristiwa dari awal hingga akhir disebut …','alur',['latar','watak'],'<b>Alur</b>.'],
 ['Keterangan tentang suasana, tempat, dan waktu dalam cerita disebut …','latar',['tokoh','amanat'],'<b>Latar</b>: tempat, waktu, suasana.'],
 ['Pesan dalam cerita yang dijelaskan lewat ucapan atau perilaku tokoh disebut …','amanat',['alur','latar'],'<b>Amanat</b>.'],
 ['"Pagi hari" dalam cerita termasuk latar …','waktu',['tempat','suasana'],'Pagi/siang/sore/malam = latar <b>waktu</b>.'],
 ['"Sedih" dan "tegang" dalam cerita termasuk latar …','suasana',['tempat','waktu'],'Perasaan = latar <b>suasana</b>.'],
 ['Saat menceritakan kembali fabel, kita …','cukup menceritakan bagian intinya',['harus menghafal semua kata','menambahkan cerita sesuka hati'],'<b>Tidak perlu menghafal</b>, cukup bagian inti.'],
 ['Rudi bercerita tentang fabel. Ia harus menggunakan bahasa yang …','sopan',['panjang','sesuka hati Rudi'],'Bahasa <b>sopan</b>.'],
 ['Yang BUKAN manfaat menceritakan kembali isi fabel adalah …','memberi petunjuk kepada orang lain',['memudahkan memahami cerita','berbagi cerita kepada orang lain'],'Memberi petunjuk = fungsi teks petunjuk, bukan menceritakan fabel.'],
 ['Rudi tidak paham beberapa kata dalam fabel. Sebaiknya Rudi …','bertanya kepada guru atau mencari di kamus',['diam saja','berhenti membaca'],'<b>Bertanya</b> atau cari di <b>KBBI</b>.'],
 ['Langkah pertama menulis fabel adalah …','memilih tema',['menambahkan pesan baik','mengakhiri cerita'],'1. Pilih <b>tema</b> (untuk tahu arah cerita).'],
 ['Langkah-langkah menulis fabel yang tepat adalah …','(1) pilih tema dan (2) tentukan tempat dan waktu cerita',['(3) hilangkan masalah pada tokoh','(4) tambahkan pesan tidak baik'],'Yang tepat: <b>(1) dan (2)</b>. Masalah harus ada, pesan harus baik.'],
 ['Tema dalam fabel berguna untuk mengetahui …','arah cerita',['nama penulis','jumlah halaman'],'Tema → <b>arah cerita</b>.'],
 ['Pada musim panas, Semut sibuk mengumpulkan …','makanan',['mainan','air'],'Semut mengumpulkan <b>makanan</b>.'],
 ['Pada musim apa Kumbang bingung dan kelaparan?','musim hujan',['musim panas','musim bunga'],'Di <b>musim hujan</b>, karena tidak menyimpan makanan.'],
 ['Kata benda adalah kata yang menunjukkan nama …','benda, orang, hewan, atau tempat',['sifat atau keadaan','perbuatan'],'Kata benda: nama <b>benda, orang, hewan, tempat</b>.'],
 ['Kata sifat dapat diberi kata … di depannya.','sangat',['sedang','akan'],'Ciri kata sifat: bisa diberi kata <b>sangat</b> (sangat besar).'],
 ['"Singa gagah" — kata sifatnya adalah …','gagah',['Singa','tidak ada'],'Singa = benda, <b>gagah</b> = sifat.'],
 ['Manakah yang termasuk kata benda?','peta',['jujur','rajin'],'<b>Peta</b> adalah benda.'],
 ['Manakah yang termasuk kata sifat?','jujur',['sungai','hutan'],'<b>Jujur</b> = sifat.'],
 ['Lawan kata "jujur" adalah …','bohong',['benar','baik'],'Jujur >< <b>bohong</b> (bukan "boong").'],
 ['Lawan kata "lambat" adalah …','cepat',['tepat','pelan'],'Lambat >< <b>cepat</b> (huruf c, bukan "tepat").'],
 ['Lawan kata "tinggi" adalah …','pendek',['panjang','besar'],'Tinggi >< <b>pendek</b> (untuk orang/hewan) atau rendah.'],
 ['Lawan kata "keras" adalah …','lunak',['kuat','kasar'],'Keras >< <b>lunak</b>.'],
 ['Lawan kata "gagah" adalah …','lemah',['kuat','berani'],'Gagah >< <b>lemah</b>.'],
 ['Lawan kata "suka" adalah …','benci',['senang','gembira'],'Suka >< <b>benci</b>.'],
 ['Lawan kata "baru" adalah …','lama',['bagus','muda'],'Baru >< <b>lama</b>.'],
 ['Kata dasar "kehausan" adalah …','haus',['kehaus','hausan'],'ke + <b>haus</b> + an.'],
 ['Kata dasar "menjatuhkannya" adalah …','jatuh',['jatuhkan','menjatuh'],'men + <b>jatuh</b> + kan + nya.'],
 ['Kata dasar "mengarahkan" adalah …','arah',['rah','arahkan'],'meng + <b>arah</b> + kan.'],
 ['Kata dasar "kebetulan" adalah …','betul',['tulan','kebetul'],'ke + <b>betul</b> + an.'],
 ['Kata dasar "menggigit" adalah …','gigit',['gigi','nggigit'],'meng + <b>gigit</b>.'],
 ['Suku kata "kehausan" adalah …','ke-ha-us-an',['ke-haus-an','keh-a-us-an'],'<b>ke-ha-us-an</b>.'],
 ['Suku kata "menjatuhkannya" adalah …','men-ja-tuh-kan-nya',['men-jat-uh-kan-nya','men-jatuh-kan-nya'],'<b>men-ja-tuh-kan-nya</b>.'],
 ['Suku kata "mengarahkan" adalah …','me-nga-rah-kan',['meng-a-rah-kan','me-ngarah-kan'],'<b>me-nga-rah-kan</b>.'],
 ['Suku kata "kesakitan" adalah …','ke-sa-kit-an',['ke-sa-ki-tan','kes-a-kit-an'],'<b>ke-sa-kit-an</b>.'],
 ['Penulisan kalimat yang benar adalah …','Sekolah kami berada di Jalan Raden Rangga Kencana 2A.',['Sekolah kami berada di jalan raden rangga kencana 2A.','sekolah kami berada di Jalan Raden Rangga Kencana 2A'],'Nama jalan ditulis <b>huruf kapital</b> di awal tiap kata; kalimat diakhiri titik.'],
 ['Penulisan kalimat yang benar adalah …','Berapa umur adikmu sekarang?',['berapa umur adikmu sekarang.','Berapa umur adikmu sekarang!'],'Kalimat tanya diakhiri <b>tanda tanya (?)</b>.'],
 ['Penulisan kalimat yang benar adalah …','Permisi, bolehkah saya meminta kertas lagi?',['permisi bolehkah saya meminta kertas lagi','Permisi bolehkah saya meminta kertas lagi.'],'Koma setelah kata ajaib, tanda tanya di akhir.'],
 ['Penulisan kalimat yang benar adalah …','Setiap hari Minggu, Ayah mengajak kami berlibur.',['setiap hari minggu ayah mengajak kami berlibur.','Setiap hari minggu Ayah mengajak kami berlibur'],'Nama hari (<b>Minggu</b>) diawali huruf kapital.']]);
const URT=['Suatu hari, Kelinci menantang Kura-Kura lomba lari.','Kelinci berlari sangat cepat, lalu beristirahat di bawah pohon rindang.','Kura-Kura berjalan perlahan, tetapi tidak berhenti.','Kelinci terbangun dan kaget melihat Kura-Kura sudah di depan.','Kura-Kura akhirnya sampai di garis akhir lebih dulu.'];
IND.push({bab:'b2',build:URT,bid:1,q:'Urutkan cerita acak Kelinci dan Kura-Kura (seperti tes sumatif)',sub:'Ketuk kalimat dari awal sampai akhir.',n:'Urutan nomor di soal sekolah: 4 – 2 – 1 – 5 – 3.'});
IND.push({bab:'b2',build:['Singa tidur di hutan.','Tikus kecil membangunkan Singa.','Singa ingin memakan Tikus, tetapi melepaskannya.','Singa terjerat jaring pemburu.','Tikus menggigit jaring sampai putus.','Singa bebas dan berterima kasih kepada Tikus.'],bid:1,q:'Urutkan cerita Kisah Si Tikus dengan Sang Singa',sub:'Ketuk kalimat dari awal sampai akhir.',n:'Amanat: saling menolong; jangan meremehkan yang kecil.'});
IND.push({bab:'b2',build:['meng','ham','pi','ri'],bid:1,q:'Susun suku kata menjadi "menghampiri"',sub:'Ketuk suku kata sesuai urutan.',n:'meng-ham-pi-ri.'});
IND.push({bab:'b2',build:['me','nga','rah','kan'],bid:1,q:'Susun suku kata menjadi "mengarahkan"',sub:'Ketuk suku kata sesuai urutan.',n:'me-nga-rah-kan.'});
IND.push({bab:'b2',sort:{bins:[['kb','Kata benda','nama benda/hewan/tempat'],['ks','Kata sifat','bisa diberi "sangat"']],items:[['hutan','kb'],['peta','kb'],['sungai','kb'],['jerapah','kb'],['baru','ks'],['jujur','ks'],['rajin','ks'],['lapar','ks']]},q:'Seret kata ke kata benda (B) atau kata sifat (S).',n:'B: hutan, peta, sungai, jerapah. S: baru, jujur, rajin, lapar.'});
IND.push({bab:'b2',sort:{bins:[['tk','Tokoh','pelaku'],['lt','Latar','tempat/waktu/suasana'],['am','Amanat','pesan']]},q:'Seret ke unsur fabel yang tepat (cerita Karo dan Rubi).',n:'Tokoh: Karo, Rubi. Latar: hutan, pagi. Amanat: tolonglah yang kesulitan.'});
IND[IND.length-1].sort.items=[['Karo si kura-kura','tk'],['Rubi si rubah','tk'],['hutan','lt'],['pagi hari','lt'],['tolonglah teman yang kesulitan','am']];
IND.push({bab:'b2',sort:{bins:[['ya','Benar ✓','manfaat menceritakan fabel'],['tdk','Bukan ✗','bukan manfaatnya']],items:[['memudahkan memahami isi cerita','ya'],['bisa berbagi cerita kepada orang lain','ya'],['belajar berbicara dengan percaya diri','ya'],['memberi petunjuk kepada orang lain','tdk']]},q:'Pilihan ganda kompleks: manfaat menceritakan kembali isi fabel.',n:'Memberi petunjuk bukan manfaat menceritakan fabel.'});
for(let i=I0;i<IND.length;i++)IND[i].src=1;}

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

{/* ---------- Pendidikan Pancasila dari buku Erlangga Sprint ---------- */
const K0=PKN.length;
const RN='Menerapkan Pancasila di Rumah<br>Tiap hari, Rani mendapat uang jajan dari ibu. Rani tidak menghabiskan semuanya. Sisa uang jajan Rani selalu ditabung. Rani ingin membeli buku cerita baru. Sepulang sekolah, Rani membantu ibu berkebun. Rani suka merawat bunga bersama ibu. Rani senang melihat tamannya indah. Setiap membantu ibu, Rani selalu berdoa. Rani berharap tanaman mereka tumbuh subur.';
const NN='Aturan di Rumah Nina<br>Keluarga Nina punya aturan. Setiap selesai bermain, mainan harus dirapikan. Suatu hari, Ibu memanggil Nina. Saat itu Nina sedang bermain. Nina berlari ke arah ibu. Nina lupa merapikan mainannya. Ayah menegur Nina karena melihat mainan berantakan. Nina baru ingat dan kembali ke ruang bermain. Kakak melihat Nina. Kakak membantu Nina merapikan mainannya.';
pk('garuda')([
 ['Kata "Pancasila" berasal dari bahasa Sanskerta. "Panca" artinya …','lima',['dasar','satu'],'Panca = <b>lima</b>, sila = dasar.'],
 ['Kata "sila" artinya …','dasar',['lima','lambang'],'Sila = <b>dasar</b>. Pancasila = lima dasar.'],
 ['Lambang negara Indonesia adalah …','Garuda Pancasila',['Sang Dwi Warna','Bhinneka Tunggal Ika'],'Lambang negara = <b>Garuda Pancasila</b>.'],
 ['Pancasila merupakan … negara Indonesia.','dasar',['lagu','bendera'],'Pancasila = <b>dasar negara</b> dan pedoman bersikap.'],
 ['Kepala Garuda Pancasila menengok ke kanan. Maknanya bangsa Indonesia ingin …','terus berada di arah yang baik',['selalu melihat ke belakang','pergi ke tempat jauh'],'Menengok ke kanan = <b>arah yang baik</b>.'],
 ['Lambang Garuda Pancasila di kelas dipasang di antara …','foto presiden dan wakil presiden',['jam dinding dan papan tulis','pintu dan jendela'],'Di antara foto <b>presiden dan wakil presiden</b>.'],
 ['Simbol sila-sila Pancasila terdapat pada … di dada Garuda.','perisai',['pita','sayap'],'Di <b>perisai</b>.'],
 ['Simbol sila pertama adalah bintang bersudut …','lima',['empat','enam'],'Bintang bersudut <b>lima</b>, kuning emas.'],
 ['Latar belakang simbol bintang berwarna …','hitam',['merah','putih'],'Latar <b>hitam</b> = warna alam.'],
 ['Bintang menggambarkan …','cahaya dari Tuhan',['kemakmuran','tenaga rakyat'],'Bintang = <b>cahaya dari Tuhan</b>.'],
 ['Bunyi sila Pancasila sesuai simbol bintang adalah …','Ketuhanan Yang Maha Esa',['Kemanusiaan yang adil dan beradab','Persatuan Indonesia'],'Bintang = sila 1 <b>Ketuhanan Yang Maha Esa</b>.'],
 ['Simbol sila kedua berwarna …','kuning emas',['hijau','hitam dan putih'],'Rantai berwarna <b>kuning emas</b>.'],
 ['Latar simbol rantai berwarna merah. Warna merah melambangkan …','keberanian',['kesucian','kesuburan'],'Merah = <b>keberanian</b>.'],
 ['Jumlah seluruh mata rantai pada simbol sila kedua adalah …','17',['16','18'],'<b>17</b>: 9 bulat dan 8 persegi.'],
 ['Rantai pada simbol sila kedua terdiri atas … mata rantai bulat dan 8 persegi.','9',['8','10'],'<b>9 bulat</b>, 8 persegi.'],
 ['Tali rantai yang tidak terputus bermakna …','generasi penerus yang turun-temurun',['kemakmuran rakyat','tempat berteduh'],'Rantai menyambung = <b>generasi penerus turun-temurun</b>.'],
 ['Simbol sila ketiga Pancasila adalah …','pohon beringin',['kepala banteng','kapas dan padi'],'Sila 3 = <b>pohon beringin</b>.'],
 ['Sila Pancasila dengan simbol pohon beringin memiliki nilai …','persatuan',['keadilan','kemanusiaan'],'Beringin = <b>persatuan</b>.'],
 ['Pohon beringin berwarna hijau. Warna hijau menunjukkan …','kesuburan',['keberanian','kesucian'],'Hijau = <b>kesuburan</b>.'],
 ['Latar pohon beringin berwarna putih. Warna putih menunjukkan …','kesucian',['keberanian','alam'],'Putih = <b>kesucian</b>.'],
 ['Simbol yang menggambarkan Indonesia sebagai tempat berteduh bagi rakyatnya adalah …','pohon beringin',['bintang','rantai'],'Beringin besar = <b>tempat berteduh</b>.'],
 ['Sulur dan akar beringin menjalar ke segala arah. Ini sesuai dengan Indonesia yang …','beragam',['kecil','sepi'],'Keragaman yang <b>menyatu</b>.'],
 ['Sulur adalah …','batang tipis yang merambat pada tumbuhan',['akar yang besar','daun yang lebar'],'Sulur = <b>batang tipis yang merambat</b>.'],
 ['Simbol sila keempat adalah …','kepala banteng',['pohon beringin','rantai'],'Sila 4 = <b>kepala banteng</b>.'],
 ['Kepala banteng berwarna …','hitam dan putih',['kuning emas','hijau'],'<b>Hitam dan putih</b>, latar merah.'],
 ['Kepala banteng dianggap sebagai …','tenaga rakyat',['cahaya Tuhan','kemakmuran'],'Banteng = <b>tenaga rakyat</b>.'],
 ['Banteng adalah hewan sosial yang senang …','berkumpul',['menyendiri','tidur'],'Banteng senang <b>berkumpul</b>, seperti rakyat yang bermusyawarah.'],
 ['Simbol kepala banteng menunjukkan pentingnya …','pendapat rakyat',['makanan rakyat','pakaian rakyat'],'Pentingnya <b>pendapat rakyat</b>.'],
 ['Simbol sila kelima adalah …','kapas dan padi',['bintang','pohon beringin'],'Sila 5 = <b>kapas dan padi</b>.'],
 ['Gambar kapas pada simbol sila kelima menggambarkan kebutuhan …','sandang (pakaian)',['pangan (makanan)','agama'],'Kapas = <b>sandang</b>.'],
 ['Kebutuhan pangan pada simbol sila kelima digambarkan dengan …','padi',['kapas','bintang'],'Padi = <b>pangan</b>.'],
 ['Kapas dan padi adalah simbol …','kemakmuran',['keberanian','persatuan'],'Kapas dan padi = <b>kemakmuran</b>.'],
 ['Kemakmuran adalah syarat untuk menjadi negara yang …','adil',['kecil','sepi'],'Kemakmuran syarat negara yang <b>adil</b>.'],
 ['Benda yang ada di simbol sila kelima Pancasila adalah …','(1) padi dan (2) kapas',['(1) padi dan (3) bintang','(2) kapas dan (3) bintang'],'Sila 5 = <b>padi dan kapas</b>.'],
 ['Bunyi sila kedua Pancasila adalah …','Kemanusiaan yang adil dan beradab',['Persatuan Indonesia','Ketuhanan Yang Maha Esa'],'Sila 2.'],
 ['Bunyi sila keempat Pancasila adalah …','Kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan/perwakilan',['Keadilan sosial bagi seluruh rakyat Indonesia','Persatuan Indonesia'],'Sila 4.'],
 ['Bunyi sila kelima Pancasila adalah …','Keadilan sosial bagi seluruh rakyat Indonesia',['Kemanusiaan yang adil dan beradab','Persatuan Indonesia'],'Sila 5.'],
 ['Semboyan pada pita yang dicengkeram Garuda adalah …','Bhinneka Tunggal Ika',['Merdeka','Tut Wuri Handayani'],'<b>Bhinneka Tunggal Ika</b>.'],
 ['Bhinneka Tunggal Ika bermakna …','di antara keragaman, bangsa Indonesia adalah satu kesatuan',['bersatu kita teguh','merdeka atau mati'],'Berbeda-beda tetapi tetap <b>satu</b>.'],
 ['Kata Bhinneka Tunggal Ika diambil dari kitab …','Sutasoma',['Negarakertagama','Alkitab'],'Kitab <b>Sutasoma</b>.'],
 ['Kitab Sutasoma adalah karangan …','Mpu Tantular',['Mpu Prapanca','Ki Hajar Dewantara'],'<b>Mpu Tantular</b>.'],
 ['Manakah yang BUKAN keragaman Indonesia?','keragaman jenis rumah sakit',['keragaman agama','keragaman suku bangsa'],'Keragaman Indonesia: agama, suku bangsa, bahasa, budaya.'],
 ['Tempat ibadah umat Buddha adalah …','wihara',['pura','kelenteng'],'Buddha = <b>wihara</b>. Pura = Hindu, kelenteng = Konghucu.'],
 ['Tempat ibadah umat Hindu adalah …','pura',['wihara','masjid'],'Hindu = <b>pura</b>.'],
 ['Sila pertama mengandung nilai …','Ketuhanan',['kerakyatan','keadilan'],'Sila 1 = nilai <b>Ketuhanan</b>.'],
 ['Sila keempat mengandung nilai …','kerakyatan',['persatuan','Ketuhanan'],'Sila 4 = nilai <b>kerakyatan</b>.'],
 ['Sila kelima mengandung nilai …','keadilan',['persatuan','kemanusiaan'],'Sila 5 = nilai <b>keadilan</b>.'],
 ['Tenggang rasa berarti …','menghargai perasaan orang lain',['mementingkan diri sendiri','memaksakan pendapat'],'Tenggang rasa = <b>menghargai perasaan orang lain</b> (sila 2).'],
 ['Musyawarah adalah …','berbicara bersama untuk mencapai kesepakatan',['bertengkar mencari pemenang','keputusan satu orang saja'],'Musyawarah = <b>berbicara bersama</b> untuk kesepakatan.'],
 ['Keputusan musyawarah harus diterima dengan …','ikhlas',['marah','terpaksa'],'Terima hasil musyawarah dengan <b>ikhlas</b>, walau tidak sesuai pendapat kita.'],
 ['Saat musyawarah, sebelum berpendapat kita sebaiknya …','mengangkat tangan',['langsung berteriak','memotong pembicaraan teman'],'<b>Angkat tangan</b>, pakai bahasa sopan, jangan memotong.'],
 ['Kamu dan adikmu memiliki hobi berbeda. Agar dapat melakukan kegiatan bersama, sebaiknya …','melakukan hobi bersama secara bergantian',['saling merendahkan hobi','meminta adik selalu ikut hobimu'],'<b>Bergantian</b>.'],
 ['Penerapan sila kedua Pancasila ditunjukkan pada tindakan …','menyayangi anggota keluarga',['mengambil mainan adik','rajin belajar agar meraih prestasi'],'Menghormati dan menyayangi keluarga = sila 2.'],
 ['Anak rajin belajar di meja belajarnya. Tindakan ini penerapan sila ke- …','5',['1','3'],'Rajin belajar agar berprestasi = sila <b>5</b>.'],
 ['Ina melihat Indri membawa banyak buku dan kesulitan. Ina sebaiknya …','menawarkan bantuan',['pura-pura tidak melihat','menunggu teman lain membantu'],'<b>Menawarkan bantuan</b> (sila 2).'],
 ['Dani membeli tas dari daerah saat berlibur dan bangga memakai tas buatan dalam negeri. Ini penerapan sila ke- …','3',['1','2'],'Bangga produk dalam negeri = <b>persatuan</b>, sila 3.'],
 ['Menyukai makanan tradisional Indonesia merupakan sikap …','cinta tanah air',['suka bekerja keras','saling menghormati'],'Makanan tradisional = <b>cinta tanah air</b> (sila 3).'],
 ['Tika menolong ibu mencuci buah. Tindakan Tika penerapan sila ke- …','2',['1','4'],'Membantu anggota keluarga = sila <b>2</b>.'],
 ['Menabung uang jajan dan berhemat adalah penerapan sila ke- …','5',['4','3'],'Berhemat dan menabung = sila <b>5</b>. (Di buku Hector menulis 4.)'],
 ['Bermain sesuai saran Nisa setelah berdiskusi adalah penerapan sila ke- …','4',['1','2'],'Menerima hasil musyawarah = sila <b>4</b>.'],
 ['Berdoa sebelum melakukan kegiatan di rumah adalah penerapan sila ke- …','1',['3','5'],'Sila <b>1</b>.'],
 ['Ikut serta saat keluarga bekerja bersama (gotong royong) adalah penerapan sila ke- …','3',['1','4'],'Gotong royong = <b>persatuan</b>, sila 3.'],
 ['Memilih ketua kelas dapat dilakukan dengan cara …','musyawarah atau voting',['berkelahi','undian tanpa setuju'],'<b>Musyawarah</b> atau voting (suara terbanyak).'],
 ['Murid kelas 2A memilih ketua kelas. Dimas menerima keputusan dengan ikhlas. Dimas menerapkan sila …','keempat',['kedua','ketiga'],'Sila <b>keempat</b>.'],
 ['Randi mengantre dengan tertib saat jajan di kantin. Sikap Randi menunjukkan nilai …','keadilan',['persatuan','Ketuhanan'],'Antre = adil, menghargai hak teman.'],
 ['"Aku makan di luar, ya." Teman sedang berpuasa. Ini contoh sila ke- …','1',['4','5'],'Tidak mengganggu teman beribadah = sila <b>1</b>.'],
 ['"Selamat pagi, Pak." Menyapa penjaga sekolah adalah penerapan sila ke- …','2',['1','4'],'Menghargai semua warga sekolah = sila <b>2</b>.'],
 ['Membawa bekal makanan tradisional ke sekolah adalah penerapan sila ke- …','3',['2','4'],'Sila <b>3</b>.'],
 ['"Bagus sekali puisimu, Lusi." Memuji hasil karya teman adalah penerapan sila ke- …','5',['1','4'],'Sila <b>5</b>.'],
 ['Budaya adalah …','cara hidup kelompok orang tertentu',['nama sebuah kota','jenis makanan saja'],'Budaya: cara berbicara, berpakaian, makanan.'],
 ['Hak adalah …','sesuatu yang menjadi milik seseorang',['sesuatu yang harus dilaksanakan','hukuman'],'Hak, misalnya rasa nyaman dan pendidikan.'],
 ['Kewajiban adalah …','sesuatu yang harus dilaksanakan',['milik seseorang','hadiah'],'Kewajiban, misalnya menjaga kebersihan dan menghormati orang tua.'],
 ['Pedoman artinya …','petunjuk arah',['hukuman','hadiah'],'Pedoman = <b>petunjuk arah</b>.'],
 ['Dina sakit. Kalian berdoa agar Dina cepat sembuh. Sila yang diterapkan adalah sila ke- …','1',['3','4'],'Berdoa = sila <b>1</b>.'],
 ['Ayah, ibu, Rudi, dan adik bermusyawarah tentang tujuan liburan. Rudi akhirnya setuju. Manfaat sikap Rudi adalah …','keluarga menjadi rukun',['Rudi selalu menang','adik menjadi sedih'],'Menerima hasil musyawarah → keluarga <b>rukun</b>.'],
 ['Rani berdoa agar tanamannya tumbuh subur. Sikap Rani sesuai sila ke- …','1',['2','3'],'Berdoa = sila <b>1</b>.',RN],
 ['Mengapa Rani senang membantu ibu?','Rani senang tamannya indah dan tanamannya tumbuh subur',['Rani ingin membeli buku cerita','Rani ingin uang jajan'],'Taman indah dan tanaman subur.',RN],
 ['Apa yang Rani lakukan terhadap uang jajannya?','tidak menghabiskan dan menabung sisanya',['menghabiskan semuanya','memberikan ke teman'],'Sisa uang jajan <b>ditabung</b> (sila 5).',RN]]);
PKN.push({bab:'garuda',sort:{bins:[['b','Benar ✓',''],['s','Salah ✗','']],items:[['Uang jajan Rani ditabung: sesuai sila ketiga','s'],['Rani membantu ibu berkebun: sesuai sila kedua','b'],['Rani berdoa agar tanaman subur: sesuai sila pertama','b']]},q:'AKM: Benar atau Salah (teks Rani).',read:RN,n:'Menabung = sila 5, bukan sila 3.'});
PKN.push({bab:'garuda',sort:{bins:[['b','Benar ✓',''],['s','Salah ✗','']],items:[['Umat beragama harus hidup berdampingan','b'],['Sesama manusia harus saling menolong','b'],['Kita perlu membeda-bedakan teman','s'],['Keputusan musyawarah tergantung ketua kelompok','s'],['Sikap adil membuat teman senang bermain bersama','b'],['Persatuan sulit dijaga karena banyak keragaman','s']]},q:'Seret ke Benar atau Salah.',n:'Kita tidak membeda-bedakan teman; musyawarah keputusan bersama.'});
PKN.push({bab:'garuda',sort:{bins:[['1','Sila 1','bintang'],['2','Sila 2','rantai'],['3','Sila 3','beringin'],['4','Sila 4','banteng'],['5','Sila 5','padi kapas']],items:[['beribadah sesuai ajaran agama','1'],['membantu teman yang kesulitan','2'],['bermain tanpa membedakan budaya','3'],['menyampaikan pendapat dengan santun','4'],['memuji hasil karya teman','5'],['jajan secukupnya','5']]},q:'Hubungkan penerapan dengan silanya.',n:'Lihat contoh penerapan di sekolah, buku hal. 32–36.'});
PKN.push({bab:'garuda',sort:{bins:[['hi','Hitam','alam'],['me','Merah','keberanian'],['pu','Putih','kesucian'],['hj','Hijau','kesuburan']]},q:'Seret warna ke maknanya.',n:'Hitam alam, merah keberanian, putih kesucian, hijau kesuburan.'});
PKN[PKN.length-1].sort.items=[['latar bintang','hi'],['latar rantai','me'],['latar banteng','me'],['latar beringin','pu'],['pohon beringin','hj']];
PKN.push({bab:'garuda',sort:{bins:[['ya','Menghargai keragaman',''],['tdk','Tidak','']],items:[['tidak menjauhi teman berbeda suku','ya'],['memuji pakaian tradisional teman','ya'],['hanya berteman dengan suku yang sama','tdk'],['merasa diri kita yang terbaik','tdk'],['mendahulukan kepentingan bersama','ya']]},q:'Pilihan ganda kompleks: sikap menghargai keragaman.',n:'Tidak membeda-bedakan, mendahulukan kepentingan bersama.'});
pk('aturan')([
 ['Aturan merupakan …','ketentuan',['hukuman','hadiah'],'Aturan = <b>ketentuan</b> yang mengatur perilaku.'],
 ['Aturan dibuat untuk mengatur … seseorang.','perilaku',['pakaian','makanan'],'Mengatur <b>perilaku</b>.'],
 ['Aturan di rumah dibuat oleh …','ayah dan ibu',['guru','tetangga'],'Dibuat <b>ayah dan ibu</b>.'],
 ['Berikut yang TIDAK membuat aturan di rumah adalah …','guru',['ibu','ayah'],'<b>Guru</b> membuat aturan di sekolah.'],
 ['Aturan yang dibuat ayah dan ibu disepakati oleh seluruh …','anggota keluarga',['teman sekolah','tetangga'],'Seluruh <b>anggota keluarga</b>.'],
 ['Aturan di rumah harus dipatuhi oleh …','anggota keluarga',['tetangga','teman sekolah'],'Semua <b>anggota keluarga</b>.'],
 ['Aturan di rumah biasanya …','tidak tertulis',['ditulis di koran','dipasang di jalan'],'Biasanya <b>tidak tertulis</b>, tetapi semua harus patuh.'],
 ['Aturan setiap keluarga …','berbeda-beda',['selalu sama','tidak ada'],'Aturan setiap keluarga <b>berbeda-beda</b>.'],
 ['Kita harus mematuhi aturan di rumah agar …','hidup teratur',['orang tua merasa sedih','punya banyak teman di sekolah'],'Agar hidup <b>teratur</b>.'],
 ['Akibat tidak ada aturan di rumah adalah …','anggota keluarga tidak saling menghargai',['rumah menjadi bersih','keluarga makin rukun'],'Tanpa aturan: sesuka hati, rumah kotor, tidak saling menghargai.'],
 ['Aturan dalam menjaga kebersihan rumah adalah …','merapikan mainan',['tidur tepat waktu','pamit sebelum bermain'],'Kebersihan = <b>merapikan mainan</b>.'],
 ['Agar dapat bangun tepat waktu, kita harus …','tidur sebelum larut malam',['membersihkan kamar','berdoa sebelum tidur'],'<b>Tidur sebelum larut malam</b>.'],
 ['Hari sudah siang. Nisa mematikan lampu kamar. Manfaatnya adalah …','hemat listrik',['barang tertata rapi','rumah menjadi bersih'],'<b>Hemat listrik</b>.'],
 ['Kita boleh bermain di luar rumah. Aturan yang harus dipatuhi sebelum bermain adalah …','meminta izin',['mencuci piring','meminta uang jajan'],'<b>Meminta izin</b> (pamit).'],
 ['Arya selalu mengulang pelajaran di malam hari. Manfaat yang ia dapat adalah …','berprestasi di sekolah',['jauh dari penyakit','badan menjadi sehat'],'<b>Berprestasi</b>.'],
 ['Dani menonton televisi hingga larut malam dan sering terlambat. Dani sebaiknya …','tidur lebih cepat',['mengurangi istirahat','terus menonton televisi'],'<b>Tidur lebih cepat</b>.'],
 ['Rina merapikan tempat tidurnya. Manfaatnya kamar menjadi …','rapi dan nyaman',['kotor','berantakan'],'<b>Rapi dan nyaman</b>.'],
 ['Sebelum berangkat ke sekolah, kamu harus … kepada orang tua.','pamit',['marah','berbohong'],'<b>Pamit</b>.'],
 ['Jika melanggar aturan di rumah, kita akan mendapat … dari orang tua.','teguran',['hadiah','pujian'],'<b>Teguran</b>.'],
 ['Rumah akan tertib jika anggota keluarga … aturan.','mematuhi',['melanggar','melupakan'],'<b>Mematuhi</b> aturan.'],
 ['Manfaat mematuhi aturan di rumah adalah …','rumah bersih dan nyaman',['rumah kotor dan berdebu','keluarga bertengkar'],'Manfaat: bersih nyaman, disiplin, orang tua tenang, rukun.'],
 ['Biasa patuh pada aturan membuat kita menjadi anak yang …','mandiri',['manja','malas'],'Patuh → <b>mandiri</b>, tugas orang tua lebih ringan.'],
 ['Mengapa kita harus meminta izin sebelum bermain?','agar orang tua tenang dan tahu keberadaan kita',['agar mendapat uang jajan','supaya bisa pulang malam'],'Orang tua <b>tenang</b> dan tidak bingung mencari.'],
 ['Rudi meletakkan sepatu di rak sepatu. Manfaatnya …','rumah rapi dan barang mudah ditemukan',['sepatu cepat rusak','rumah kotor'],'<b>Rapi, mudah ditemukan</b>.'],
 ['Membuang sampah pada tempatnya membuat kita …','jauh dari kuman',['mudah sakit','dimarahi'],'<b>Jauh dari kuman</b>, kesehatan terjaga.'],
 ['Bergotong royong membuat pekerjaan rumah …','terasa ringan dan cepat selesai',['makin berat','tidak selesai'],'<b>Ringan</b> dan cepat.'],
 ['Keluarga Rudi bergotong royong menjaga kebersihan rumah. Pekerjaan menjadi …','ringan',['berat','lama'],'<b>Ringan</b>.'],
 ['Saat bersantai bersama keluarga, sebaiknya kita …','tidak bermain gawai',['bermain gawai sendiri','pergi ke kamar'],'<b>Tidak bermain gawai</b>.'],
 ['Adik ingin meminjam mainan kakak. Adik sebaiknya …','meminta izin dulu',['langsung mengambil','menyembunyikannya'],'<b>Minta izin</b>; pemilik merasa dihargai.'],
 ['Rudi tidak merapikan kamar dan langsung tertidur kelelahan. Akibatnya …','Rudi tidak bisa tidur dengan nyaman',['kamar Rudi bersih','Rudi bangun segar'],'Tidak patuh aturan kebersihan → <b>tidak nyaman</b>.'],
 ['Lusi meninggalkan piring kotor di meja makan. Akibatnya …','semut datang dan rumah berbau',['meja jadi bersih','rumah wangi'],'Sisa makanan mengundang <b>semut dan kuman</b>.'],
 ['Gambar: anak meninggalkan piring kotor di meja. Agar tidak terjadi, kita harus …','membereskan piring kotor setelah makan',['membiarkan piring','menambah makanan'],'<b>Bereskan piring</b> setelah makan.'],
 ['Evan lupa pamit kepada ibu sebelum bermain bola. Akibatnya …','orang tua Evan khawatir',['orang tua senang','Evan dapat hadiah'],'Orang tua <b>khawatir</b>.'],
 ['Arya tidur terlalu malam dan belum menyiapkan seragam. Akibatnya …','Arya terlambat ke sekolah',['Arya bangun pagi','Arya sempat sarapan'],'Terlambat, lemas, sulit memahami pelajaran.'],
 ['Di malam hari, kita harus menyiapkan …','buku dan seragam untuk besok',['mainan baru','makanan ringan'],'Siapkan <b>keperluan sekolah</b>.'],
 ['Nisa sering tidak menggosok gigi sebelum tidur. Akibatnya …','gigi Nisa bolong dan sakit',['gigi Nisa makin kuat','Nisa tidur nyenyak'],'Gigi <b>bolong</b>.'],
 ['Tidak mendengar nasihat orang tua membuat kita …','tidak disiplin',['makin mandiri','makin pintar'],'<b>Tidak disiplin</b>, orang tua sedih.'],
 ['Tidak mematuhi aturan bermain dengan kakak atau adik akan menimbulkan …','pertengkaran',['kerukunan','sukacita'],'<b>Pertengkaran</b>.'],
 ['Akibat tidak mematuhi aturan di rumah adalah …','rumah kotor dan tidak nyaman',['rumah bersih','keluarga rukun'],'Rumah kotor, tidak rukun, mudah sakit.'],
 ['Anak yang bermain terus dan berkata "Aku mau tidur saja" tanpa merapikan mainan sedang …','tidak mematuhi aturan',['mematuhi aturan','membantu ibu'],'Mainan harus dirapikan setelah bermain.'],
 ['Keluarga Bagus mematikan lampu sebelum tidur. Akibat jika tidak dipatuhi adalah …','boros listrik dan tidur kurang nyenyak',['hemat listrik','tidur nyenyak'],'<b>Boros listrik</b>.'],
 ['Rina bangun pagi, merapikan kasur, dan seragam sudah disiapkan sejak malam. Rina adalah anak yang …','disiplin',['malas','pelupa'],'Rina <b>disiplin</b>; manfaatnya tidak terlambat ke sekolah.'],
 ['Nina merapikan mainan dibantu oleh …','Kakak',['Ibu','Ayah'],'Dibantu <b>Kakak</b>.',NN],
 ['Siapa yang menegur Nina karena mainan berantakan?','Ayah',['Ibu','Kakak'],'<b>Ayah</b>.',NN],
 ['Apa aturan di rumah Nina?','setiap selesai bermain, mainan harus dirapikan',['tidak boleh bermain','mainan disimpan kakak'],'Mainan <b>dirapikan</b> setelah bermain.',NN],
 ['Evan menyimpan mainan di bawah tempat tidur. Akibatnya kamar Evan …','berantakan',['rapi','wangi'],'Kamar <b>berantakan</b>.'],
 ['Budi tidak merapikan tempat tidur dan barang berjatuhan. Budi sebaiknya …','merapikan tempat tidur dan mengembalikan barang ke tempatnya',['membiarkannya','tidur di tempat lain'],'<b>Rapikan</b> dan kembalikan barang.']]);
PKN.push({bab:'aturan',sort:{bins:[['b','Benar ✓',''],['s','Salah ✗','']],items:[['Mematuhi aturan membuat rumah terasa nyaman','b'],['Aturan dibuat oleh orang tua','b'],['Aturan semua keluarga pasti sama','s'],['Rumah bersih dan nyaman (manfaat patuh)','b'],['Mudah terkena penyakit (manfaat patuh)','s']]},q:'Seret ke Benar atau Salah.',n:'Aturan tiap keluarga berbeda-beda.'});
PKN.push({bab:'aturan',sort:{bins:[['b','Benar ✓',''],['s','Salah ✗','']],items:[['Mengucapkan salam saat bertemu guru (penerapan Pancasila di sekolah)','b'],['Membantu ibu merapikan ruang tamu (penerapan di sekolah)','s'],['Rani dan Kakak hidup rukun (teks Nina)','s'],['Keluarga Nina menerapkan aturan dengan disiplin','b']]},q:'Seret ke Benar atau Salah.',n:'Merapikan ruang tamu di rumah, bukan di sekolah. Teks Nina tidak menyebut Rani.'});
PKN.push({bab:'aturan',sort:{bins:[['ya','Aturan kebersihan ✓',''],['tdk','Bukan ✗','']],items:[['membersihkan debu dengan kemoceng','ya'],['membuang sampah di tempat sampah','ya'],['menyimpan barang di sembarang tempat','tdk']]},q:'Pilihan ganda kompleks: aturan menjaga kebersihan di rumah.',n:'Bersihkan debu, buang sampah di tempatnya.'});
PKN.push({bab:'aturan',sort:{bins:[['k','Kamar berantakan','merapikan kamar'],['s','Sepatu kotor','sepatu bersih'],['g','Makan sambil main HP','makan tanpa gawai']],items:[['merapikan kamar tidur','k'],['memastikan sepatu bersih saat masuk rumah','s'],['makan tanpa melihat gawai','g']]},q:'Hubungkan gambar dengan aturan yang harus dilaksanakan.',n:'Buku hal. 65.'});
const RS='Hari sudah mulai malam. Rani segera mematikan televisi. Rani mengerjakan tugas sekolah. Semua alat tulis disimpan ke tempatnya. Rani tidak tidur larut malam. Rani bangun pagi dalam keadaan segar.';
pk('aturan')([
 ['Apakah Rani patuh pada aturan?','Ya, Rani patuh pada aturan',['Tidak, Rani melanggar aturan','Rani tidak punya aturan'],'<b>Ya</b>, Rani patuh.',RS],
 ['Apa manfaat yang Rani rasakan?','Rani bangun pagi dalam keadaan segar',['Rani terlambat ke sekolah','Rani mengantuk di kelas'],'Bangun pagi <b>dalam keadaan segar</b>.',RS],
 ['Tiga manfaat patuh pada aturan rumah adalah …','rumah bersih dan nyaman, disiplin, keluarga rukun',['rumah kotor, sakit, bertengkar','boros, malas, terlambat'],'Bersih nyaman, disiplin, orang tua tenang, rukun.'],
 ['Mengapa kita harus membersihkan piring bekas makan?','agar tidak mengundang semut dan kuman penyebab penyakit',['agar piring cepat rusak','supaya ibu marah'],'Sisa makanan mengundang <b>hewan pembawa kuman</b> dan berbau.'],
 ['Tiga akibat tidak patuh pada aturan kebersihan rumah adalah …','rumah kotor, berbau, dan mudah sakit',['rumah bersih, wangi, sehat','rumah rapi dan nyaman'],'<b>Kotor, bau, mudah sakit</b>.'],
 ['Mengapa aturan di rumah harus dipatuhi semua anggota keluarga?','agar hidup teratur, nyaman, dan keluarga rukun',['agar rumah menjadi kotor','supaya ayah dan ibu sedih'],'Jawab dengan <b>alasan/manfaat</b> ("agar …"), bukan akibat.']]);
for(let i=K0;i<PKN.length;i++)PKN[i].src=1;}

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
/* ---------- Agama Kristen dari lembar latihan & tes sumatif sekolah ---------- */
const P0=PAK.length;
const MM='Lukas 10:38-42 — Tuhan Yesus berkunjung ke rumah Maria dan Marta. Marta sangat sibuk menyiapkan makanan hingga melayani dengan bersungut-sungut. Sedangkan Maria duduk di dekat kaki Yesus untuk mendengarkan firman-Nya dengan bersikap sopan dan tenang.';
const EF='Efesus 4:32 berkata: "Tetapi hendaklah kamu ramah seorang terhadap yang lain, penuh kasih mesra dan saling mengampuni." Galatia 6:9 juga mengingatkan agar kita tidak jemu-jemu berbuat baik.';
const DY='Daud adalah anak bungsu dari Isai. Daud memiliki seorang sahabat sejati bernama Yonatan, yang merupakan putra dari Raja Saul. Yonatan sangat menyayangi Daud dan selalu bersikap ramah serta menolongnya ketika Raja Saul merasa iri hati kepada Daud.';
const DD='Daniel tidak sengaja menyenggol David hingga terjatuh. David kesal, marah, dan mendorong Daniel. Pak Guru datang mendamaikan dan mengingatkan bahwa Tuhan Yesus mengajar kita saling mengasihi dan mengampuni. Daniel meminta maaf, David juga meminta maaf. Mereka bermaaf-maafan dan bermain bersama lagi dengan sukacita.';
pa('b3')([
 ['Siapa yang dikunjungi Tuhan Yesus dalam Lukas 10:38-42?','Maria dan Marta',['Daud dan Yonatan','Zakharia dan Elisabet'],'Yesus berkunjung ke rumah <b>Maria dan Marta</b>.',MM],
 ['Ketika Yesus tiba, Maria menunjukkan sikap sopan dengan cara …','duduk dekat kaki Yesus dan mendengarkan perkataan-Nya',['sibuk memasak sendiri tanpa menyapa','pergi meninggalkan rumah'],'Maria <b>duduk dekat kaki Yesus</b> mendengarkan firman.',MM],
 ['Siapa yang sibuk dan bersungut-sungut melayani di dapur?','Marta',['Maria','Ester'],'<b>Marta</b> sibuk dan bersungut-sungut.',MM],
 ['Siapa yang menegur Marta ketika ia memasak dengan bersungut-sungut?','Tuhan Yesus',['Petrus','Paulus'],'<b>Tuhan Yesus</b> menegur Marta dengan lembut.',MM],
 ['Pesan utama cerita Maria dan Marta adalah …','kita harus mengutamakan mendengarkan firman Tuhan dengan hati yang tenang',['kita harus marah saat membantu di dapur','kita tidak perlu menyambut tamu'],'Utamakan <b>mendengarkan firman Tuhan</b>.',MM],
 ['Tokoh yang menegur Marta karena melayani dengan bersungut-sungut adalah …','Tuhan Yesus',['Maria','Daud'],'Jawaban isian: <b>Tuhan Yesus</b>.'],
 ['Saat mendengarkan firman Tuhan di gereja atau Sekolah Minggu, kita sebaiknya …','duduk tenang dan mendengarkan dengan sungguh-sungguh',['bermain HP','mengobrol dengan teman'],'Seperti Maria: <b>tenang dan mendengarkan</b>.'],
 ['Menurut Efesus 4:23, kita harus senantiasa diperbaharui di dalam …','roh dan pikiran kita',['pakaian dan rumah kita','harta dan kekayaan kita'],'Efesus 4:23: <b>roh dan pikiran</b> kita diperbaharui.'],
 ['"Kita harus memperbaharui hidup kita" adalah isi dari ayat …','Efesus 4:23',['Galatia 6:9','Efesus 4:32'],'<b>Efesus 4:23</b>.'],
 ['Dua pesan cerita Maria dan Marta bagi kamu adalah …','jangan bersungut-sungut dan utamakan mendengarkan firman Tuhan',['boleh bersungut-sungut dan tidak usah ke gereja','sibuk bermain dan lupa berdoa'],'Jawaban esai: <b>jangan bersungut-sungut, utamakan mendengar firman Tuhan</b>.'],
 ['Ibu memintamu membantu menyapu, tetapi kamu ingin bermain. Sikap yang benar adalah …','membantu dengan senang hati tanpa bersungut-sungut',['membantu sambil menggerutu','pura-pura tidak mendengar'],'Jangan seperti Marta yang <b>bersungut-sungut</b>.']]);
PAK.push({bab:'b3',sort:{bins:[['ya','Benar ✓','pernyataan benar'],['tdk','Salah ✗','pernyataan salah']],items:[['Duduk manis dekat kaki Tuhan Yesus','ya'],['Mendengarkan ajaran dan firman Tuhan dengan penuh hormat','ya'],['Memarahi Marta yang sibuk di dapur','tdk'],['Pergi meninggalkan rumah','tdk']]},q:'Pilihan ganda kompleks: Apa yang dilakukan Maria ketika Tuhan Yesus berkunjung? Seret ke Benar atau Salah.',n:'Maria duduk dekat kaki Yesus dan mendengarkan firman-Nya dengan hormat.'});
pa('b4')([
 ['Siapakah nama ayah dari Yonatan?','Saul',['Isai','Daud'],'Yonatan adalah putra Raja <b>Saul</b>.',DY],
 ['Siapakah nama ayah dari Daud?','Isai',['Saul','Yonatan'],'Daud anak bungsu <b>Isai</b>.',DY],
 ['Siapakah sahabat sejati Daud yang selalu menolongnya?','Yonatan',['Saul','Goliat'],'<b>Yonatan</b>.',DY],
 ['Raja Saul tidak menyukai Daud karena Raja Saul merasa …','iri hati atas keberhasilan Daud',['marah karena Daud tidak mau bekerja','sedih melihat Daud menangis'],'Saul <b>iri hati</b> kepada Daud.',DY],
 ['Salah satu perbuatan baik Yonatan kepada Daud adalah …','melindungi dan membela Daud dari bahaya',['membiarkan Daud dalam bahaya','menyuruh Daud pergi sendirian'],'Yonatan <b>melindungi dan membela</b> Daud.'],
 ['Yonatan memberikan kepada Daud …','jubah dan perlengkapan perangnya',['emas dan perak','kuda dan kereta'],'Yonatan memberikan <b>jubah, pedang, panah, dan ikat pinggangnya</b>, tanda persahabatan.'],
 ['Siapa sahabat Daud yang selalu melindunginya dari ancaman Saul?','Yonatan',['Goliat','Eliab'],'<b>Yonatan</b>.'],
 ['Sikap suka tersenyum, menyapa dengan manis, dan terbuka kepada orang lain disebut …','ramah',['sombong','pemarah'],'Itu sikap <b>ramah</b>.'],
 ['Sikap menghormati orang lain melalui tutur kata yang baik dan santun disebut sikap …','sopan',['sombong','acuh'],'<b>Sopan</b>.'],
 ['Arti dari sikap sopan adalah …','menghormati orang lain dengan tutur kata dan perbuatan yang baik',['berkata kasar dan keras','acuh tak acuh kepada teman'],'Sopan = <b>menghormati dengan kata dan perbuatan baik</b>.'],
 ['Pesan firman Tuhan dalam Efesus 4:32 mengajak kita untuk bersikap …','ramah, penuh kasih mesra, dan saling memaafkan',['pemarah dan pendendam','sombong dan acuh'],'Efesus 4:32: <b>ramah, penuh kasih mesra, saling mengampuni</b>.',EF],
 ['Berdasarkan Galatia 6:9-10a, pesan Tuhan bagi kita dalam berbuat baik adalah …','jangan jemu-jemu (lelah) berbuat baik kepada semua orang',['berbuat baik hanya jika diberi upah','berbuat baik hanya kepada teman yang disukai'],'Galatia 6:9-10a: <b>jangan jemu-jemu berbuat baik</b>.',EF],
 ['Kita diajarkan untuk tidak jemu-jemu (lelah) dalam melakukan hal yang …','baik',['jahat','malas'],'Jawaban isian: <b>baik</b>.'],
 ['"Janganlah kita jemu-jemu berbuat baik, karena apabila sudah datang waktunya, kita akan …"','menuai',['menangis','tidur'],'Galatia 6:9: kita akan <b>menuai</b>.'],
 ['Mengapa kita harus bersikap ramah kepada petugas kebersihan atau penjaga sekolah?','karena mereka bekerja keras dan kita harus menghargai sesama',['agar mendapat pujian dari guru','supaya diberi hadiah makanan'],'Mereka <b>sudah menolong dan membantu kita</b>.'],
 ['Sebagai anak Kristen, kita bersikap sopan dan baik kepada semua orang karena …','setiap orang diciptakan seturut gambar dan rupa Allah',['supaya mendapat nilai lebih baik','supaya mendapat banyak hadiah'],'Semua orang <b>diciptakan seturut gambar Allah</b>.'],
 ['Petugas kebersihan sedang menyapu dan Candy harus lewat. Sikap sopan Candy adalah …','mengucapkan "Permisi, Pak/Bu" dan menunggu kesempatan lewat',['berjalan cepat melewati sapuan tanpa berkata apa-apa','berkata "Cepat sedikit, saya buru-buru!"'],'Ucapkan <b>"Permisi"</b> dan tunggu.'],
 ['Jennifer berpapasan dengan satpam di pagi hari. Sikap ramah yang paling baik adalah …','mengucapkan "Selamat pagi, Pak Satpam" sambil tersenyum',['hanya mengangguk tanpa bersuara','mengajak mengobrol panjang sampai satpam terhambat bekerja'],'Sapa dengan <b>"Selamat pagi"</b> sambil tersenyum.'],
 ['Arthur mendengar teman-temannya meremehkan petugas kebersihan. Sikap yang benar adalah …','mengingatkan teman dengan lembut bahwa semua orang pantas dihormati',['diam saja agar tidak terlibat','menegur dengan suara keras agar mereka malu'],'Ingatkan <b>dengan lembut</b>.'],
 ['Ada siswa baru yang sering menyendiri saat istirahat. Sikap ramah yang tepat adalah …','mendekati, tersenyum, dan mengajaknya bermain atau belajar bersama',['melihat dari jauh sambil berbisik-bisik','menunggu dia mengajak lebih dulu'],'<b>Dekati dan ajak bermain</b>.'],
 ['Kamu tidak sengaja menabrak Ibu Guru sampai bukunya jatuh. Sikap yang benar adalah …','berhenti, meminta maaf, dan membantu membereskan buku',['lari karena takut dimarahi','berdiri diam saja'],'<b>Minta maaf dan bantu</b>.'],
 ['Temanmu tersandung dan lututnya terluka. Sebagai anak Kristen kamu …','membantunya berdiri dan memanggil guru piket atau petugas UKS',['tertawa karena lucu','berkata "Harusnya hati-hati!" lalu pergi'],'<b>Tolong dan panggil bantuan</b>.'],
 ['Temanmu tidak sengaja mematahkan pensil warnamu. Sikap memaafkan seperti ajaran Yesus adalah …','berkata "Tidak apa-apa, lain kali hati-hati ya" sambil tersenyum',['tidak mau bicara dengannya seminggu','memarahi dan minta ganti 10 pensil'],'<b>Memaafkan</b> dengan ramah.'],
 ['Dalam cerita, siapa yang mendamaikan Daniel dan David?','Pak Guru',['Satpam','Ibu Daniel'],'<b>Pak Guru</b> datang mendamaikan.',DD],
 ['Apa yang dilakukan Daniel dan David setelah mendengar nasihat Pak Guru?','saling meminta maaf dan bermain bersama lagi',['tetap marah dan tidak mau bermain','melapor kepada orang tua'],'Mereka <b>bermaaf-maafan</b>.',DD],
 ['Saat kamu kesal dan ingin marah kepada teman, cara menerapkan ajaran Yesus adalah …','menenangkan diri, berbicara baik-baik, dan saling memaafkan',['membalas dengan mendorong teman','mengejek teman'],'<b>Tenang, bicara baik, saling memaafkan</b>.',DD],
 ['Dua temanmu berebut mainan. Yang dapat kamu lakukan seperti Pak Guru adalah …','mendamaikan mereka dan mengajak bermain bergantian',['ikut berebut mainan','menertawakan mereka'],'<b>Damaikan</b> dan ajak bergantian.'],
 ['Dua perbuatan baik yang dapat kamu lakukan kepada teman di sekolah adalah …','berbagi makanan dan meminjamkan alat tulis',['mengejek dan menyembunyikan barang teman','berebut dan berteriak'],'Contoh: <b>berbagi makanan, meminjamkan pensil, mengucapkan terima kasih</b>.']]);
PAK.push({bab:'b4',sort:{bins:[['ya','Benar ✓','sesuai kisah'],['tdk','Salah ✗','tidak sesuai']],items:[['Raja Saul adalah ayah dari Yonatan','ya'],['Yonatan dan Daud saling mengasihi sebagai sahabat sejati','ya'],['Yonatan membenci Daud karena Daud pandai bermusik','tdk']]},q:'Pilihan ganda kompleks: Pernyataan tentang Daud dan Yonatan. Seret ke Benar atau Salah.',n:'Saul ayah Yonatan; Yonatan dan Daud sahabat sejati.'});
PAK.push({bab:'b4',sort:{bins:[['ya','Benar ✓','sesuai Efesus 4:32'],['tdk','Salah ✗','tidak sesuai']],items:[['Bersikap ramah kepada siapa saja','ya'],['Saling mengampuni jika ada teman yang bersalah','ya'],['Menyimpan rasa dendam dan marah','tdk']]},q:'Pilihan ganda kompleks: Sikap yang sesuai Efesus 4:32. Seret ke Benar atau Salah.',n:'Ramah, penuh kasih mesra, saling mengampuni.'});
PAK.push({bab:'b4',sort:{bins:[['ya','Benar ✓','ramah dan sopan'],['tdk','Salah ✗','tidak sopan']],items:[['Mengucapkan salam dan tersenyum kepada petugas sekolah','ya'],['Berbicara dengan suara santun saat bertanya kepada guru','ya'],['Pura-pura tidak melihat teman di koridor','tdk']]},q:'Pilihan ganda kompleks: Sikap ramah dan sopan di sekolah. Seret ke Benar atau Salah.',n:'Salam, senyum, suara santun.'});
PAK.push({bab:'b4',sort:{bins:[['ya','Benar ✓','sesuai Galatia 6:9-10a'],['tdk','Salah ✗','tidak sesuai']],items:[['Terus berbuat baik tanpa merasa jemu (lelah)','ya'],['Membantu teman yang membutuhkan bantuan','ya'],['Hanya berbuat baik jika dilihat oleh guru','tdk']]},q:'Pilihan ganda kompleks: Perbuatan baik sesuai Galatia 6:9-10a. Seret ke Benar atau Salah.',n:'Jangan jemu berbuat baik kepada semua orang.'});
pa('b5')([
 ['Allah memelihara hidup kita sejak kecil melalui orang-orang terdekat di rumah, yaitu …','keluarga',['tetangga','pedagang'],'Melalui <b>keluarga</b>.'],
 ['Keluarga adalah orang-orang yang diberikan Tuhan untuk … kita.','merawat',['membenci','mendiamkan'],'Keluarga <b>merawat</b> kita.'],
 ['Berdasarkan Lukas 1:5-25 dan Matius 9:18-25, ayah dan ibu dari Yohanes Pembaptis adalah …','Zakharia dan Elisabet',['Abraham dan Sara','Elkana dan Hana'],'<b>Zakharia dan Elisabet</b>.'],
 ['Zakharia dan Elisabet terus berdoa dan menantikan anak dengan sabar. Keluarga harus selalu …','berserah dan percaya kepada Tuhan',['mengeluh saat menghadapi masalah','menyalahkan orang lain'],'<b>Berserah dan percaya</b> kepada Tuhan.'],
 ['Mengapa Tuhan mengaruniakan anak kepada Zakharia dan Elisabet setelah mereka menanti dengan sabar?','karena Tuhan punya rencana besar untuk Yohanes',['karena mereka marah kepada Tuhan','karena mereka kaya'],'Tuhan punya <b>rencana indah</b> pada waktu-Nya.'],
 ['Saat kita sakit, orang tua merawat dan membawa kita ke dokter. Itu bentuk pemeliharaan Allah melalui …','orang tua',['teman bermain','penjaga sekolah'],'Melalui <b>orang tua</b>.'],
 ['Ketika orang tua lelah setelah bekerja, sikap anak yang mencerminkan kasih adalah …','membantu merapikan mainan dan tidak membuat keributan',['berteriak meminta dibelikan mainan','membiarkan rumah berantakan'],'<b>Membantu dan tidak ribut</b>.'],
 ['Ayah dan ibu menasihati kita agar rajin berdoa dan membaca Alkitab. Sikap kita sebaiknya …','mendengarkan dan melakukannya dengan taat',['pura-pura sudah tidur','membantah nasihat orang tua'],'<b>Mendengarkan dan taat</b>.'],
 ['Contoh sikap saling mengasihi antaranggota keluarga di rumah adalah …','berbagi makanan dan bermain bersama adik dengan rukun',['berebut makanan dengan adik','mengejek adik yang belum bisa membaca'],'<b>Berbagi dan rukun</b>.'],
 ['Dalam Matius 9:18-25, seorang kepala rumah ibadat datang memohon kepada Yesus untuk …','anaknya yang meninggal',['rumahnya yang rusak','hartanya yang hilang'],'Ia memohon untuk <b>anak perempuannya</b>.'],
 ['Kisah Matius 9:18-25 mengajarkan bahwa …','Tuhan Yesus berkuasa menolong keluarga yang percaya kepada-Nya',['orang tua tidak peduli kepada anaknya','kita tidak perlu berdoa saat susah'],'Yesus <b>berkuasa memulihkan</b>; keluarga datang berdoa kepada-Nya.'],
 ['Jika ada anggota keluarga yang sakit, kita meneladani ayah yang percaya itu dengan …','mendoakan supaya sembuh dan ikut merawatnya',['membiarkannya sendirian','bermain terus'],'<b>Doakan dan rawat</b>.'],
 ['Tiga contoh cara Allah memelihara hidupmu melalui orang tua adalah …','ibu menyiapkan makanan, orang tua merawat saat sakit, orang tua menyekolahkan kita',['orang tua membiarkan kita, tidak memberi makan, tidak peduli','teman memberi mainan, tetangga memberi kue, guru memberi PR'],'Contoh pemeliharaan Allah melalui <b>orang tua</b>.'],
 ['Perbuatan sederhana di rumah untuk membalas kasih orang tua adalah …','mengerjakan PR sendiri dan merapikan mainan sendiri',['membiarkan kamar berantakan','meminta mainan terus'],'Contoh: <b>mengerjakan PR sendiri, merapikan mainan, membantu ibu</b>.']]);
PAK.push({bab:'b5',sort:{bins:[['ya','Benar ✓','pemeliharaan Allah'],['tdk','Salah ✗','bukan']],items:[['Orang tua menyediakan makanan sehat dan pakaian bersih','ya'],['Ayah dan ibu mendoakan serta membimbing kita mengenal Tuhan','ya'],['Kakak dan adik selalu bertengkar setiap hari','tdk'],['Orang tua membiarkan anak bermain hingga larut malam tanpa makan','tdk']]},q:'Pilihan ganda kompleks: Cara Allah memelihara hidup kita melalui keluarga. Seret ke Benar atau Salah.',n:'Makanan, pakaian, doa, dan bimbingan orang tua.'});
PAK.push({bab:'b5',sort:{bins:[['ya','Benar ✓','teladan Zakharia & Elisabet'],['tdk','Salah ✗','bukan teladan']],items:[['Setia berdoa dan menantikan pertolongan Tuhan dengan sabar','ya'],['Hidup benar dan taat melakukan perintah Tuhan','ya'],['Bersukacita saat Tuhan memberi berkat','ya'],['Mudah marah ketika doa belum segera dijawab','tdk']]},q:'Pilihan ganda kompleks: Teladan iman Zakharia dan Elisabet. Seret ke Benar atau Salah.',n:'Setia berdoa, sabar, taat, bersukacita.'});
PAK.push({bab:'b5',sort:{bins:[['ya','Benar ✓','tanda bersyukur'],['tdk','Salah ✗','tidak bersyukur']],items:[['Mengucapkan terima kasih setelah ibu menyiapkan sarapan','ya'],['Membantu ayah menyiram tanaman pada hari libur','ya'],['Mendoakan kesehatan ayah dan ibu setiap hari','ya'],['Membentak orang tua saat diminta merapikan tempat tidur','tdk']]},q:'Pilihan ganda kompleks: Perbuatan yang menunjukkan rasa syukur atas pemeliharaan Tuhan melalui orang tua.',n:'Terima kasih, membantu, mendoakan.'});
const SM='1 Samuel 3:1-21 — Samuel kecil tinggal dan melayani Tuhan di rumah Tuhan di Silo di bawah bimbingan Imam Eli. Pada malam hari Tuhan memanggil Samuel tiga kali. Samuel segera berlari menemui Imam Eli. Eli mengajarkan Samuel menjawab: "Berbicaralah, Tuhan, sebab hamba-Mu ini mendengar."';
pa('b6')([
 ['Samuel kecil tinggal dan belajar melayani Tuhan di rumah Tuhan di Silo di bawah bimbingan imam …','Eli',['Harun','Daud'],'Imam <b>Eli</b>.',SM],
 ['Ketika Tuhan memanggil Samuel tiga kali, Samuel segera berlari menemui Imam Eli. Sikap Samuel menunjukkan …','taat dan menghormati',['penakut dan pemalas','suka mengganggu waktu tidur'],'Samuel <b>taat dan hormat</b>.',SM],
 ['Jawaban yang diajarkan Imam Eli kepada Samuel adalah …','"Berbicaralah, Tuhan, sebab hamba-Mu ini mendengar."',['"Pergilah, Tuhan, hamba-Mu mengantuk."','"Siapakah yang memanggil namaku malam ini?"'],'<b>"Berbicaralah, Tuhan, sebab hamba-Mu ini mendengar."</b>',SM],
 ['Siapakah nama imam yang membimbing Samuel kecil di Silo?','Imam Eli',['Imam Harun','Imam Zakharia'],'Jawaban isian: <b>Imam Eli</b>.'],
 ['Berapa kali Tuhan memanggil Samuel pada malam hari sebelum Samuel menjawab?','tiga kali',['satu kali','sepuluh kali'],'Tuhan memanggil <b>tiga kali</b>, lalu Samuel menjawab.',SM],
 ['Pelajaran baik dari sikap Samuel adalah …','menurut dengan segera dan taat',['malas bangun','pura-pura tidak mendengar'],'Seperti Samuel: <b>menurut dengan segera</b>.'],
 ['Di sekolah, Tuhan memakai bapak dan ibu guru sebagai wakil orang tua untuk membantu kita …','bertumbuh dalam pengetahuan dan karakter yang baik',['mendapatkan uang saku tambahan','bermain sepanjang hari tanpa belajar'],'Guru membantu kita <b>bertumbuh</b>.'],
 ['Saat ibu guru menjelaskan pelajaran, sikap anak yang meneladani ketaatan Samuel adalah …','mendengarkan dengan sungguh-sungguh',['mengobrol dengan teman sebangku','menggambar di buku tulis'],'<b>Mendengarkan sungguh-sungguh</b>.'],
 ['Rina melihat temannya terjatuh saat berlari di halaman sekolah. Tindakan yang sesuai kasih Kristiani adalah …','menolongnya berdiri dan mengantarnya ke ruang UKS',['menertawakannya bersama teman lain','pura-pura tidak melihat'],'<b>Menolong dan mengantar ke UKS</b>.'],
 ['Ketika kesulitan memahami pelajaran matematika, sikap yang tepat adalah …','bertanya kepada guru dengan sopan dan terus berlatih',['menyontek pekerjaan teman','menangis dan merobek buku'],'<b>Bertanya dengan sopan</b>.'],
 ['Bertumbuh dan berkembang di sekolah berarti tidak hanya semakin pintar, tetapi juga semakin …','takut akan Tuhan dan mengasihi sesama',['sombong kepada teman','malas membantu orang lain'],'Makin <b>takut akan Tuhan dan mengasihi sesama</b>.'],
 ['Kamu melihat teman baru duduk sendirian karena belum punya teman. Tindakan nyata yang sesuai kasih Kristiani adalah …','menemaninya dan mengajaknya bermain',['menjauhinya','mengejeknya'],'<b>Temani dan ajak bermain</b>.'],
 ['Mengapa kita harus mendengarkan nasihat orang tua di rumah dan guru di sekolah?','agar sikap kita menjadi lebih baik lagi',['agar mendapat uang jajan','supaya boleh bermain terus'],'Agar kita <b>bertumbuh lebih baik</b>.'],
 ['Dua peran penting bapak dan ibu guru bagi pertumbuhanmu di sekolah adalah …','mengajarkan pelajaran dan menasihati agar hidup rukun',['memberi uang dan mainan','membiarkan murid bermain'],'Guru <b>mengajar dan menasihati</b>.']]);
PAK.push({bab:'b6',sort:{bins:[['ya','Benar ✓','sikap Samuel'],['tdk','Salah ✗','bukan']],items:[['Rajin melayani Tuhan di bawah bimbingan Imam Eli','ya'],['Segera bangun dan datang saat dipanggil','ya'],['Mau mendengarkan dan menyampaikan firman Tuhan dengan jujur','ya'],['Berbohong kepada Imam Eli tentang firman Tuhan','tdk']]},q:'Pilihan ganda kompleks: Sikap terpuji Samuel dalam 1 Samuel 3:1-21. Seret ke Benar atau Salah.',n:'Rajin melayani, segera datang, jujur menyampaikan firman.'});
PAK.push({bab:'b6',sort:{bins:[['ya','Benar ✓','meneladani Samuel'],['tdk','Salah ✗','bukan']],items:[['Mematuhi tata tertib sekolah dengan penuh tanggung jawab','ya'],['Mendengarkan nasihat guru dengan hormat','ya'],['Mengerjakan tugas sekolah tepat waktu','ya'],['Meninggalkan kelas saat pelajaran tanpa izin','tdk']]},q:'Pilihan ganda kompleks: Perilaku siswa yang meneladani ketaatan Samuel.',n:'Taat aturan, hormat, tepat waktu.'});
PAK.push({bab:'b6',sort:{bins:[['ya','Benar ✓','manfaat / kasih'],['tdk','Salah ✗','bukan']],items:[['Belajar bekerja sama dan saling menghargai perbedaan','ya'],['Meminjamkan pensil kepada teman yang lupa','ya'],['Mendoakan teman yang sedang sakit','ya'],['Menyembunyikan kotak pensil milik teman','tdk'],['Mengejek teman yang mendapat nilai rendah','tdk']]},q:'Pilihan ganda kompleks: Manfaat bertumbuh di sekolah dan tindakan kasih kepada teman.',n:'Bekerja sama, berbagi, mendoakan.'});
PAK.push({bab:'b6',sort:{bins:[['ya','Benar ✓','bertumbuh dalam iman'],['tdk','Salah ✗','bukan']],items:[['Semakin rajin berdoa dan membaca firman Tuhan','ya'],['Semakin hormat kepada orang tua dan guru','ya'],['Semakin peduli dan suka menolong sesama','ya'],['Semakin suka berbohong agar tidak dimarahi','tdk']]},q:'Pilihan ganda kompleks: Tanda anak semakin bertumbuh dalam iman dan karakter.',n:'Rajin berdoa, hormat, peduli.'});
/* Ulang Bab 1–2 (Tabita & Timotius) — tambahan */
const TB='Kisah Para Rasul 9:36-43 — Di kota Yope tinggal Tabita (bahasa Yunani: Dorkas). Ia pandai menjahit baju dan membagikannya kepada para janda dan orang miskin. Ketika Tabita meninggal, murid-murid mengutus dua orang ke kota Lida menjemput Rasul Petrus. Tuhan memakai Petrus untuk membangkitkan Tabita, dan banyak orang menjadi percaya kepada Tuhan.';
pa('b12')([
 ['Di kota manakah Tabita tinggal?','Yope',['Lida','Silo'],'Tabita tinggal di <b>Yope</b>.',TB],
 ['Nama Tabita dalam bahasa Yunani adalah …','Dorkas',['Debora','Dina'],'<b>Dorkas</b>.',TB],
 ['Keahlian yang dimiliki Tabita adalah …','pandai menjahit baju',['pandai bernyanyi','pandai berdagang'],'Tabita <b>pandai menjahit</b>.',TB],
 ['Bagian tubuh yang digunakan Tabita untuk membuat baju adalah …','tangan',['telinga','mulut'],'Tabita menjahit dengan <b>tangan</b>.'],
 ['Nama rasul yang membangkitkan Tabita adalah …','Petrus',['Paulus','Yohanes'],'Rasul <b>Petrus</b>.',TB],
 ['Ke kota manakah dua murid diutus untuk menjemput Petrus?','Lida',['Yope','Yerusalem'],'Ke kota <b>Lida</b>.',TB],
 ['Tabita menggunakan keterampilannya untuk menolong orang miskin dan janda. Keistimewaan dari Allah harus digunakan untuk …','menjadi saluran berkat dan kebaikan bagi sesama',['mencari pujian','menunjukkan kita lebih unggul'],'Jadi <b>saluran berkat</b>.'],
 ['Allah menciptakan manusia berbeda-beda supaya manusia dapat …','saling melengkapi',['mencari kesalahan','mencari sahabat saja'],'Berbeda supaya <b>saling melengkapi</b>.'],
 ['Allah memberi kita akal dan budi agar kita dapat …','membedakan mana yang baik dan jahat',['melakukan banyak hal sesuka hati','mementingkan diri sendiri'],'Akal budi untuk <b>membedakan baik dan jahat</b>.'],
 ['Ibu Timotius bernama …','Eunike',['Lois','Maria'],'Ibu: <b>Eunike</b>; nenek: Lois.'],
 ['Nenek Timotius bernama …','Lois',['Eunike','Marta'],'Nenek: <b>Lois</b>.'],
 ['Rasul yang menjadi guru rohani dan bapak dalam iman bagi Timotius adalah …','Paulus',['Petrus','Yohanes'],'Rasul <b>Paulus</b>.'],
 ['"Peganglah segala sesuatu yang telah engkau dengar dari padaku sebagai contoh ajaran yang …"','sehat',['indah','baru'],'2 Timotius 1:13: ajaran yang <b>sehat</b>.'],
 ['"… dan lakukanlah itu dalam … dan … dalam Kristus Yesus." (2 Timotius 1:13)','iman dan kasih',['kasih dan sabar','damai dan sukacita'],'Dalam <b>iman dan kasih</b> dalam Kristus Yesus.'],
 ['Guru adalah orang yang diberikan Allah untuk …','memberi ilmu pengetahuan',['mengajari mencuci baju','menyuapi ketika makan'],'Guru <b>memberi ilmu</b>.'],
 ['Kami melakukan pekerjaan dengan gembira. Sebagai murid yang baik, kami harus hormat dan patuh kepada …','semua guru',['semua teman','orang tua saja'],'Hormat kepada <b>semua guru</b>.'],
 ['Jika guru menegur kita karena melakukan kesalahan, sikap yang benar adalah …','menerima nasihat dengan rendah hati dan berusaha memperbaiki diri',['marah dan membentak guru','pura-pura tidak mendengar'],'<b>Rendah hati dan memperbaiki diri</b>.']]);
for(let i=P0;i<PAK.length;i++)PAK[i].src=1;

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

/* ---------- Mandarin: Kisi-kisi ASAS (lembar 期末考试复习题) ---------- */
const CN=['','一','二','三','四','五','六','七','八','九','十','十一','十二','十三','十四'];const MA=[];const mz=q=>{q.bab='asas';MA.push(q)};
const SK={hp:'横撇 ㇇',sg:'竖钩 亅',sz:'竖折 ㄴ',hg:'横钩 乛',hz:'横折 ㇕',s:'竖 丨',szzg:'竖折折钩 ㄣ',d:'点 丶',h:'横 一',p:'撇 丿',n:'捺 ㇏',t:'提 ㇀'};
const SKL=Object.values(SK);
[['欢','huān',1,'hp','又',['口','女']],['字','zì',5,'sg','宀',['子','冖']],['教','jiāo',6,'sg','攵',['子','土']],['汉','hàn',4,'hp','氵',['又','讠']],['画','huà',7,'sz','凵',['一','田']],
 ['歌','gē',12,'hg','欠',['口','可']],['语','yǔ',5,'hz','讠',['口','五']],['喜','xǐ',2,'s','士',['讠','氵']],['写','xiě',4,'szzg','冖',['宀','一']],['读','dú',10,'d','讠',['十','头']]]
.forEach(([c,p,n,k,r,rw])=>{
 mz({zh:c,say:c,fz:c,q:`写笔画 · "${c}" 的${CN[n]}画是 … (goresan ke-${n})`,o:opt3(SK[k],SKL),a:SK[k],n:`Goresan ke-${n} huruf ${c} (${p}) adalah <b>${SK[k]}</b>.`});
 mz({zh:c,say:c,fz:c,q:`部首 · Radikal huruf "${c}" adalah …`,o:shuf([r,...rw]),a:r,n:`Radikal ${c} adalah <b>${r}</b>.${c==='喜'?' (Sesuai catatan sekolah: 士.)':''}${c==='欢'?' (Sesuai catatan sekolah: 又.)':''}`})});
[['星','＿星','星',['果','早']],['果','水＿','果',['星','里']],['说','＿汉语','说',['读','话']],['读','＿儿歌','读',['说','卖']],['写','＿汉字','写',['书','字']],['书','＿房','书',['写','我']],
 ['室','教＿','室',['家','字']],['家','大＿','家',['室','字']],['不','＿对','不',['还','木']],['还','＿会','还',['不','这']],['给','＿老师','给',['拾','合']],['拾','收＿','拾',['给','合']],
 ['放','＿学','放',['房','方']],['房','＿间','房',['放','方']],['歌','唱＿','歌',['欢','哥']],['欢','喜＿','欢',['歌','又']],['问','＿老师','问',['间','门']],['间','房＿','间',['问','门']],
 ['没','＿有','没',['洗','汉']],['洗','＿手','洗',['没','先']],['再','＿见','再',['用','在']],['用','＿心','用',['再','月']],['讲','＿中文','讲',['语','井']],['语','汉＿','语',['讲','吾']]]
.forEach(([c,g,a,w])=>mz({q:`比一比，组词语 · Huruf yang tepat: ${g}`,o:shuf([a,...w]),a,fz:g.replace('＿',a),n:`<b>${g.replace('＿',a)}</b>`}));
const BANK='今年 · 可是 · 别 · 做 · 在 · 岁 · 给 · 高兴 · 一起 · 是 · 事 · 饿 · 喂 · 昨天 · 买 · 生日';
[['我＿中文学校学习。','在',['是','给']],['我会＿的＿真不少。','做 … 事',['事 … 做','买 … 事']],['＿我七＿了。','今年 … 岁',['昨天 … 岁','今年 … 事']],['＿你＿说我小。','可是 … 别',['别 … 可是','可是 … 做']],
 ['小朋友们真＿。','高兴',['生日','一起']],['我＿小学生。','是',['在','给']],['他们＿我＿东西。','给 … 买',['买 … 给','在 … 买']],['同学们＿唱＿歌。','一起 … 生日',['生日 … 一起','一起 … 高兴']],
 ['小猫＿了我会＿。','饿 … 喂',['喂 … 饿','饿 … 做']],['＿是星期天。','昨天',['今年','生日']]]
.forEach(([s,a,w])=>mz({q:`选词填空 · ${s}`,sub:'Kotak kata: '+BANK,o:shuf([a,...w]),a,n:`${(()=>{const p=a.split(' … ');let i=0;return s.replace(/＿/g,()=>'<b>'+p[i++]+'</b>')})()}${a==='饿 … 喂'?' · 饿 (è) = lapar, 喂 (wèi) = memberi makan.':''}`}));
const TR=[['Halo guru','老师好'],['Tidak apa-apa','没关系'],['Punya sopan santun','有礼貌'],['Anak baik','好孩子'],['Di dalam kelas','教室里'],['Maaf','对不起'],['Sama-sama','不用谢'],['Dicatat dalam hati','记心里'],['Sampai jumpa besok','明天见'],['Sudah usai sekolah','放学了']];
TR.forEach(([id,z])=>mz({q:`翻译成中文 · "${id}"`,o:opt3(z,TR.map(x=>x[1])),a:z,say:z,lang:'zh',n:`${id} = <b>${z}</b>`}));
[['没关＿ (tidak apa-apa)','系',['糸','条']],['好＿子 (anak baik)','孩',['该','亥']],['有礼＿ (sopan santun)','貌',['猫','皃']],['对不＿ (maaf)','起',['走','已']],['不用＿ (sama-sama)','谢',['射','讲']],['记心＿ (dicatat dalam hati)','里',['理','黑']],
 ['教＿里 (di dalam kelas)','室',['屋','字']],['小猫＿了 (kucing lapar)','饿',['喂','我']],['我会＿小猫 (memberi makan)','喂',['饿','畏']]]
.forEach(([g,a,w])=>mz({q:`Hati-hati tulisan · Huruf yang benar: ${g}`,o:shuf([a,...w]),a,fz:g.split(' ')[0].replace('＿',a),n:`Yang benar: <b>${g.split(' ')[0].replace('＿',a)}</b>.`}));
[[['在','学校','我们','教','老师','汉语','说'],'老师在学校教我们说汉语。','Guru mengajar kami berbicara bahasa Mandarin di sekolah.',['老师','在','学校','教','我们','说','汉语']],
 [['中文','她','是','老师','的','谁'],'她是谁的中文老师？','Dia guru bahasa Mandarin siapa?',['她','是','谁','的','中文','老师']],
 [['喜欢','不','写','汉字','同学们'],'同学们不喜欢写汉字。','Teman-teman tidak suka menulis huruf Mandarin.',['同学们','不','喜欢','写','汉字']],
 [['是','那','姐姐','不','教室','的'],'那不是姐姐的教室。','Itu bukan kelas kakak.',['那','不','是','姐姐','的','教室']],
 [['哥哥','书','爸爸','买','明天','和','去','上午'],'明天上午爸爸和哥哥去买书。','Besok pagi ayah dan kakak pergi membeli buku.',['明天','上午','爸爸','和','哥哥','去','买','书'],['爸爸和哥哥明天上午去买书']],
 [['的','生日','昨天','谁','是'],'昨天是谁的生日？','Kemarin ulang tahun siapa?',['昨天','是','谁','的','生日']],
 [['朋友','是','好','的','他','不','我'],'他不是我的好朋友。','Dia bukan teman baik saya.',['他','不','是','我','的','好','朋友']],
 [['给','书','妈妈','一本','我','买了'],'妈妈给我买了一本书。','Ibu membelikan saya sebuah buku.',['妈妈','给','我','买了','一本','书']],
 [['一个','来','有','朋友','下午','我们家'],'下午有一个朋友来我们家。','Sore nanti ada seorang teman datang ke rumah kita.',['下午','有','一个','朋友','来','我们家']],
 [['还会','会','小朋友','读儿歌','汉字','写'],'小朋友会写汉字，还会读儿歌。','Anak-anak bisa menulis huruf Mandarin, juga bisa membaca lagu anak.',['小朋友','会','写','汉字','还会','读儿歌']]]
.forEach(([shown,s,m,w,alt])=>mz({build:w,alt:alt||[],say:s.replace(/[，。？]/g,''),q:`连词成句 · Susun: ${shown.join(' / ')}`,sub:m,n:`<b>${s}</b> = ${m}`}));
[['Gambar: nenek mempersilakan duduk. A: 请坐！ B: …','谢谢。',['不用谢。','没关系。']],['A: 谢谢！ B: …','不用谢。',['对不起。','请坐。']],['Kalender: hari Rabu. A: 今天是星期几？ B: …','今天是星期三。',['今天是星期五。','昨天是星期三。']],
 ['Gambar: kakak laki-laki dan kakak perempuan. A: 他们是谁？ B: …','他们是我的哥哥和姐姐。',['他们是我的爸爸和妈妈。','他是我的哥哥。']],['Gambar: ayah dan ibu. A: 他们是谁？ B: …','他们是我的爸爸和妈妈。',['他们是我的哥哥和姐姐。','她是我的妈妈。']],
 ['Gambar: kakek. A: 他是你的爷爷吗？ B: …','是的，他是我的爷爷。',['不是，她是我的奶奶。','他是我的爸爸。']],['Gambar: lukisan bernama 小云. A: 这是小云的画儿吗？ B: …','是的，这是小云的画儿。',['不是，这是我的书。','是的，这是小云的本子。']],
 ['Gambar: pena dan buku tulis bernama 马小高. A: 这是马小高的笔和本子吗？ B: …','是的，这是马小高的笔和本子。',['不是，这是我的笔。','这是谁的书？']]]
.forEach(([q,a,w])=>mz({q:`看图完成对话 · ${q}`,o:shuf([a,...w]),a,n:`<b>${a}</b>`}));
[['🎂 kue ulang tahun','蛋糕',['旦糕','蛋羔']],['🍞 roti','面包',['面饱','而包']],['🥛 susu','牛奶',['午奶','牛乃']],['🍎 buah','水果',['水课','木果']],['👕 mencuci baju','洗衣',['先衣','洗农']],['🐱 memberi makan kucing','喂猫',['饿猫','喂苗']],
 ['🧼 mencuci tangan','洗手',['洗毛','先手']],['📖 membaca buku','看书',['着书','看节']],['💌 kartu ulang tahun','生日卡',['生目卡','牛日卡']],['✏️ alat tulis','文具',['文且','又具']],['🧸 mainan','玩具',['完具','玩且']],['🚗 mengemudi mobil','开车',['井车','开东']],
 ['🛁 mandi','洗澡',['洗燥','洗躁']],['🎧 mendengar lagu','听歌',['听哥','斤歌']],['👋 sampai jumpa','再见',['在见','再贝']],['😋 sangat lapar','真饿',['真喂','直饿']],['🙋 numpang tanya','请问',['情问','请间']],['🙇 maaf','对不起',['对不走','时不起']],
 ['✍️ menulis huruf','写字',['与字','写子']],['🗣️ berbicara bahasa Mandarin','讲中文',['进中文','讲中又']]]
.forEach(([g,a,w])=>mz({q:`看图写汉字 · ${g}. Tulisan yang benar adalah …`,o:shuf([a,...w]),a,fz:a,say:a,lang:'zh',n:`${g} = <b>${a}</b>`}));
[['会','Gambar: 小云 membereskan kamar.','小云会收拾房间。',['小云会收拾书包。','小云不会收拾房间。']],['买','Gambar: kakak membeli susu dan roti.','哥哥买了牛奶和面包。',['哥哥买了蛋糕和水果。','哥哥给我牛奶和面包。']],
 ['喜欢','Gambar: kakak perempuan membaca buku di rak buku.','姐姐喜欢看书。',['姐姐不喜欢看书。','姐姐喜欢唱歌。']],['给','Gambar: kakak memberi saya kue dan tas.','哥哥给我买了蛋糕和书包。',['哥哥买了蛋糕和书包。','我给哥哥买了蛋糕。']],
 ['在…里','Gambar: murid-murid bernyanyi di kelas.','同学们在教室里唱歌。',['同学们在家里唱歌。','同学们在教室里写字。']],['不喜欢','Gambar: kakak cemberut melihat buku.','哥哥不喜欢看书。',['哥哥喜欢看书。','哥哥不会看书。']],
 ['不会','Gambar: ibu tidak bisa menyetir mobil.','妈妈不会开车。',['妈妈会开车。','妈妈不喜欢开车。']],['给','Gambar: ibu memberikan mainan robot.','妈妈给我买了玩具。',['妈妈买了文具。','我给妈妈买了玩具。']]]
.forEach(([k,g,a,w])=>mz({q:`看图写句子 · (${k}) ${g} Kalimat yang benar memakai kata ${k}:`,o:shuf([a,...w]),a,say:a,lang:'zh',n:`<b>${a}</b>`}));
[['洗澡','mandi'],['可是','tetapi'],['真饿','sangat lapar'],['书房','kamar belajar'],['还没来','masih belum datang'],['别去了','jangan pergi lagi'],['收起来','mulai membereskan'],['高兴的事','hal yang menyenangkan'],['不会洗衣','tidak bisa mencuci baju']]
.forEach(([z,m],i,L)=>mz({zh:z,say:z,q:`听写 Bab 6 · ${z} artinya …`,o:opt3(m,L.map(x=>x[1])),a:m,n:`${z} = <b>${m}</b>.`}));
QS.mand=[...MA,...QS.mand];
/* ---------- Bahan dikte (听写列表) Bab 1–4 ---------- */
const DW={1:[['教汉字','mengajar huruf Mandarin'],['读儿歌','membaca lagu anak'],['不喜欢','tidak suka'],['年画儿','lukisan tahun baru Imlek'],['在花园里','di taman bunga'],['学写汉字','belajar menulis Hanzi'],['汉语老师','guru bahasa Mandarin'],['爱读书','suka membaca buku'],['喜欢上学','suka pergi ke sekolah']],
 2:[['五本书','lima buah buku'],['在这里','di sini'],['你好吗','apa kabar'],['写字本','buku menulis'],['看中文书','membaca buku Mandarin'],['不是她的','bukan punya dia (perempuan)'],['这个同学','teman sekolah ini'],['那是我的','itu punya saya'],['真不好看','sungguh tidak bagus dilihat']],
 3:[['下午','sore hari'],['听写','dikte'],['今年','tahun ini'],['告诉','memberi tahu'],['放学了','sudah pulang sekolah'],['问老师','bertanya pada guru'],['真开心','sungguh senang'],['新朋友','teman baru'],['今天早上','pagi ini']],
 4:[['谢谢你','terima kasih'],['记下来','catatlah'],['对不起','maaf'],['没关系','tidak apa-apa'],['不用谢','sama-sama'],['请说中文','silakan berbicara bahasa Mandarin'],['礼貌用语','bahasa sopan santun'],['没有礼貌','tidak sopan'],['再见老师','selamat tinggal, Guru']]};
const DS={2:['大家喜欢在教室里读儿歌。','是的，那里是我的新教室。','老师在学校和我们讲汉语。','不，她不是马小云的奶奶。','那是妈妈的本子和黑笔吗？'],
 3:['后天是星期五吗？','马小云是我的好朋友。','这是谁的红笔和写字本？','爷爷和奶奶喜欢听中文歌。','妈妈告诉我，天上有星星。'],
 4:['大家要讲礼貌。','请问，教室在哪里？','妈妈教我们用笔写汉字。','我们做好朋友，好吗？','学生对老师要有礼貌。']};
const DX=[];
Object.entries(DW).forEach(([b,L])=>L.forEach(([z,m],i)=>{DX.push({bab:+b,zh:z,say:z,q:`Bab ${b} · 听写列表 · ${z} artinya …`,o:opt3(m,L.map(x=>x[1])),a:m,n:`${z} = <b>${m}</b>.`});
 if(i%2===0)DX.push({bab:+b,say:z,lang:'zh',q:`Bab ${b} · 听写列表 · Dengarkan. Tulisan yang benar adalah …`,o:opt3(z,L.map(x=>x[0])),a:z,n:`Yang dibacakan: <b>${z}</b> (${m}).`})}));
Object.entries(DS).forEach(([b,L])=>L.forEach(s=>DX.push({bab:+b,say:s,lang:'zh',q:`Bab ${b} · 听写 · Dengarkan kalimat dikte, lalu pilih yang benar.`,o:opt3(s,L),a:s,n:`<b>${s}</b>`})));
QS.mand=QS.mand.concat(DX);

SUBJ.mand.babs=['asas',1,2,3,4,5,6,'cerita'];SUBJ.mand.blbl.asas='⭐ Kisi-kisi ASAS';SUBJ.mand.allLbl='Kisi-kisi + Bab 1–6';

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
 mand:Object.assign(old.mand,{sub:'Selasa 1 Des · ⭐ kisi-kisi ASAS + Bab 1–6'}),
 pak:{name:'Agama Kristen',sub:'Selasa 1 Des · Bab 3, 4, 5, 6',c:'#8A5A2B',check:true,babs:['b3','b4','b5','b6','b12'],bonus:['b12'],blbl:{b3:'Bab 3 Maria & Marta · kepada Tuhan',b4:'Bab 4 Daud & Yonatan · petugas sekolah',b5:'Bab 5 Allah memelihara melalui keluarga',b6:'Bab 6 Samuel · bertumbuh di sekolah',b12:'Ulang Bab 1–2: Tabita & Timotius'},allLbl:'Bab 3–6'},
 indo:Object.assign(old.indo,{sub:'Rabu 2 Des · teks petunjuk dan fabel',check:false,babs:['b1','b2','umum'],bonus:['umum'],blbl:{b1:'Bab 1 Petunjuk Membuatku Bisa',b2:'Bab 2 Serunya Membaca Fabel',umum:'Pengayaan'},allLbl:'Bab 1–2'}),
 eng:Object.assign(old.eng,{sub:'Kamis 3 Des · grammar sesuai kisi-kisi',check:false,babs:['tense','article','prep','there','would','umum'],bonus:['umum'],blbl:{tense:'Present tense (he/she)',article:'a, an, some, any',prep:'Preposition place & time',there:'There is / there are',would:'Would you like…?',umum:'Kosakata Unit 1–4'},allLbl:'Semua grammar'}),
 pkn:Object.assign(old.pkn,{name:'Pendidikan Pancasila',sub:'Kamis 3 Des · Bab 1 Garuda, Bab 2 aturan di rumah',babs:['garuda','aturan','sederhana'],bonus:['sederhana'],blbl:{garuda:'Bab 1 Garuda Pancasila, Lambang Negaraku',aturan:'Bab 2 Pentingnya Patuh pada Aturan di Rumah',sederhana:'Hidup sederhana'},allLbl:'Bab 1–2'}),
 math:Object.assign(old.math,{sub:'Jumat 4 Des · Bab 1–4',babs:['b1','b2','b3','b4'],blbl:{b1:'Bab 1 Bilangan',b2:'Bab 2 Tambah & kurang',b3:'Bab 3 Bangun datar & ruang',b4:'Bab 4 Posisi & pola'},allLbl:'Bab 1–4'})});
/* ---------- 🎯 Simulasi ASAS: satu paket per mapel, urut seperti ujian ---------- */
const rr=(arr,key,n)=>{const G={};shuf(arr).forEach(q=>{const b=key(q);(G[b]=G[b]||[]).push(q)});const ks=Object.keys(G),out=[];let i=0;while(out.length<n&&ks.some(b=>G[b].length)){const b=ks[i++%ks.length];if(G[b].length)out.push(G[b].shift())}return out};
const SIMS={};const sec=(k,lbl,list)=>{(SIMS[k]=SIMS[k]||[]).push(...list.map(q=>Object.assign({},q,{bab:'sim',q:`${lbl} · ${q.q}`})))};
const M0=QS.mand,mf=f=>M0.filter(f),isA=q=>q.bab==='asas',bb=q=>q.bab;
sec('mand','1 听力 Mendengar',rr(mf(q=>q.say&&q.lang==='zh'&&q.o&&/听写|听力/.test(q.q)),bb,8));
const ZC=[['谢谢你！','不用谢。',['没关系。','对不起。']],['对不起！','没关系。',['不用谢。','再见！']],['这是你的书吗？','不是，这是云云的书。',['是的，这是她的笔。','我在家里看书。']],['今天星期几？ (kalender: Rabu)','今天星期三。',['今天星期五。','明天星期三。']],
 ['你今年几岁？','我今年七岁。',['我有七本书。','今天星期七。']],['你会做什么事？','我会收拾小房间。',['我是小学生。','我喜欢小猫。']],['他是谁？ (gambar: kakek)','他是我的爷爷。',['她是我的奶奶。','他是我的哥哥。']],['昨天是谁的生日？','昨天是我的生日。',['昨天是星期天。','我们去买东西。']]];
sec('mand','2 对话 Percakapan',ZC.map(([a,b,w])=>({say:a.replace(/ \(.*\)/,''),lang:'zh',q:`Dengarkan A${/\(/.test(a)?' '+a.match(/\(.*\)/)[0]:''}, lalu pilih jawaban B yang tepat …`,o:shuf([b,...w]),a:b,n:`A: ${a} B: <b>${b}</b> · Ucapkan jawaban B dengan lantang.`})));
const ZQ=[['你在哪里学习中文？','我在崇仁三语学校学习中文。',['我在家里看书。','我有五个好朋友。']],['老师在学校里教你什么？','老师教我说汉语，写汉字，读儿歌，画画儿。',['我在学校学习中文。','老师喜欢画画儿。']],['你有几个好朋友？','我有五个好朋友。',['我有五本书。','他是我的好朋友。']],['谁是你的好朋友？','云云是我的好朋友。',['我是你的好朋友。','我有好朋友。']],
 ['这是你画的小鸟吗？','是的，这是我画的小鸟。',['这是我的小猫。','是的，这是我的书。']],['你在家里讲中文吗？','我在家里讲中文。',['我在学校写汉字。','我喜欢中文书。']],['今天星期二，后天星期几？','后天星期四。',['后天星期三。','昨天星期一。']],['星期天你在家里做什么？','星期天我在家里看书和画画儿。',['星期天是我的生日。','我在学校学习中文。']]];
sec('mand','3 回答问题 Menjawab',ZQ.map(([a,b,w])=>({say:a,lang:'zh',q:'Dengarkan pertanyaan guru, lalu pilih jawaban yang tepat …',o:shuf([b,...w]),a:b,n:`${a} → <b>${b}</b> · Ucapkan jawaban ini dengan lantang.`})));
[['她是你的好朋友吗？','tā shì nǐ de hǎo péngyou ma'],['同学们喜欢听中文歌。','tóngxuémen xǐhuan tīng zhōngwén gē'],['老师告诉我：“今天是星期五。”','lǎoshī gàosu wǒ: jīntiān shì xīngqīwǔ']]
 .forEach(([z,p])=>sec('mand','4 读句子 Membaca',[{speak:z,slang:'zh',py:p,q:'Baca kalimat ini dengan lantang',n:z}]));
sec('mand','5 笔画·部首',[...shuf(mf(q=>isA(q)&&/写笔画/.test(q.q))).slice(0,3),...shuf(mf(q=>isA(q)&&/^部首/.test(q.q))).slice(0,3)]);
sec('mand','6 组词语',shuf(mf(q=>isA(q)&&/比一比/.test(q.q))).slice(0,5));
sec('mand','7 选词填空',shuf(mf(q=>isA(q)&&/选词填空/.test(q.q))).slice(0,5));
sec('mand','8 课文填空',rr(mf(q=>/课文填空/.test(q.q)),bb,4));
sec('mand','9 翻译',[...shuf(mf(q=>isA(q)&&/翻译成中文/.test(q.q))).slice(0,3),...rr(mf(q=>!isA(q)&&/翻译 · Terjemahkan/.test(q.q)),bb,2)]);
sec('mand','10 连词成句',[...shuf(mf(q=>isA(q)&&q.build)).slice(0,3),...rr(mf(q=>!isA(q)&&q.build&&typeof q.bab==='number'),bb,2)]);
sec('mand','11 写汉字',[...shuf(mf(q=>isA(q)&&/看图写汉字/.test(q.q))).slice(0,3),...shuf(mf(q=>isA(q)&&/Hati-hati/.test(q.q))).slice(0,3),...shuf(mf(q=>isA(q)&&/看图写句子/.test(q.q))).slice(0,2)]);
sec('mand','12 找不同 · 连一连',rr(mf(q=>/找出不同|连一连/.test(q.q)),q=>/找出/.test(q.q)?1:2,3));
/* B. Inggris */
const E0=QS.eng;[['tense',6],['article',6],['prep',6],['there',4],['would',4]].forEach(([b,n])=>sec('eng','Grammar',shuf(E0.filter(q=>q.bab===b)).slice(0,n)));
[['The cat is under the chair.','Where is the cat?','under the chair',['on the chair','next to the chair']],['She goes to school at seven o\'clock.','What time does she go to school?','at seven o\'clock',['at six o\'clock','at eight o\'clock']],
 ['There are three apples on the table.','How many apples are there?','three',['two','one']],['He plays football on Saturday.','When does he play football?','on Saturday',['on Sunday','on Monday']],
 ['I have an umbrella and some books.','What do I have?','an umbrella and some books',['an apple and some pencils','a bag and a book']],['My mother drinks tea in the morning.','What does mother drink?','tea',['milk','juice']]]
 .forEach(([s,qq,a,w])=>sec('eng','Listening',[{say:s,lang:'en',q:`Listen. ${qq}`,o:shuf([a,...w]),a,n:`"${s}" → <b>${a}</b>`}]));
[['Would you like some milk? (kamu mau)','Yes, please.',['Yes, I am.','No, I like.']],['Would you like an apple? (kamu tidak mau)','No, thank you.',['No, I don\'t.','Yes, please.']],['Is there a pencil in your bag?','Yes, there is.',['Yes, there are.','Yes, it does.']],
 ['Are there any books on the desk?','Yes, there are.',['Yes, there is.','Yes, they do.']],['Does she like cats?','Yes, she does.',['Yes, she is.','Yes, she do.']],['Where is the ball? (gambar: bola di bawah meja)','It is under the table.',['It is on the table.','There is a ball.']]]
 .forEach(([s,a,w])=>sec('eng','Conversation',[{say:s.replace(/ \(.*\)/,''),lang:'en',q:`Listen and answer${/\(/.test(s)?' '+s.match(/\(.*\)/)[0]:''} …`,o:shuf([a,...w]),a,n:`${s.replace(/ \(.*\)/,'')} → <b>${a}</b>`}]));
/* mapel lain */
const take=(k,plan,lbl)=>plan.forEach(([b,n])=>sec(k,lbl(b),rr(QS[k].filter(q=>q.bab===b),q=>q.sort?'s':q.build?'b':'o',n)));
[['b3',8],['b4',12],['b5',9],['b6',9]].forEach(([b,n])=>{const L=QS.pak.filter(q=>q.bab===b&&q.src);sec('pak',SUBJ.pak.blbl[b].split(' ·')[0],[...shuf(L.filter(q=>!q.sort)).slice(0,n-(b==='b3'?1:2)),...shuf(L.filter(q=>q.sort)).slice(0,b==='b3'?1:2)])});
sec('pak','Ulang Bab 1–2',shuf(QS.pak.filter(q=>q.bab==='b12')).slice(0,4));
[['b1',14,3],['b2',22,4]].forEach(([b,n,k])=>{const L=QS.indo.filter(q=>q.bab===b&&q.src);sec('indo',b==='b1'?'Bab 1 Teks petunjuk':'Bab 2 Fabel & kata',[...shuf(L.filter(q=>q.o)).slice(0,n),...shuf(L.filter(q=>!q.o)).slice(0,k)])});
[['garuda',17,3],['aturan',15,2]].forEach(([b,n,k])=>{const L=QS.pkn.filter(q=>q.bab===b&&q.src);sec('pkn',b==='garuda'?'Bab 1 Garuda Pancasila':'Bab 2 Patuh aturan di rumah',[...shuf(L.filter(q=>q.o)).slice(0,n),...shuf(L.filter(q=>!q.o)).slice(0,k)])});
take('math',[['b1',10],['b2',9],['b3',8],['b4',5]],b=>'Bab '+b.slice(1));
Object.entries(SIMS).forEach(([k,L])=>{QS[k]=[...L,...QS[k]];const s=SUBJ[k];s.babs=['sim',...s.babs];s.blbl=Object.assign({},s.blbl,{sim:`🎯 Simulasi ASAS`})});
})();
SUBJ_COL.pak=['#6E52A0','#B9A3E0'];applyTheme();
SICO.pak='<path d="M12 3v18M7 8h10"/>';
if(!SAVE.day){const t=new Date(),k=t.getMonth()===10?{29:'min',30:'sen'}[t.getDate()]:t.getMonth()===11?{1:'sel',2:'rab',3:'kam'}[t.getDate()]:null;V.day=k||'min'}

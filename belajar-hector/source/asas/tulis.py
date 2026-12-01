L=lambda n=2:'<div class="ln"></div>'*n
def sec(no,t,body):return f'<section><h2><span>{no}</span>{t}</h2>{body}</section>'
P=[]
P.append(sec('A','Salin dengan huruf tegak bersambung. Perbaiki huruf kapital dan tanda baca!',''.join(f'<p class="q">{i+1}. {s}</p>{L(2)}' for i,s in enumerate([
 'kemarin sore hector pergi ke toko buku bersama ibu',
 'sekolah kami berada di jalan mekar kencana 2a bandung',
 'permisi bu guru bolehkah saya bertanya',
 'setiap hari sabtu ayah mengajak kami bermain di taman',
 'apakah kamu sudah mencuci tangan sebelum makan',
 'tolong ambilkan buku cerita fabel itu']))))
rows=''.join(f'<tr><td>{w}</td><td></td><td></td></tr>' for w in ['menghampiri','menggigit','menggantikan','kesusahan','mengusapkan','menuangkan','kebaikan','kesakitan'])
P.append(sec('B','Ceraikan menurut suku kata, lalu tulis kata dasarnya!',f'<table><tr><th>Kata</th><th>Suku kata</th><th>Kata dasar</th></tr>{rows}</table>'))
P.append(sec('C','Tuliskan lawan katanya!','<div class="ant">'+''.join(f'<p>{w} &nbsp;&gt;&lt;&nbsp; ________________</p>' for w in ['besar','tinggi','cepat','lambat','jujur','pergi','keras','suka','gagah','baru'])+'</div>'))
P.append(sec('D','Buatlah kalimat dari kata berikut!',''.join(f'<p class="q">{i+1}. {w}</p>{L(1)}' for i,w in enumerate(['rambut','sungai','menolong','peta','sombong']))))
P.append(sec('E','Buatlah kalimat tanyanya!',''.join(f'<p class="q">{i+1}. {k} ______________________________________________ ?</p><p class="j">Jawab: {j}</p>' for i,(k,j) in enumerate([('Siapa','Kuku membaca peta.'),('Mengapa','Arya mencuci rambut agar bersih.'),('Di mana','Tina tinggal di hutan yang lebat.'),('Kapan','Moli dan Kuku tiba di sungai pada sore hari.'),('Bagaimana','Cara menyikat gigi adalah menggosok gigi pelan-pelan.')]))))
P.append('<div class="pb"></div>')
P.append(sec('F','Tulislah teks petunjuk "Cara Merapikan Tempat Tidur" (minimal 4 langkah)!','<p class="q">Judul: ____________________________________</p>'+''.join(f'<p class="q">{i}.</p>{L(1)}' for i in range(1,6))+'<p class="tip">Ingat: langkah harus urut, pakai kalimat perintah sederhana (Lipatlah…, Rapikan…, Letakkan…).</p>'))
P.append(sec('G','Bacalah fabel berikut, lalu jawab dengan lengkap!','<div class="box"><b>Kancil dan Harimau</b><br>Pada pagi hari, Kancil berlari di pinggir sungai di hutan. Ia melihat Harimau duduk lemas di bawah pohon. "Ada apa, Harimau?" tanya Kancil. "Badanku lemas karena aku jarang berolahraga," jawab Harimau. Kancil yang peduli mengajak Harimau berlari pelan-pelan setiap pagi. Beberapa minggu kemudian, Harimau menjadi kuat dan sehat. "Terima kasih, Kancil," kata Harimau.</div>'+''.join(f'<p class="q">{i+1}. {q}</p>{L(2)}' for i,q in enumerate(['Apakah judul fabel di atas?','Siapa saja tokoh dalam fabel tersebut?','Tuliskan watak setiap tokoh!','Di mana dan kapan cerita itu terjadi? (latar tempat dan waktu)','Siapa tokoh yang dapat ditiru? Mengapa? (tulis alasannya dengan kata "karena")','Apakah pesan (amanat) fabel di atas?']))))
P.append('<div class="pb"></div>')
P.append(sec('H','Tulislah fabel dengan kata-katamu sendiri!','<p>Gunakan urutan kejadian ini: <b>Singa tidur → Tikus membangunkan Singa → Singa melepaskan Tikus → Singa terjerat jaring → Tikus menggigit jaring → Singa bebas dan berterima kasih</b>.</p><p class="q">Judul: ____________________________________</p>'+L(11)+'<p class="q">Pesan moral:</p>'+L(2)+'<p class="tip">Cek: ada tokoh, watak, latar (tempat dan waktu), alur yang urut, dan pesan baik. Awali kalimat dengan huruf kapital dan akhiri dengan titik.</p>'))
P.append('<div class="pb"></div>')
K='''<section class="key"><h2><span>✓</span>Kunci jawaban (untuk Mama/Papa)</h2>
<p><b>A.</b> 1. Kemarin sore Hector pergi ke toko buku bersama Ibu. 2. Sekolah kami berada di Jalan Mekar Kencana 2A, Bandung. 3. Permisi, Bu Guru, bolehkah saya bertanya? 4. Setiap hari Sabtu, Ayah mengajak kami bermain di taman. 5. Apakah kamu sudah mencuci tangan sebelum makan? 6. Tolong ambilkan buku cerita fabel itu.</p>
<p><b>B.</b> meng-ham-pi-ri = hampir · meng-gi-git = gigit · meng-gan-ti-kan = ganti · ke-su-sah-an = susah · me-ngu-sap-kan = usap · me-nu-ang-kan = tuang · ke-ba-ik-an = baik · ke-sa-kit-an = sakit</p>
<p><b>C.</b> kecil · pendek/rendah · lambat · cepat · bohong · pulang/datang · lunak · benci · lemah · lama</p>
<p><b>D.</b> Bebas, asal kalimat lengkap, diawali huruf kapital, diakhiri titik. Contoh: Rambut Arya bersih dan wangi.</p>
<p><b>E.</b> Siapa yang membaca peta? · Mengapa Arya mencuci rambut? · Di mana Tina tinggal? · Kapan Moli dan Kuku tiba di sungai? · Bagaimana cara menyikat gigi?</p>
<p><b>F.</b> Contoh: 1. Lipatlah selimut. 2. Rapikan bantal. 3. Letakkan bantal di kepala kasur. 4. Ratakan seprai. 5. Bersihkan kasur dari kotoran.</p>
<p><b>G.</b> 1. Kancil dan Harimau. 2. Kancil dan Harimau. 3. Kancil peduli/suka menolong; Harimau malas berolahraga lalu mau berubah. 4. Di pinggir sungai di hutan, pagi hari. 5. Kancil, karena ia peduli dan suka menolong temannya. 6. Bersikaplah peduli kepada orang lain dan rajin berolahraga.</p>
<p><b>H.</b> Nilai: urutan sesuai, ada tokoh dan latar, kapital dan titik benar. Pesan: saling menolong; jangan meremehkan yang kecil.</p></section>'''
P.append(K)
css='''@page{size:A4;margin:14mm 14mm 14mm}*{box-sizing:border-box}body{font-family:"Nunito","Segoe UI",sans-serif;color:#222;font-size:13pt}
header{display:flex;justify-content:space-between;align-items:flex-end;border-bottom:3px solid #3F6F8F;padding-bottom:6px;margin-bottom:10px}
h1{margin:0;font-size:19pt;color:#3F6F8F}header small{font-size:10pt;color:#555}.who{font-size:11pt;text-align:right;line-height:1.7}
section{margin:10px 0 14px;break-inside:auto}h2{font-size:13pt;margin:0 0 6px;display:flex;gap:8px;align-items:center}h2 span{background:#3F6F8F;color:#fff;border-radius:50%;width:24px;height:24px;display:inline-grid;place-items:center;font-size:11pt;flex:none}
.q{margin:6px 0 0}.j{margin:2px 0 8px 18px;color:#555;font-size:11.5pt}.ln{height:11mm;border-bottom:1px solid #999;background:linear-gradient(transparent 49%,#ddd 49%,#ddd 51%,transparent 51%)}
table{width:100%;border-collapse:collapse}td,th{border:1px solid #888;padding:6px 8px;height:11mm;font-size:12pt}th{background:#EEF3F7}td:first-child{width:26%;font-weight:700}
.ant{columns:2}.ant p{margin:6px 0 10px}.box{border:1.5px solid #3F6F8F;border-radius:8px;padding:8px 10px;background:#F6F9FB;font-size:12pt;line-height:1.5}
.tip{font-size:10.5pt;color:#555;font-style:italic}.pb{break-after:page}.key p{font-size:11pt;line-height:1.5;margin:4px 0}'''
html=f'<!doctype html><html><head><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Nunito:wght@600;700;800&display=swap" rel="stylesheet"><style>{css}</style></head><body><header><div><h1>Latihan Menulis B. Indonesia</h1><small>Persiapan ASAS · Bab 1 Teks Petunjuk & Bab 2 Fabel · Kelas 2</small></div><div class="who">Nama: ____________________<br>Tanggal: _________ Nilai: ____</div></header>{"".join(P)}</body></html>'
open('tulis.html','w').write(html)

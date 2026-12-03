import re
H='../hector/'
r=lambda f:open(H+f,encoding='utf-8').read()
old=r('rencana-hector.html')
head=old[:old.index('<style>')].replace('Rencana Belajar Hector','Latihan ASAS Hector')
sc=old.index('<script>');mid=old[old.rindex('</style>',0,sc)+8:sc]
app=r('app.js').replace("hector.week.2026-11-23","hector.asas.2026-12").replace('23–27 November 2026','ASAS 1–4 Desember 2026').replace('23–27 Nov 2026','1–4 Des 2026').replace('<button class="btn fself" id="fself">✓ Mama/Papa: sudah benar</button>','<button class="btn fself" id="fself">Next ›</button>').replace("sayPassed('Dikonfirmasi oleh Mama/Papa.');return","sayPassed('Dikonfirmasi.');next();return").replace('<button class="btn ${FZ?\'locked\':\'\'}" id="nx"','<button class="btn ${FZ?\'locked\':\'\'}" id="nx" ${FZ&&!(DICT&&!Q.noMic)?\'hidden\':\'\'}').replace('🗣️ Hector mengucapkan dengan lantang. Mama/Papa mendengarkan, lalu tekan tombol hijau di atas.','🗣️ Ucapkan dengan lantang, lalu tekan Next.').replace('MAIN(k).map(b=>mix(','MAIN(k).filter(b=>b!==\'sim\').map(b=>mix(').replace('return SUBJ[k].babs?QS[k].filter(q=>MAIN(k).includes(q.bab))','return SUBJ[k].babs?QS[k].filter(q=>q.bab!==\'sim\'&&MAIN(k).includes(q.bab))').replace("else if(babOf(k)==='cerita'){list=all}","else if(babOf(k)==='cerita'||(babOf(k)==='sim'&&cnt>=all.length)){list=all}").replace('Rencana Belajar <span','Latihan ASAS <span').replace('Minggu persiapan <b>ASAS</b>.','Persiapan <b>ASAS Tertulis</b> Semester Ganjil.')
theme=r('theme.js').replace('SUBJ.plh.c','(SUBJ.pak||SUBJ.mand).c')
ins='\n'+theme+'\n'+r('gen.js')+'\n'+r('wdata.js')+'\n'+r('miniwriter.js')+'\nwindow.MiniWriter=MiniWriter;\n'+r('mand.js')+'\n'+r('plh.js')+'\n'+r('pjok.js')+'\n'+r('asas.js')+'\nrender();\n'
js=r('sila.js')+r('data.js')+app.replace('\nrender();\n',ins,1)
html=head+r('style.css')+mid+'<script>'+js+'</script>'
open('latihan-asas.html','w',encoding='utf-8').write(html)
open('_vp.html','w',encoding='utf-8').write('<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1">'+html)
print(len(html))

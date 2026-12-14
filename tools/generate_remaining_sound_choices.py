"""Create revised synthetic effects; speech MP3s must be generated separately."""
import math,random,struct,wave,html,zipfile
from pathlib import Path
root=Path('sound-options-new');root.mkdir(exist_ok=True);rate=22050

def render(kind,v):
 rng=random.Random(120+kind*5+v);dur={11:3.4,12:3.2,13:3,15:1.1}[kind];low=0;mid=0;data=bytearray()
 for i in range(int(rate*dur)):
  t=i/rate;n=rng.uniform(-1,1);low=.94*low+.06*n;mid=.5*mid+.5*n
  if kind==11:
   q=(t*(2.1+.25*v))%1;env=math.exp(-q*(18+v*3));s=env*(.8*low+.16*math.sin(2*math.pi*(70+v*8)*t))
   s+=.06*mid*max(0,math.sin(2*math.pi*(2.1+.25*v)*t))
  elif kind==12:
   q=(t*(1.8+.4*v))%1;env=math.exp(-q*22);s=env*(.32*n+.32*math.sin(2*math.pi*(250+v*110)*t))+.12*low
   s+=.1*math.sin(2*math.pi*(60+v*11)*t)*(.5+.5*math.sin(2*math.pi*.8*t))
  elif kind==13:
   q=max(0,t-.06);s=.65*n*math.exp(-q*(6+v))+.8*low*math.exp(-q*(1.5+v*.4))+.25*math.sin(2*math.pi*(55+v*14)*q)*math.exp(-q*3)
  else:
   q=t%(0.22+v*.03);env=math.exp(-q*20)*(t<.7);s=.3*math.sin(2*math.pi*(400+v*150)*t)*env+.1*mid*env
  data+=struct.pack('<h',int(max(-.95,min(.95,s))*32767))
 return data
for p in [11,12,13,15]:
 for v in [1,2,3]:
  with wave.open(str(root/f'P{p:02d}-V{v}.wav'),'wb') as f:f.setnchannels(1);f.setsampwidth(2);f.setframerate(rate);f.writeframes(render(p,v))
items={11:'Вихід піхоти з казарми',12:'Будівництво споруди',13:'Вибух і влучання',14:'Голосова тривога',15:'Сигнал команди війську',16:'Голос танкового екіпажу — загальний приклад',17:'Голос піхоти — загальний приклад'}
info=['П1–П10: ваші вибори збережено: П1 В3; П2 В1; П3 В3; П4 В3; П5 В3; П6 В1; П7 В2; П8 В2; П9 В3; П10 В2.','Нові варіанти П11–П17. Наприклад, відповідь: П11 В2, П14 В3.','П16 і П17 — приклади голосу танкістів і піхоти, не окремі фрази для кожної моделі чи типу бійця.','Решта звуків синтезовані. Голоси штучно згенеровані. Нічого з цього пакета ще не встановлено у гру.']
rows=[]
for p,label in items.items():
 ext='mp3' if p in [14,16,17] else 'wav'
 rows.append(f'<section><h2>П{p}. {html.escape(label)}</h2>'+''.join(f'<button data-src="P{p:02}-V{v}.{ext}" aria-label="П{p} {html.escape(label)} варіант {v}">▶ В{v}</button> ' for v in [1,2,3])+'</section>')
page='''<!doctype html><html lang="uk"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Нові варіанти звуків</title><style>body{font:16px system-ui;margin:0;background:#101b18;color:#f5f2e8}main{max-width:800px;margin:auto;padding:20px}p{line-height:1.5;color:#c5d1c8}section{background:#20302a;border-radius:12px;padding:16px;margin:12px 0}h2{font-size:18px;margin:0 0 12px}button{padding:12px 20px;margin:3px;background:#e4c77a;border:0;border-radius:8px;font-weight:bold;font-size:16px}button.active{background:#81c695}#status{position:sticky;top:0;padding:10px;background:#101b18}</style></head><body><main><h1>Нові звуки: П11–П17</h1>INFO<p id="status">Оберіть звук</p>ROWS</main><script>const a=new Audio(),s=document.querySelector('#status');document.addEventListener('click',e=>{let b=e.target.closest('button[data-src]');if(!b)return;document.querySelectorAll('button.active').forEach(x=>x.classList.remove('active'));b.classList.add('active');a.src=b.dataset.src;s.textContent='Зараз звучить: '+b.getAttribute('aria-label');a.play().catch(()=>s.textContent='Не вдалося відтворити. Відкрийте файл окремо.');});</script></body></html>'''.replace('INFO',''.join('<p>'+html.escape(x)+'</p>' for x in info)).replace('ROWS',''.join(rows))
(root/'index.html').write_text(page);(root/'README.txt').write_text('\n\n'.join(info)+'\n\n'+'\n'.join(f'П{k}: {v}' for k,v in items.items())+'\n')
assert len(list(root.glob('P*'))) == 21
with zipfile.ZipFile('Zvyky-novi-P11-P17.zip','w',zipfile.ZIP_DEFLATED,compresslevel=6) as z:
 for p in sorted(root.iterdir()):
  if p.is_file():z.write(p,arcname='Zvyky-novi/'+p.name)

"""Generate explicitly synthetic, short sound sketches for user review."""
import math, random, struct, wave, zipfile, html
from pathlib import Path
root=Path('sound-options'); root.mkdir(exist_ok=True)
rate=22050
items=[
('Двигун танка Т-64','engine64'),('Двигун танка Т-80БВ','engine80'),('Постріл танкової гармати','cannon'),('Постріл танкового кулемета','mg'),('Автомат АКМ','akm'),('Кулемет ПКМ','pkm'),('Постріл РПГ-7','rpg'),('Пуск Javelin','javelin'),('Двигун крана','crane'),('Робота заводу','factory'),('Вихід піхоти з казарми','steps'),('Будівництво споруди','build'),('Вибух і влучання','explosion'),('Тривога: наше військо атакують','alert'),('Команда війську','order'),('Підрозділ готовий','ready')]

def audio(kind,v,seed):
 rng=random.Random(seed);dur={'engine64':4,'engine80':4,'crane':4,'factory':4,'alert':3,'steps':3,'build':3,'javelin':3,'explosion':2.5}.get(kind,2.2);phase=0;low=0;mid=0;data=bytearray()
 for i in range(int(rate*dur)):
  t=i/rate;noise=rng.uniform(-1,1);low=.965*low+.035*noise;mid=.7*mid+.3*noise
  if kind in ('engine64','engine80','crane','factory'):
   freq=({'engine64':24,'engine80':45,'crane':20,'factory':17}[kind]+(v-2)*4)*(1+.10*math.sin(t*1.2));phase+=freq/rate
   env=min(1,t/.3,(dur-t)/.3);s=env*(.24*math.sin(2*math.pi*phase)+.12*math.sin(4*math.pi*phase)+.07*math.sin(6*math.pi*phase)+.26*low)
   if kind=='factory':s+=.07*math.sin(2*math.pi*(105+v*12)*t)*(.5+.5*math.sin(2*math.pi*2*t))
  elif kind in ('cannon','explosion','rpg','javelin'):
   t=max(0,t-.08); decay={'cannon':5,'explosion':3,'rpg':7,'javelin':7}[kind];freq={'cannon':60,'explosion':48,'rpg':115,'javelin':140}[kind]+v*12
   s=(.5*math.exp(-decay*t)*noise+.5*math.exp(-decay*.55*t)*math.sin(2*math.pi*(freq*t-12*t*t))+.6*math.exp(-2*t)*low)
   if kind=='javelin':s+=.45*math.exp(-1.3*max(0,t-.25))*mid*(t>.25)*min(1,max(0,(t-.25)*6))
   if kind=='rpg':s+=.35*math.exp(-3*t)*mid
  elif kind in ('mg','akm','pkm'):
   hz={'mg':8,'akm':5.5,'pkm':7}[kind]+(v-2)*.7;beat=t*hz;local=beat-int(beat);env=math.exp(-local*22) if t<1.55 else 0
   s=env*(.55*noise+.28*math.sin(2*math.pi*(130+v*35)*t)+.25*low)
  elif kind=='steps':
   beat=t*(2.0+v*.2);local=beat-int(beat);env=math.exp(-local*15);s=env*(.35*low+.20*math.sin(2*math.pi*(65+v*12)*t))
  elif kind=='build':
   beat=t*(2.8+v*.4);local=beat-int(beat);env=math.exp(-local*25);s=env*(.32*noise+.30*math.sin(2*math.pi*(300+v*75)*t))+.10*low
  elif kind=='alert':
   freq=(580+v*95)+150*math.sin(2*math.pi*(.7+v*.15)*t);phase+=freq/rate;env=min(1,t/.06,(dur-t)/.12);s=env*(.28*math.sin(2*math.pi*phase)+.08*math.sin(4*math.pi*phase))*(.7+.3*math.sin(2*math.pi*1.2*t))
  else:
   freq=(450 if kind=='order' else 600)+v*70;phase+=freq/rate;env=math.exp(-4*t);s=.30*env*math.sin(2*math.pi*phase)+.10*env*math.sin(4*math.pi*phase)
  data+=struct.pack('<h',int(max(-.95,min(.95,s))*32767))
 return data

for idx,(label,kind) in enumerate(items,1):
 for v in range(1,4):
  p=root/f'P{idx:02d}-V{v}.wav'
  with wave.open(str(p),'wb') as f:f.setnchannels(1);f.setsampwidth(2);f.setframerate(rate);f.writeframes(audio(kind,v,idx*10+v))
lines=['# Звуки для прослуховування','', 'Кожен пункт має три варіанти. Відповідайте, наприклад: «П1 В3, П2 В1». Якщо жоден не підходить, напишіть «П1 — жоден».','', 'Це короткі синтезовані чернетки, а не записи реальної техніки. Гучність, відстань і звучання в бою ще не налаштовані; до гри звуки не додані.','', 'Відкрийте index.html у браузері після розпакування ZIP: усі файли можна слухати кнопками без інтернету.','', '## Список']
for i,(label,_) in enumerate(items,1):lines.append(f'- П{i}: {label} — файли P{i:02d}-V1.wav, P{i:02d}-V2.wav, P{i:02d}-V3.wav')
(root/'README.txt').write_text('\n'.join(lines)+'\n')
rows=[]
for i,(label,_) in enumerate(items,1):
 buttons=' '.join(f'<button data-src="P{i:02d}-V{v}.wav" aria-label="П{i} {html.escape(label)} варіант {v}">▶ В{v}</button>' for v in range(1,4))
 rows.append(f'<section><h2>П{i}. {html.escape(label)}</h2><div>{buttons}</div></section>')
page='''<!doctype html><html lang="uk"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Вибір звуків</title><style>body{font:16px system-ui;margin:0;background:#101b18;color:#f5f2e8}main{max-width:800px;margin:auto;padding:20px}h1{font-size:25px}p{line-height:1.5;color:#c5d1c8}section{background:#20302a;border-radius:12px;padding:16px;margin:12px 0}h2{font-size:18px;margin:0 0 12px}button{padding:12px 20px;margin:3px;background:#e4c77a;border:0;border-radius:8px;font-weight:bold;font-size:16px;cursor:pointer}button.active{background:#81c695}#status{position:sticky;top:0;padding:10px;background:#101b18}</style></head><body><main><h1>Вибір звуків гри</h1><p>Натисніть варіант, щоб послухати. Напишіть ваш вибір, наприклад: «П1 В3, П2 В1». Звуки — синтезовані чернетки, не записи справжньої техніки.</p><p id="status">Оберіть звук</p>ROWS</main><script>const a=new Audio(),s=document.querySelector('#status');document.addEventListener('click',e=>{let b=e.target.closest('button[data-src]');if(!b)return;document.querySelectorAll('button.active').forEach(x=>x.classList.remove('active'));b.classList.add('active');a.src=b.dataset.src;s.textContent='Зараз звучить: '+b.getAttribute('aria-label');a.play().catch(()=>s.textContent='Не вдалося відтворити файл. Спробуйте відкрити WAV окремо.');});</script></body></html>'''.replace('ROWS','\n'.join(rows))
(root/'index.html').write_text(page)
with zipfile.ZipFile('Zvyky-3-varianty.zip','w',zipfile.ZIP_DEFLATED,compresslevel=6) as z:
 for p in sorted(root.iterdir()):
  if p.is_file():z.write(p,arcname='Zvyky/'+p.name)

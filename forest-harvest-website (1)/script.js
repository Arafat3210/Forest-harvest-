(()=>{
const C=['Mushroom Snacks','Bangladeshi Mushroom Recipes','Mushroom Fast Food','Mushroom Main Courses','Mushroom Tea & Coffee','Mushroom Baking','Healthy Mushroom Meals'];
const TIP=['অল্প অল্প করে ভাজুন।','মাশরুমের পানি শুকিয়ে নিলে স্বাদ বাড়ে।','পুর শুকনো রাখুন।','শেষে চেখে লবণ ঠিক করুন।','শুধু খাবার উপযোগী মাশরুম ব্যবহার করুন।','বেক করার আগে পুর ঠান্ডা করুন।','বেশি রান্না করবেন না।'];
// EDIT: add a photo or video link per recipe, e.g. 'Mushroom Soup':'https://...'
const PHOTO={"Crispy Mushroom Fry": "images/image-05.jpg", "Mushroom Pakora": "images/image-06.jpg", "Mushroom Chop": "images/image-07.jpg", "Mushroom Bhuna": "images/image-08.jpg", "Mushroom Bhorta": "images/image-09.jpg", "Mushroom Burger": "images/image-10.jpg", "Mushroom Pizza": "images/image-11.jpg", "Mushroom Sandwich": "images/image-12.jpg", "Mushroom Noodles": "images/image-13.jpg", "Mushroom Fried Rice": "images/image-14.jpg", "Mushroom Chicken Curry": "images/image-15.jpg", "Mushroom Khichuri": "images/image-16.jpg", "Mushroom Polao": "images/image-17.jpg", "Mushroom Ginger Tea": "images/image-18.jpg", "Mushroom Coffee": "images/image-19.jpg", "Garlic Butter Oyster Mushroom": "images/image-20.jpg", "Mushroom Soup": "images/image-21.jpg", "Mushroom Bhaji": "images/image-22.jpg", "KFC Style Fried Oyster Mushroom": "images/image-23.jpg", "Mushroom Shashlik": "images/image-24.jpg", "Mushroom Potato Jhol": "images/image-25.jpg", "Mushroom Stir-Fry": "images/image-26.jpg", "Chilli Mushroom": "images/image-27.jpg", "Mushroom Pasta": "images/image-28.jpg", "Mushroom Chowmein": "images/image-29.jpg", "Mushroom BBQ": "images/image-30.jpg", "Easy Roasted Oyster Mushroom": "images/image-31.jpg", "Mushroom Black Coffee": "images/image-32.jpg", "Oyster Mushroom Milk Tea": "images/image-33.jpg", "Mushroom Biscuit": "images/image-34.jpg"},VIDEO={};
const R=`Crispy Mushroom Fry|ক্রিস্পি মাশরুম ফ্রাই|0|10|10|E|3|মাশরুম ২৫০ গ্রাম;ময়দা ৪ টেবিল চামচ;কর্নফ্লাওয়ার ২ টেবিল চামচ;মরিচ গুঁড়া ১ চা চামচ;লবণ ½ চা চামচ;পানি ৫ টেবিল চামচ;ভাজার তেল|মাশরুম মুছে শুকিয়ে নিন;ঘন ব্যাটারে মাখুন;সোনালি করে ভাজুন
Mushroom Pakora|মাশরুম পাকোড়া|0|10|12|E|3|মাশরুম ২০০ গ্রাম;বেসন ১কাপ;পেঁয়াজ ১টি;কাঁচামরিচ ২টি;লবণ ¾ চা চামচ;পানি ৪ টেবিল চামচ;ভাজার তেল|সব মিলিয়ে ঘন মিশ্রণ করুন;গরম তেলে অল্প অল্প করে দিন;মুচমুচে করে ভাজুন
Mushroom Bhaji|মাশরুম ভাজি|1|7|10|E|3|মাশরুম ৩০০ গ্রাম;পেঁয়াজ ২টি;কাঁচামরিচ ৩টি;হলুদ ¼ চা চামচ;তেল ২ টেবিল চামচ;লবণ ½ চা চামচ|পেঁয়াজ ও মরিচ ভাজুন;মাশরুম, হলুদ ও লবণ দিন;পানি শুকানো পর্যন্ত ভাজুন
Mushroom Chop|মাশরুম চপ|0|20|15|M|4|মাশরুম ২০০ গ্রাম;সেদ্ধ আলু ৩টি;বেসন ১কাপ;জিরা ১ চা চামচ;লবণ ১ চা চামচ;পানি ½কাপ;ভাজার তেল|মসলাদার পুর বানান;গোল করে গড়ুন;বেসনে ডুবিয়ে ভাজুন
KFC Style Fried Oyster Mushroom|ফ্রাইড অয়েস্টার মাশরুম, KFC স্টাইল|0|15|10|M|3|মাশরুম ২৫০ গ্রাম;ময়দা ১ কাপ;কর্নফ্লাওয়ার ¼ কাপ;ডিম ১টি;গোলমরিচ ½ চা চামচ;রসুন গুঁড়া ১ চা চামচ;লবণ ¾ চা চামচ;ভাজার তেল|শুকনো উপকরণ মেশান;মাশরুম ডিমে ডুবিয়ে ময়দায় জড়ান;মুচমুচে করে ভাজুন
Mushroom Bhuna|মাশরুম ভুনা|1|10|20|M|4|মাশরুম ৪০০ গ্রাম;পেঁয়াজ ২টি;সরিষার তেল ৩ টেবিল চামচ;আদা-রসুন বাটা ১ টেবিল চামচ;হলুদ ½ চা চামচ;মরিচ ১ চা চামচ;জিরা ১ চা চামচ;লবণ ১ চা চামচ|পেঁয়াজ ভাজুন;অল্প পানি দিয়ে মসলা কষান;মাশরুম দিয়ে তেল ভেসে ওঠা পর্যন্ত ভুনুন
Mushroom Bhorta|মাশরুম ভর্তা|1|5|10|E|3|মাশরুম ২৫০ গ্রাম;পেঁয়াজ ১টি;শুকনা মরিচ ৩টি;সরিষার তেল ১ টেবিল চামচ;লবণ ½ চা চামচ|মাশরুম পানি শুকানো পর্যন্ত রান্না করুন;মরিচ টেলে নিন;সব একসাথে মাখুন
Mushroom Shashlik|মাশরুম শাসলিক|2|20|10|M|4|মাশরুম ৩০০ গ্রাম;ক্যাপসিকাম ১টি;পেঁয়াজ ১টি;টক দই ৩ টেবিল চামচ;মরিচ গুঁড়া ১ চা চামচ;তেল ২ টেবিল চামচ;লবণ ½ চা চামচ|সব মসলায় মাখুন;কাঠিতে গাঁথুন;গ্রিল প্যানে উল্টেপাল্টে সেঁকুন
Mushroom Potato Jhol|মাশরুম ঝোল (আলু দিয়ে)|1|10|25|E|4|মাশরুম ৩০০ গ্রাম;আলু ২টি;পেঁয়াজ ১টি;আদা-রসুন বাটা ১ টেবিল চামচ;হলুদ ½ চা চামচ;জিরা ১ চা চামচ;তেল ৩ টেবিল চামচ;পানি ২ কাপ;লবণ ১ চা চামচ|পেঁয়াজ ও মসলা কষান;আলু দিয়ে ভাজুন;পানি দিয়ে সেদ্ধ করুন;মাশরুম দিয়ে আরও রাঁধুন
Mushroom Stir-Fry|মাশরুম স্টির-ফ্রাই|2|10|10|E|3|মাশরুম ৩০০ গ্রাম;রসুন ৪ কোয়া;আদা কুচি ১ চা চামচ;সয়া সস ১ টেবিল চামচ;তেল ২ টেবিল চামচ;পেঁয়াজ পাতা ২টি|কড়া আঁচে রসুন ও আদা ভাজুন;মাশরুম দিয়ে ভাজুন;সস ও পেঁয়াজ পাতা দিন
Mushroom Burger|মাশরুম বার্গার|2|15|15|M|4|মাশরুম ৩০০ গ্রাম;সেদ্ধ আলু ১টি;ব্রেডক্রাম্ব ½কাপ;লবণ ¾ চা চামচ;বান ৪টি;তেল ৩ টেবিল চামচ|কুচি মাশরুম শুকনো করে রাঁধুন;মিশিয়ে প্যাটি গড়ুন;ভেজে বানে ভরুন
Mushroom Pizza|মাশরুম পিৎজা|2|15|15|E|3|পিৎজা বেস ১টি;মাশরুম ১৫০ গ্রাম;টমেটো সস ৪ টেবিল চামচ;চিজ ১২০ গ্রাম;ক্যাপসিকাম ½টি|মাশরুম শুকনো করে ভাজুন;বেসে সাজান;২২০° সেলসিয়াসে বেক করুন
Mushroom Sandwich|মাশরুম স্যান্ডউইচ|2|10|8|E|2|পাউরুটি ৪ স্লাইস;মাশরুম ১৫০ গ্রাম;মাখন ১ টেবিল চামচ;চিজ ২ স্লাইস;গোলমরিচ ¼ চা চামচ;লবণ ¼ চা চামচ|মাশরুম ভেজে মসলা দিন;পাউরুটিতে ভরুন;সোনালি করে টোস্ট করুন
Chilli Mushroom|চিলি মাশরুম|2|15|10|M|3|মাশরুম ২৫০ গ্রাম;কর্নফ্লাওয়ার ৩ টেবিল চামচ;ক্যাপসিকাম ১টি;পেঁয়াজ ১টি;চিলি সস ২ টেবিল চামচ;সয়া সস ১ টেবিল চামচ;ভাজার তেল|মাশরুম কর্নফ্লাওয়ারে মেখে ভাজুন;সবজি ভাজুন;সস ও মাশরুম মেশান
Mushroom Noodles|মাশরুম নুডলস|2|10|12|E|3|নুডলস ২০০ গ্রাম;মাশরুম ২০০ গ্রাম;গাজর ১টি;সয়া সস ২ টেবিল চামচ;রসুন ৩কোয়া;তেল ২ টেবিল চামচ|নুডলস সেদ্ধ করুন;সবজি ভাজুন;সয়া সস দিয়ে মেশান
Mushroom Fried Rice|মাশরুম ফ্রাইড রাইস|3|10|10|E|3|ঠান্ডা ভাত ৩কাপ;মাশরুম ২০০ গ্রাম;ডিম ২টি;গাজর ১টি;সয়া সস ১½ টেবিল চামচ;তেল ২ টেবিল চামচ|ডিম ঝুরি করুন;সবজি ভাজুন;ভাত, সস ও ডিম মেশান
Mushroom Chicken Curry|মাশরুম চিকেন কারি|3|15|35|M|4|মুরগি ৫০০ গ্রাম;মাশরুম ২৫০ গ্রাম;পেঁয়াজ ২টি;আদা-রসুন বাটা ১½ টেবিল চামচ;কারি পাউডার ২ চা চামচ;তেল ৩ টেবিল চামচ;পানি ১কাপ;লবণ ১¼ চা চামচ|পেঁয়াজ ও বাটা ভাজুন;মসলা দিয়ে মুরগি কষান;পানি দিয়ে ২০ মিনিট ঢেকে রাখুন;মাশরুম দিয়ে মুরগি পুরোপুরি সেদ্ধ করুন
Mushroom Khichuri|মাশরুম খিচুড়ি|3|15|35|E|4|চাল ১½কাপ;মুগ ডাল ¾কাপ;মাশরুম ২৫০ গ্রাম;পেঁয়াজ ১টি;হলুদ ১ চা চামচ;ঘি ২ টেবিল চামচ;পানি ৫কাপ;লবণ ১½ চা চামচ|ডাল টেলে নিন;পেঁয়াজ ও মাশরুম ভাজুন;বাকি সব দিয়ে ঢেকে নরম করুন
Mushroom Polao|মাশরুম পোলাও|3|10|30|M|4|পোলাওয়ের চাল ২কাপ;মাশরুম ২৫০ গ্রাম;পেঁয়াজ ১টি;ঘি ৩ টেবিল চামচ;আস্ত গরম মসলা ১ চা চামচ;পানি ৩½কাপ;লবণ ১¼ চা চামচ|মসলা ও পেঁয়াজ ভাজুন;মাশরুম ও চাল দিন;পানি দিয়ে অল্প আঁচে ঢেকে রাখুন
Mushroom Pasta|মাশরুম পাস্তা|2|10|15|E|3|পাস্তা ২০০ গ্রাম;মাশরুম ২০০ গ্রাম;রসুন ৩ কোয়া;মাখন ১ টেবিল চামচ;দুধ ১ কাপ;চিজ ৫০ গ্রাম;লবণ ½ চা চামচ|পাস্তা সেদ্ধ করুন;রসুন ও মাশরুম ভাজুন;দুধ ও চিজ দিন;পাস্তা মেশান
Mushroom Ginger Tea|মাশরুম আদা চা|4|5|15|E|2|মাশরুম ৫০ গ্রাম;আদা ১ ইঞ্চি;পানি ৩কাপ;চা পাতা ১ চা চামচ;মধু ২ চা চামচ|মাশরুম ও আদা ১২ মিনিট ফুটান;চা পাতা দিন;ছেঁকে মধু মেশান
Mushroom Coffee|মাশরুম কফি|4|2|5|E|1|খাবার উপযোগী ওয়েস্টার মাশরুম গুঁড়া ½ চা চামচ;কফি ১ চা চামচ;দুধ ১কাপ;চিনি ১ চা চামচ|দুধে গুঁড়া ৫ মিনিট ফুটান;কফি ও চিনি মেশান
Mushroom Biscuit|মাশরুম বিস্কুট|5|20|20|M|6|ময়দা ২ কাপ;মাখন ১০০ গ্রাম;চিনি ½ কাপ;ডিম ১টি;খাবার উপযোগী মাশরুম গুঁড়া ১ টেবিল চামচ;বেকিং পাউডার ½ চা চামচ|মাখন ও চিনি ফেটান;সব মিশিয়ে খামির করুন;গোল আকার দিন;১৭০° সেলসিয়াসে বেক করুন
Mushroom Chowmein|মাশরুম চাওমিন|2|10|15|E|3|চাওমিন ২০০ গ্রাম;মাশরুম ২০০ গ্রাম;বাঁধাকপি ১ কাপ;গাজর ১টি;ডিম ১টি;সয়া সস ২ টেবিল চামচ;তেল ২ টেবিল চামচ|চাওমিন সেদ্ধ করুন;ডিম ঝুরি করুন;সবজি ও মাশরুম ভাজুন;সব মেশান
Mushroom BBQ|মাশরুম BBQ|6|30|20|M|4|মাশরুম ৪০০ গ্রাম;BBQ সস ৩ টেবিল চামচ;রসুন বাটা ১ চা চামচ;লেবুর রস ১ টেবিল চামচ;তেল ২ টেবিল চামচ;লবণ ½ চা চামচ|৩০ মিনিট মেরিনেট করুন;কাঠিতে গাঁথুন;বাদামি হওয়া পর্যন্ত গ্রিল করুন
Easy Roasted Oyster Mushroom|ইজি রোস্টেড অয়েস্টার মাশরুম|6|5|25|E|3|মাশরুম ৪০০ গ্রাম;অলিভ অয়েল ২ টেবিল চামচ;রসুন গুঁড়া ½ চা চামচ;গোলমরিচ ½ চা চামচ;লবণ ½ চা চামচ|ওভেন ২২০° সেলসিয়াসে গরম করুন;সব মেখে ট্রেতে ছড়িয়ে দিন;মাঝে একবার উল্টে সোনালি করুন
Garlic Butter Oyster Mushroom|গার্লিক বাটার মাশরুম|6|5|10|E|2|ওয়েস্টার মাশরুম ২৫০ গ্রাম;মাখন ২ টেবিল চামচ;রসুন ৪কোয়া;গোলমরিচ ½ চা চামচ;লবণ স্বাদমতো;ধনেপাতা ১ টেবিল চামচ;লেবুর রস ১ চা চামচ|মাশরুম পরিষ্কার করে ছিঁড়ে নিন;মাখনে রসুন ভাজুন;মাশরুম সোনালি করে ভাজুন;লবণ, গোলমরিচ, ধনেপাতা ও লেবু দিন
Mushroom Soup|মাশরুম স্যুপ|6|10|20|E|3|মাশরুম ২৫০ গ্রাম;পেঁয়াজ ১টি;মাখন ১ টেবিল চামচ;স্টক ৩কাপ;দুধ ½কাপ;লবণ ½ চা চামচ|পেঁয়াজ ও মাশরুম ভাজুন;স্টকে সেদ্ধ করুন;দুধ ও লবণ দিন
Mushroom Black Coffee|মাশরুম ব্ল্যাক কফি|4|2|5|E|1|খাবার উপযোগী মাশরুম গুঁড়া ½ চা চামচ;কফি ১ চা চামচ;পানি ১ কাপ;চিনি স্বাদমতো|পানিতে গুঁড়া ৫ মিনিট ফুটান;কফি ও চিনি মেশান
Oyster Mushroom Milk Tea|অয়েস্টার মাশরুমের দুধ চা|4|2|7|E|2|খাবার উপযোগী মাশরুম গুঁড়া ½ চা চামচ;পানি ১ কাপ;দুধ ১ কাপ;চা পাতা ২ চা চামচ;চিনি ২ চা চামচ|পানিতে গুঁড়া ফুটান;চা পাতা দিন;দুধ ও চিনি দিয়ে ফুটিয়ে ছেঁকে নিন`.split('\n').map(x=>x.split('|'));
const $=s=>document.querySelector(s),old=[...document.querySelectorAll('#track img')].map(i=>i.src);
[[26,0],[0,1],[5,2],[15,3]].forEach(([i,j])=>PHOTO[R[i][0]]||=old[j]);
const pic=r=>PHOTO[r[0]]?`<img class="im" src="${PHOTO[r[0]]}" alt="${r[0]}">`:art(r);
const ICON=['🍤','🧆','🥟','🥔','🔺','🍲','🥣','🌼','🥘','🫘','🍔','🍕','🥪','🌯','🍜','🍚','🍗','🍛','🍙','🫕','🫖','☕','🍋','🥐','🧁','🥖','🧄','🥣','🥗','🍳'];
function art(r){const i=R.indexOf(r);return `<div class="im" role="img" aria-label="${r[0]}" style="background:radial-gradient(circle,#fffaf0 0 30%,#D8C2A5 31% 36%,hsl(${i*47%360} 35% 62%) 37%);font-size:3.6rem">${ICON[i]}</div>`}
const lv=r=>r[5]=='E'?'সহজ':'মাঝারি',desc=r=>`ঘরোয়া ${r[1]}। প্রধান উপকরণ: ${r[7].split(';').slice(0,2).join(', ')}।`;
$('#fc').innerHTML='<option value="">All categories</option>'+C.map((c,i)=>`<option value="${i}">${c}</option>`).join('');
function draw(){const q=$('#fq').value.trim().toLowerCase(),c=$('#fc').value,d=$('#fd').value;$('#fl').innerHTML=R.map((r,i)=>(r[0]+r[1]).toLowerCase().includes(q)&&(!c||c==r[2])&&(!d||d==r[5])&&+r[3]+ +r[4]<=$('#ft').value?`<article>${pic(r)}<div class="t"><h3>${r[0]}</h3>${r[1]}<p>${desc(r)}<br><small>Prep ${r[3]} · Cook ${r[4]} min · ${lv(r)}</small></p><button data-i="${i}">View Full Recipe</button></div></article>`:'').join('')||'<p class="empty-recipes">No recipes match. Try another search or filter.</p>';const k=$('#resultsCount');if(k)k.textContent=$('#fl').querySelectorAll('article').length+' recipes found · '+R.length+' in collection'}
['fq','fc','ft','fd'].forEach(k=>$('#'+k).oninput=draw);
const P=$('#pop');
function show(i){const r=R[i];P.innerHTML=`<button data-a="x">Close</button>${pic(r)}<h2>${r[0]}</h2><h3>${r[1]}</h3><p>${desc(r)}</p><p>প্রস্তুতি ${r[3]} মিনিট · রান্না ${r[4]} মিনিট · মোট ${+r[3]+ +r[4]} মিনিট · পরিবেশন ${r[6]} জন · ${lv(r)}</p><p><a target="_blank" rel="noopener" href="${VIDEO[r[0]]||'https://www.youtube.com/results?search_query='+encodeURIComponent(r[0]+' recipe')}">▶ ${VIDEO[r[0]]?'Watch recipe video':'Find videos on YouTube'}</a></p><h3>উপকরণ</h3>${r[7].split(';').map(x=>`<label style="display:block"><input type="checkbox"> ${x}</label>`).join('')}<h3>রান্নার ধাপ</h3><ol>${r[8].split(';').map(x=>`<li>${x}।</li>`).join('')}</ol><p><b>টিপস:</b> ${TIP[r[2]]}</p><p><b>পরিবেশন:</b> টাটকা তৈরি করে পরিবেশন করুন।</p><p>আরও রেসিপি: ${R.map((x,j)=>x[2]==r[2]&&j!=i?`<button data-i="${j}">${x[0]}</button>`:'').join('')}</p><button data-a="p">Print Recipe</button><button data-a="s" data-n="${i}">Share Recipe</button><p role="status" id="st"></p>`;P.open||P.showModal();P.scrollTop=0}
document.addEventListener('click',e=>{const b=e.target.closest('#allr [data-i],#pop button,#track .rc,#recipes a.btn');if(!b)return;e.preventDefault();e.stopPropagation();
if(b.matches('#recipes a.btn'))return $('#allr').scrollIntoView();
if(b.matches('.rc'))return show(R.findIndex(r=>r[0]==b.querySelector('h3').textContent.replace('Oyster Mushrooms','Oyster Mushroom').replace('Spicy ','')));
const a=b.dataset.a;if(a=='x')return P.close();
if(a=='p'){try{print()}catch(x){}return $('#st').textContent='If no print window opens, use the artifact’s Export → PDF or your browser’s print.'}
if(a=='s'){const r=R[b.dataset.n];return navigator.clipboard.writeText(r[0]+'\n'+r[7].replace(/;/g,'\n')+'\n\n'+r[8].replace(/;/g,'\n')).then(()=>$('#st').textContent='Recipe copied.',()=>$('#st').textContent='Copy was blocked.')}
show(+b.dataset.i)},true);
draw();
})();
;

const $=s=>document.querySelector(s);
const S=[['images/image-36.jpg','Fresh Mushroom Harvest','Picked when the caps are fresh and firm.'],['images/image-37.jpg','Quality Selection','Each cluster is checked before packing.'],['images/image-38.jpg','Hygienic Packaging','Packed cleanly to protect freshness.'],['images/image-39.jpg','Delivered Fresh to Your Kitchen','Ready to cook and enjoy.']];
$('#steps').innerHTML=S.map((s,i)=>`<div class="step"><figure><img src="${s[0]}" alt=""><b>${i+1}</b></figure><h3>${s[1]}</h3><p>${s[2]}</p></div>`).join('');
const R=[['images/image-40.jpg','Garlic Butter Oyster Mushrooms','15 min · Easy'],['images/image-41.jpg','Crispy Mushroom Fry','20 min · Easy'],['images/image-42.jpg','Spicy Mushroom Bhuna','25 min · Medium'],['images/image-43.jpg','Mushroom Fried Rice','20 min · Easy']];
$('#track').innerHTML=R.map(r=>`<article class="rc"><figure><img src="${r[0]}" alt="${r[1]}"></figure><div><h3>${r[1]}</h3><small>◷ ${r[2]}</small></div></article>`).join('');
const fit=()=>{const w=document.documentElement.clientWidth,m=w>=700;document.documentElement.classList.toggle('mock',m);document.body.style.zoom=m?w/1024:1};fit();addEventListener('resize',fit);
$('#find').onclick=()=>$('#recipes').scrollIntoView();
const t=$('#track');function move(d){if(document.documentElement.classList.contains('mock')){d>0?t.append(t.firstElementChild):t.prepend(t.lastElementChild);t.animate([{transform:`translateX(${d*40}px)`,opacity:.5},{transform:'none',opacity:1}],400);return}const end=t.scrollWidth-t.clientWidth-5;if(d>0&&t.scrollLeft>=end)t.scrollTo({left:0,behavior:'smooth'});else t.scrollBy({left:d*(t.firstElementChild.offsetWidth+14),behavior:'smooth'})}
document.querySelectorAll('.arrow').forEach(b=>b.onclick=()=>move(+b.dataset.d));
let hold=false;t.parentNode.onpointerenter=()=>hold=true;t.parentNode.onpointerleave=()=>hold=false;
if(!matchMedia('(prefers-reduced-motion:reduce)').matches)setInterval(()=>{if(!hold&&!t.parentNode.contains(document.activeElement))move(1)},4000);
$('#menu').onclick=()=>$('#nv').classList.toggle('open');$('#nv').onclick=()=>$('#nv').classList.remove('open');
$('#news').onsubmit=e=>{e.preventDefault();$('#msg').textContent='This form is a preview. Your email was not saved.'};
addEventListener('scroll',()=>$('header').classList.toggle('up',scrollY>10));
for(let i=0;i<14;i++){const s=document.createElement('i');s.className='spore';s.style.cssText=`left:${i*7+3}%;animation-delay:${-i*.9}s`;$('#story').append(s)}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('wait');io.unobserve(e.target)}}));
document.querySelectorAll('.rv').forEach(el=>{if(el.getBoundingClientRect().top>innerHeight){el.classList.add('wait');io.observe(el)}});

;

(()=>{const q=s=>document.querySelector(s),M='250 g oyster mushrooms, torn';
const L=[
['Garlic Butter Oyster Mushrooms','15 min · Easy',[M,'2 tbsp butter','5 garlic cloves, chopped','Salt, black pepper, coriander leaves'],['Wipe the mushrooms clean and squeeze out extra water.','Melt the butter and cook the garlic on low heat for 1 minute.','Add the mushrooms and cook on high heat for 7–8 minutes until golden.','Season, add coriander and serve hot.']],
['Crispy Mushroom Fry','20 min · Easy',[M,'4 tbsp gram flour, 2 tbsp rice flour','½ tsp each chilli, turmeric and cumin powder','Salt, water, oil for frying'],['Make a thick batter with the flours, spices, salt and a little water.','Coat the mushrooms lightly.','Fry in hot oil in small batches for 4–5 minutes until crisp.','Drain and serve with sauce.']],
['Spicy Mushroom Bhuna','25 min · Medium',[M,'2 onions, sliced','1 tbsp ginger-garlic paste','1 tsp chilli, ½ tsp turmeric, 1 tsp cumin powder','3 tbsp mustard oil, salt, green chillies'],['Heat the oil and fry the onions until brown.','Add the paste and spices with a splash of water and cook for 3 minutes.','Add the mushrooms and salt, and cook until their water dries.','Stir on medium heat until the oil separates, then add green chillies.']],
['Mushroom Fried Rice','20 min · Easy',[M,'3 cups cooked, cooled rice','1 egg, ½ cup carrot and beans','1 tbsp soy sauce, 2 tbsp oil, salt'],['Scramble the egg in a little oil and set aside.','Cook the vegetables and mushrooms on high heat for 6 minutes.','Add the rice, soy sauce and salt and toss for 3 minutes.','Mix the egg back in.']],
['Mushroom Soup','25 min · Easy',[M,'1 onion, 3 garlic cloves','1 tbsp butter, 1 tbsp flour','2 cups water or stock, 1 cup milk','Salt, black pepper'],['Cook the onion, garlic and mushrooms in butter for 7 minutes.','Stir in the flour for 1 minute.','Add water and simmer for 10 minutes.','Add milk, season and warm without boiling hard.']],
['Mushroom Omelette','10 min · Easy',['80 g oyster mushrooms, chopped','2 eggs','1 small onion, 1 green chilli','Salt, 1 tbsp oil'],['Fry the mushrooms for 4 minutes until their water dries.','Beat the eggs with onion, chilli and salt.','Pour over the mushrooms and cook both sides until set.']],
['Mushroom Pakora','25 min · Easy',[M,'½ cup gram flour','1 onion, 2 green chillies, coriander leaves','½ tsp cumin, salt, oil for frying'],['Mix everything except the oil, adding only a little water.','Drop small spoonfuls into hot oil.','Fry on medium heat for 5–6 minutes until brown and cooked through.']],
['Mushroom Chicken Curry','45 min · Medium',[M,'500 g chicken','2 onions, 1 tbsp ginger-garlic paste','Curry spices, salt, 3 tbsp oil'],['Fry the onions, then cook the paste and spices.','Add the chicken and salt and cook for 15 minutes.','Add the mushrooms and 1 cup water.','Cover and simmer for 20 minutes until the chicken is fully cooked.']]];
const d=q('#rd'),b=q('#rbody'),show=()=>{if(!d.open)d.showModal();d.scrollTop=0};
function one(i){const r=L[i];b.innerHTML=`<h2>${r[0]}</h2><p>◷ ${r[1]} · Serves 2–3</p><h3>Ingredients</h3><ul>${r[2].map(x=>`<li>${x}</li>`).join('')}</ul><h3>Method</h3><ol>${r[3].map(x=>`<li>${x}</li>`).join('')}</ol>`;show()}
function all(){b.innerHTML='<h2>All recipes</h2>'+L.map((r,i)=>`<button class="row rl" data-i="${i}"><span>${r[0]}</span><small>${r[1]}</small></button>`).join('');show()}
b.onclick=e=>{const x=e.target.closest('.rl');if(x)one(+x.dataset.i)};
q('#rclose').onclick=()=>d.close();
document.querySelectorAll('.rc').forEach(c=>{const i=L.findIndex(r=>r[0]===c.querySelector('h3').textContent);c.tabIndex=0;c.setAttribute('role','button');c.style.cursor='pointer';c.onclick=()=>one(i);c.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();one(i)}}});
const e=q('#recipes a.btn');e.onclick=v=>{v.preventDefault();all()};
})();

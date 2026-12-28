const TEL='51900434897',$=s=>document.querySelector(s),wa=t=>`https://wa.me/${TEL}?text=${encodeURIComponent(t)}`;
const C={Premium:5.5,Especiales:4.5,'Clásicas':3.5,'Rollo de canela':4};
const pr=p=>['maracuya','lucuma'].includes(p.i)?6:C[p.c];
const P=`Premium|maracuya|Cheesecake Maracuyá|Crema de queso y maracuyá
Premium|lucuma|Cheesecake Lúcuma|Chocolate, crema y lúcuma
Premium|chanti|ChantiFresa|Chantilly y fresa fresca
Premium|limon|Pie de Limón|Merengue flameado y limón
Premium|manzana|Pie de Manzana|Manzana y toque de canela
Premium|oreo|Oreo|Galleta y crema
Premium|princesa|Princesa|Cobertura blanca, chocolate y dulzura
Premium|carita|Carita Feliz|Glaseado amarillo y sonrisa de chocolate
Premium|bavaria|Choco Pastelera|Rellena y nevada con azúcar
Especiales|sublime|La Sublime|Chocolate con trozos crocantes
Clásicas|albina|La Albina|Glaseado blanco y líneas de chocolate
Clásicas|zamba|La Zamba|Chocolate y grageas
Rollo de canela|rollo|Rollo de Canela|Canela con glaseado`.split('\n').map(l=>{const[c,i,n,d]=l.split('|');return{c,i,n,d}});
const S=v=>`S/ ${v.toFixed(2)}`;
const tabs=f=>$('#tabs').innerHTML=['Todas',...Object.keys(C)].map(c=>`<button class="btn ${c===f?'':'l'}" data-c="${c}">${c}</button>`).join('');
const ficha=(p,pie)=>`<article class="p"><img src="img/${p.i}.webp" alt="${p.n}" loading="lazy"><h3>${p.n}</h3><p>${p.d}<br><b>${S(pr(p))}</b></p>${pie}</article>`;

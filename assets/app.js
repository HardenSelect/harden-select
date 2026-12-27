(function(){
 const data=window.HARDEN_SELECT;
 const amazon=(query)=>`https://www.amazon.com/s?k=${encodeURIComponent(query)}&tag=${encodeURIComponent(data.associateTag)}`;
 const catGrid=document.getElementById('categoryGrid');
 if(catGrid){catGrid.innerHTML=data.categories.map(c=>`<a class="category-card" href="category.html?cat=${c.slug}"><div class="category-icon">${c.icon}</div><h3>${c.name}</h3><span>${c.sub} →</span></a>`).join('');}
 const featured=document.getElementById('featuredProducts');
 if(featured){featured.innerHTML=data.products.filter(p=>p.featured).slice(0,8).map(card).join('');}
 const catalog=document.getElementById('catalogGrid');
 if(catalog){
   const params=new URLSearchParams(location.search); const slug=params.get('cat');
   const isMikes=slug==='mikes-picks'; const list=isMikes?data.products.filter(p=>p.featured):data.products.filter(p=>!slug||p.category===slug);
   const cat=data.categories.find(c=>c.slug===slug); const title=document.getElementById('catalogTitle'); const kicker=document.getElementById('catalogKicker');
   if(title) title.textContent=isMikes?'Mike’s Picks + Harden Select Finds':(cat?cat.name:'All Picks');
   if(kicker) kicker.textContent=isMikes?'Personally recommended products plus useful curated finds while the collection grows.':(cat?`Selected ${cat.name.toLowerCase()} products worth a closer look.`:'Browse everything currently selected.');
   catalog.innerHTML=list.map(card).join('');
 }
 function card(p){const url=p.affiliateUrl||amazon(p.query);const badge=p.personal?'<div class="personal-badge">Personally Recommended</div>':'';return `<article class="product-card"><div class="product-art">${p.icon}</div>${badge}<div class="category">${categoryName(p.category)}</div><h3>${p.name}</h3><p>${p.summary}</p><a class="amazon-btn" href="${url}" target="_blank" rel="sponsored nofollow noopener">View on Amazon ↗</a></article>`}
 function categoryName(slug){const c=data.categories.find(x=>x.slug===slug);return c?c.name:'Harden Select';}
 const menu=document.querySelector('.menu-btn'), nav=document.querySelector('.nav'); if(menu&&nav){menu.addEventListener('click',()=>{nav.classList.toggle('open');menu.setAttribute('aria-expanded',nav.classList.contains('open'));});}
 const year=document.getElementById('year'); if(year)year.textContent=new Date().getFullYear();
})();

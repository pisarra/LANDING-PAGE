const $=s=>document.querySelector(s);
const categories=['Decor & Gifts','Pet & Animal','Home & Living','Kids & Baby','Personalized'];
const photos=['bouquet','chick','mat','shoes','letter'];
const products=[
 ['Vintage Botanical Coaster Set','coaster',2,599,'100% Pure Natural Cotton','Handmade'],
 ['Cozy Bear Ears Baby Beanie','beanie',3,349,'Ultra-soft hypoallergenic yarn','New arrival'],
 ['Handmade R Monogram Keychain','key',4,249,'Soft cotton with a gold-tone clasp','Customizable'],
 ['Pocket Bamboo Panda','panda',1,499,'Soft cotton chenille yarn','Top rated'],
 ['Crochet Flower Bouquet','bouquet',0,null,'Sunflower, tulips and daisy','Handmade'],
 ['Daisy Chick Keychain','chick',1,null,'Amigurumi with a daisy detail','Handmade'],
 ['Peacock Crochet Mat','mat',2,null,'A scalloped botanical motif','Handmade'],
 ['Coral Baby Booties','shoes',3,null,'A matching pair in coral cotton','Handmade'],
 ['Crochet Letter S','letter',4,null,'A freestanding yarn monogram','Personalized']
];
const features=[['love','Handmade With Love','Each piece is carefully handcrafted.'],['sprout','Premium Quality Yarn','Soft, durable and skin-friendly for everyday use.'],['star','Perfect for Gifting','Thoughtful handmade gifts for your loved ones.'],['leaf','Made Sustainably','Eco-friendly yarns and mindful packaging.']];
const values=[['palette','Unique Designs','Thoughtful patterns made to stand out.'],['custom','Custom & Personalised','Custom-made with love, just for you.'],['shop','Small Business','Proudly made in India by passionate creators.'],['leaf','Sustainable','Eco-friendly yarns and mindful packaging.'],['love','Made With Care','Every stitch is a step towards perfection.']];
function featuresHTML(arr){return arr.map(([pic,title,body])=>'<article><img class="icon" src="img/'+pic+'.webp" alt=""><div><h3>'+title+'</h3><p>'+body+'</p></div></article>').join('')}
$('#benefits').innerHTML=featuresHTML(features);$('#reasons').innerHTML=featuresHTML(values);
$('#catgrid').innerHTML=categories.map((c,i)=>'<button class="cat" data-cat="'+i+'"><img src="img/'+photos[i]+'.webp" alt=""><span>'+c+'</span></button>').join('');
$('#footcats').innerHTML=categories.map((c,i)=>'<button data-cat="'+i+'">'+c+'</button>').join('');
const img=i=>'<img src="img/'+products[i][1]+'.webp" alt="'+products[i][0]+'">';
const money=n=>'₹'+n;
$('#cards').innerHTML=products.slice(0,4).map(([name,,c,price,desc,tag],i)=>'<article class="card"><button data-product="'+i+'" aria-label="View '+name+'">'+img(i)+'</button><span class="badge">'+tag+'</span><div class="details"><small>'+categories[c]+'</small><h3>'+name+'</h3><p>'+desc+'</p><div class="price"><b>'+money(price)+'</b><button class="add" data-add="'+i+'">Cart</button></div></div></article>').join('');
let cart=JSON.parse(localStorage.getItem('cozy-cart')||'{}'),saved=JSON.parse(localStorage.getItem('cozy-saved')||'[]');
const dialog=$('dialog'),panel=$('#panel');
function persist(){localStorage.setItem('cozy-cart',JSON.stringify(cart));localStorage.setItem('cozy-saved',JSON.stringify(saved));$('#count').textContent=Object.values(cart).reduce((a,b)=>a+b,0)||''}persist();
function show(title,html){panel.innerHTML='<h2>'+title+'</h2>'+html;if(!dialog.open)dialog.showModal()}
function list(ids){return ids.map(i=>'<div class="item">'+img(i)+'<b>'+products[i][0]+'</b><button data-product="'+i+'">View</button></div>').join('')||'<p>No pieces here yet.</p>'}
function detail(i){let [name,,c,price,desc]=products[i];show(name,'<div class="detailpic">'+img(i).replace('<img','<img class="detailpic"')+'</div><small>'+categories[c]+'</small><p>'+desc+'</p><div class="actions">'+(price?'<button data-add="'+i+'">Add to bag · '+money(price)+'</button>':'<a class="linkbtn" href="mailto:cozyloops.crochet@gmail.com?subject='+encodeURIComponent(name)+'">Ask about this piece</a>')+'<button data-save="'+i+'">'+(saved.includes(i)?'Remove favorite':'Save favorite')+'</button></div>')}
function openPanel(key){
 if(key==='cart'){let ids=Object.keys(cart);show('Shopping bag',ids.length?ids.map(i=>'<div class="item">'+img(i)+'<div><b>'+products[i][0]+'</b><p>'+money(products[i][3])+' × '+cart[i]+'</p></div><button data-minus="'+i+'" aria-label="Remove one">−</button><button data-add="'+i+'" aria-label="Add one">+</button></div>').join('')+'<b>Subtotal · '+money(ids.reduce((s,i)=>s+products[i][3]*cart[i],0))+'</b><p style="margin-top:16px">Contact the studio to confirm availability and arrange your order.</p><a class="linkbtn" style="display:inline-block;margin-top:10px" href="mailto:cozyloops.crochet@gmail.com?subject=Order%20inquiry&body='+encodeURIComponent(ids.map(i=>cart[i]+' × '+products[i][0]).join('\n'))+'">Email order inquiry</a>':'<p>Your bag is empty.</p>');return}
 if(key==='search'){show('Search the collection','<input id="query" placeholder="Search by name or category" aria-label="Search"><div id="results"></div>');const update=()=>{$('#results').innerHTML=list(products.map((_,i)=>i).filter(i=>(products[i][0]+' '+categories[products[i][2]]).toLowerCase().includes($('#query').value.trim().toLowerCase())))};$('#query').oninput=update;update();$('#query').focus();return}
 if(key==='saved')show('Your favorites',list(saved));
 if(key==='all')show('Shop the collection',list(products.map((_,i)=>i)));
 if(key==='menu')show('Menu',Array.from(document.querySelectorAll('nav a')).map(a=>'<p><a class="mobilelink" href="'+a.hash+'">'+a.textContent+'</a></p>').join(''));
 if(key==='story')show('Our story','<p>From the first loop to the final stitch, our studio makes crochet keepsakes by hand in India. We work with soft yarns, botanical motifs and small details that give each piece its character.</p>');
 if(key==='help')show('FAQs & support','<h3>How can I order?</h3><p>Add pieces to your bag and send your selection to the studio by email.</p><h3>Can I personalize a piece?</h3><p>Explore the Personalized category and ask the studio about letters and yarn colors.</p>');
}
document.addEventListener('click',e=>{if(e.target===dialog||e.target.closest('.close,.mobilelink')){dialog.close();return}let b=e.target.closest('button');if(!b)return;let d=b.dataset;if(d.panel)openPanel(d.panel);if(d.cat!==undefined)show(categories[d.cat],list(products.map((_,i)=>i).filter(i=>products[i][2]===+d.cat)));if(d.product!==undefined)detail(+d.product);if(d.add!==undefined){cart[d.add]=(cart[d.add]||0)+1;persist();openPanel('cart')}if(d.minus!==undefined){if(--cart[d.minus]<=0)delete cart[d.minus];persist();openPanel('cart')}if(d.save!==undefined){let i=+d.save;saved=saved.includes(i)?saved.filter(n=>n!==i):[...saved,i];persist();detail(i)}});
$('form').onsubmit=e=>{e.preventDefault();const email=$('form input').value;const a=document.createElement('a');a.href='mailto:cozyloops.crochet@gmail.com?subject=Newsletter%20signup&body='+encodeURIComponent('Please subscribe '+email+' to the CozyLoops newsletter.');a.click();$('output').textContent='Send the email to request your subscription.'};


var WA = "5542999999999";
var CATS = [
  {id:"todos", name:"Todos", img:"legumes.jpg", sub:"ver tudo"},
  {id:"alimentos", name:"Alimentos Orgânicos", img:"hero.jpg", sub:"horta e despensa"},
  {id:"bebidas", name:"Bebidas", img:"cha.jpg", sub:"chás e infusões"},
  {id:"cuidados", name:"Cuidados Pessoais", img:"aloe.jpg", sub:"pele e corpo"},
  {id:"saude", name:"Saúde e Bem-Estar", img:"mel.webp", sub:"energia natural"}
];
var PRODUCTS = [
  {id:1,name:"Cúrcuma Orgânica em Pó",cat:"saude",price:24.9,old:32.9,unit:"pote 200 g",img:"curcuma.webp",tag:"-24%",rating:"4,9 (312)",desc:"Cúrcuma pura moída na pedra, rica em curcumina. Perfeita para temperar, fazer golden milk e dar cor e saúde aos seus pratos.",benefits:["🌱 100% orgânica e certificada","💪 Ação anti-inflamatória natural","🍳 Ideal para temperos e chás"]},
  {id:2,name:"Mel Orgânico Puro",cat:"alimentos",price:39.9,old:47.9,unit:"pote 500 g",img:"mel.webp",tag:"Mais vendido",rating:"5,0 (528)",desc:"Mel cru, não filtrado e colhido de apiários parceiros dos Campos Gerais. Doçura natural com todo o sabor das flores silvestres.",benefits:["🍯 Cru e não pasteurizado","🐝 Apiários locais parceiros","☕ Adoça sem açúcar refinado"]},
  {id:3,name:"Quinoa Orgânica em Grãos",cat:"alimentos",price:28.9,old:0,unit:"pacote 500 g",img:"quinoa.webp",tag:"",rating:"4,8 (204)",desc:"Grão ancestral completo em proteínas e fibras. Cozinha em 15 minutos e combina com saladas, sopas e bowls.",benefits:["🌾 Sem glúten naturalmente","💪 Proteína completa","⏱️ Pronta em 15 minutos"]},
  {id:4,name:"Gel de Aloe Vera Puro",cat:"cuidados",price:34.9,old:42.9,unit:"pote 250 ml",img:"aloe.jpg",tag:"Novo",rating:"4,9 (167)",desc:"Gel refrescante de babosa para hidratar, acalmar pós-sol e cuidar da pele e dos cabelos, sem perfume e sem corantes.",benefits:["🌵 99% aloe vera puro","☀️ Acalma o pós-sol","🧴 Para pele e cabelos"]},
  {id:5,name:"Chá Verde Orgânico",cat:"bebidas",price:22.9,old:27.9,unit:"caixa 40 sachês",img:"cha.jpg",tag:"-18%",rating:"4,8 (391)",desc:"Folhas selecionadas de chá verde para um ritual leve e cheio de antioxidantes, quente ou gelado com limão.",benefits:["🍵 Rico em antioxidantes","⚡ Energia sem agitação","❄️ Delicioso gelado também"]},
  {id:6,name:"Mix de Castanhas Premium",cat:"saude",price:44.9,old:0,unit:"pacote 400 g",img:"castanhas.jpg",tag:"",rating:"4,9 (256)",desc:"Castanha-do-pará, amêndoas, nozes e castanha de caju torradas levemente, sem sal. O lanche perfeito para qualquer hora.",benefits:["🥜 Gorduras boas e selênio","🚫 Sem sal e sem conservantes","🎒 Lanche prático do dia a dia"]},
  {id:7,name:"Azeite de Oliva Extravirgem",cat:"alimentos",price:49.9,old:59.9,unit:"garrafa 500 ml",img:"azeite.jpg",tag:"Premium",rating:"4,9 (143)",desc:"Primeira prensagem a frio, acidez baixíssima e sabor frutado que transforma saladas, pães e grelhados.",benefits:["🫒 Prensagem a frio","🏺 Acidez máxima de 0,3%","🥗 Finaliza qualquer prato"]},
  {id:8,name:"Granola Artesanal com Frutas",cat:"alimentos",price:29.9,old:0,unit:"pacote 450 g",img:"granola.webp",tag:"",rating:"4,8 (318)",desc:"Aveia, mel, castanhas e frutas vermelhas desidratadas, assada em pequenos lotes para ficar crocante de verdade.",benefits:["🍓 Frutas vermelhas de verdade","🍯 Adoçada com mel orgânico","🥣 Perfeita com iogurte e açaí"]},
  {id:9,name:"Óleo de Coco Extravirgem",cat:"cuidados",price:36.9,old:44.9,unit:"pote 500 ml",img:"coco.webp",tag:"-18%",rating:"4,9 (274)",desc:"Prensado a frio a partir da polpa fresca do coco. Use na cozinha, nos cabelos e na pele — um pote, mil usos.",benefits:["🥥 Prensado a frio","🍳 Cozinha e beleza","💆 Hidratação profunda"]},
  {id:10,name:"Sabonete Natural de Ervas",cat:"cuidados",price:18.9,old:0,unit:"barra 110 g",img:"sabonete.jpg",tag:"Artesanal",rating:"4,9 (189)",desc:"Feito à mão com óleos vegetais, alecrim e lavanda. Limpeza suave, espuma cremosa e zero plástico.",benefits:["🌿 Alecrim e lavanda","♻️ Sem embalagem plástica","🫧 Espuma cremosa e suave"]},
  {id:11,name:"Cesta de Legumes da Horta",cat:"alimentos",price:89.9,old:109.9,unit:"cesta aprox. 6 kg",img:"hero.jpg",tag:"Colhido hoje",rating:"5,0 (642)",desc:"A seleção da semana direto dos produtores locais: folhas, legumes e temperos fresquinhos, colhidos na manhã da entrega.",benefits:["🥕 Colheita do dia","🤝 Direto do produtor local","🧺 Cesta retornável"]},
  {id:12,name:"Cesta Completa da Estação",cat:"saude",price:129.9,old:149.9,unit:"cesta aprox. 10 kg",img:"legumes.jpg",tag:"Família",rating:"4,9 (407)",desc:"Legumes, verduras, frutas da estação e temperos para a semana inteira da família, com receita da semana de presente.",benefits:["🍅 Variedade da estação","👨‍👩‍👧 Para a família toda","📖 Receita da semana inclusa"]}
];
var state = {cat:"todos", search:"", sort:"relevancia", cart:{}, coupon:false, modalId:null, modalQty:1};
function money(v){return v.toLocaleString("pt-BR",{style:"currency",currency:"BRL"})}
function $(id){return document.getElementById(id)}
function catName(id){for(var i=0;i<CATS.length;i++) if(CATS[i].id===id) return CATS[i].name; return id}
function toast(msg){var t=$("toast");t.textContent=msg;t.classList.add("show");clearTimeout(t._h);t._h=setTimeout(function(){t.classList.remove("show")},2600)}

/* marquee */
(function(){
  var items=["🌱 100% ORGÂNICO","🚚 ENTREGA NO MESMO DIA","🤝 PRODUTOR LOCAL","♻️ EMBALAGEM COMPOSTÁVEL","🍯 SEM AGROTÓXICOS","💚 FEITO EM PONTA GROSSA"];
  var html="";for(var r=0;r<2;r++) items.forEach(function(i){html+="<span>"+i+"</span>"});
  $("marquee").innerHTML=html;
})();

/* categorias + filtros */
function renderCats(){
  $("cats").innerHTML = CATS.map(function(c){
    return '<button class="cat'+(state.cat===c.id?" active":"")+'" data-cat="'+c.id+'"><span class="ring"><img src="'+c.img+'" alt="'+c.name+'"></span><b>'+c.name+'</b><span>'+c.sub+'</span></button>';
  }).join("");
  $("filters").innerHTML = CATS.map(function(c){
    return '<button class="chip'+(state.cat===c.id?" active":"")+'" data-cat="'+c.id+'">'+c.name+'</button>';
  }).join("");
  document.querySelectorAll("[data-cat]").forEach(function(b){
    b.onclick=function(){state.cat=b.getAttribute("data-cat");renderCats();renderGrid();
      if(b.classList.contains("cat")) document.getElementById("loja").scrollIntoView({behavior:"smooth"});};
  });
}

/* grade de produtos */
function visibleProducts(){
  var list = PRODUCTS.filter(function(p){
    var okCat = state.cat==="todos" || p.cat===state.cat;
    var okSearch = (p.name+" "+p.desc+" "+catName(p.cat)).toLowerCase().indexOf(state.search.toLowerCase())>-1;
    return okCat && okSearch;
  });
  if(state.sort==="menor") list.sort(function(a,b){return a.price-b.price});
  if(state.sort==="maior") list.sort(function(a,b){return b.price-a.price});
  if(state.sort==="nome") list.sort(function(a,b){return a.name.localeCompare(b.name)});
  return list;
}
function renderGrid(){
  var list = visibleProducts();
  if(!list.length){
    $("grid").innerHTML='<div class="empty"><div class="big">🌱</div><h3 style="color:var(--deep);font-size:1.5rem;margin:10px 0">Nada por aqui ainda</h3><p>Não encontramos produtos para essa busca. Tente outra palavra ou categoria.</p></div>';
    return;
  }
  $("grid").innerHTML = list.map(function(p){
    return '<article class="card">'
      +'<div class="ph" data-open="'+p.id+'"><img src="'+p.img+'" alt="'+p.name+'" loading="lazy">'
      +(p.tag?'<span class="tag'+(p.tag.indexOf("-")===0?"":" green")+'">'+p.tag+'</span>':"")+'</div>'
      +'<div class="body"><span class="cat-name">'+catName(p.cat)+'</span>'
      +'<h3 data-open="'+p.id+'">'+p.name+'</h3>'
      +'<div class="stars">★★★★★ <span>'+p.rating+'</span></div>'
      +'<p class="desc">'+p.desc+'</p>'
      +'<div class="price-row"><span class="price">'+money(p.price)+'</span>'
      +(p.old?'<span class="old">'+money(p.old)+'</span>':"")+'</div>'
      +'<span class="unit">'+p.unit+'</span>'
      +'<div class="actions"><button class="add" data-add="'+p.id+'">Adicionar 🛒</button>'
      +'<button class="details" data-open="'+p.id+'">Detalhes</button></div>'
      +'</div></article>';
  }).join("");
  document.querySelectorAll("[data-add]").forEach(function(b){b.onclick=function(){addToCart(+b.getAttribute("data-add"),1)}});
  document.querySelectorAll("[data-open]").forEach(function(b){b.onclick=function(){openModal(+b.getAttribute("data-open"))}});
}
$("search").addEventListener("input",function(){state.search=this.value;renderGrid()});
$("sort").addEventListener("change",function(){state.sort=this.value;renderGrid()});

/* modal */
function openModal(id){
  var p = PRODUCTS.filter(function(x){return x.id===id})[0]; if(!p) return;
  state.modalId=id; state.modalQty=1; $("mQty").textContent="1";
  $("mImg").src=p.img; $("mImg").alt=p.name;
  $("mCat").textContent=catName(p.cat); $("mName").textContent=p.name;
  $("mStars").innerHTML='★★★★★ <span>'+p.rating+' avaliações</span>';
  $("mDesc").textContent=p.desc;
  $("mBenefits").innerHTML=p.benefits.map(function(b){return "<li>"+b+"</li>"}).join("");
  $("mPrice").textContent=money(p.price);
  $("mOld").textContent=p.old?money(p.old):"";
  $("mUnit").textContent="· "+p.unit;
  $("overlay").classList.add("open"); $("modal").classList.add("open");
}
function closeModal(){$("overlay").classList.remove("open");$("modal").classList.remove("open")}
$("closeModal").onclick=closeModal;
$("overlay").onclick=function(){closeModal();closeCart()};
$("mMinus").onclick=function(){state.modalQty=Math.max(1,state.modalQty-1);$("mQty").textContent=state.modalQty};
$("mPlus").onclick=function(){state.modalQty=Math.min(99,state.modalQty+1);$("mQty").textContent=state.modalQty};
$("mAdd").onclick=function(){addToCart(state.modalId,state.modalQty);closeModal();openCart()};

/* carrinho */
function cartEntries(){
  return Object.keys(state.cart).map(function(k){
    var item=state.cart[k]; return {key:k,name:item.name,price:item.price,img:item.img,qty:item.qty};
  });
}
function addToCart(id,qty){
  var p=PRODUCTS.filter(function(x){return x.id===id})[0]; if(!p) return;
  if(!state.cart[id]) state.cart[id]={name:p.name,price:p.price,img:p.img,qty:0};
  state.cart[id].qty+=qty; renderCart();
  toast("🧺 "+p.name+" entrou no carrinho!");
}
function addCustom(key,name,price,img){
  if(!state.cart[key]) state.cart[key]={name:name,price:price,img:img,qty:0};
  state.cart[key].qty+=1; renderCart(); toast("🧺 "+name+" entrou no carrinho!");
}
function totals(){
  var sub=0,count=0;
  cartEntries().forEach(function(i){sub+=i.price*i.qty;count+=i.qty});
  var discount=state.coupon?sub*0.10:0;
  var freight=(sub===0||sub-discount>=150)?0:12.9;
  return {sub:sub,count:count,discount:discount,freight:freight,total:sub-discount+freight};
}
function renderCart(){
  var t=totals();
  $("cartCount").textContent=t.count;
  var missing=Math.max(0,150-(t.sub-t.discount));
  var pct=Math.min(100,((t.sub-t.discount)/150)*100);
  $("freebar").innerHTML = t.sub===0
    ? "🚚 Frete grátis em pedidos acima de <b>R$ 150</b>"
    : (missing>0 ? "Faltam <b>"+money(missing)+"</b> para o frete grátis 🚚" : "🎉 Você ganhou <b>frete grátis!</b>")
      +'<div class="bar"><i style="width:'+pct+'%"></i></div>';
  var entries=cartEntries();
  if(!entries.length){
    $("cartItems").innerHTML='<div class="cart-empty"><div class="big">🧺</div>Sua cesta está vazia.<br>Que tal começar pelos mais vendidos?</div>';
  }else{
    $("cartItems").innerHTML=entries.map(function(i){
      return '<div class="cart-item"><img src="'+i.img+'" alt="'+i.name+'"><div style="flex:1">'
        +'<h4>'+i.name+'</h4><span class="ci-price">'+money(i.price*i.qty)+'</span>'
        +' <span style="color:var(--muted);font-size:.85rem">('+money(i.price)+' un.)</span><br>'
        +'<span class="qty"><button data-dec="'+i.key+'" aria-label="Diminuir">−</button><b>'+i.qty+'</b><button data-inc="'+i.key+'" aria-label="Aumentar">+</button></span>'
        +'<br><button class="remove" data-rem="'+i.key+'">Remover</button></div></div>';
    }).join("");
    document.querySelectorAll("[data-inc]").forEach(function(b){b.onclick=function(){state.cart[b.getAttribute("data-inc")].qty++;renderCart()}});
    document.querySelectorAll("[data-dec]").forEach(function(b){b.onclick=function(){var k=b.getAttribute("data-dec");state.cart[k].qty--;if(state.cart[k].qty<=0)delete state.cart[k];renderCart()}});
    document.querySelectorAll("[data-rem]").forEach(function(b){b.onclick=function(){delete state.cart[b.getAttribute("data-rem")];renderCart()}});
  }
  $("totals").innerHTML=
    '<div><span>Subtotal</span><span>'+money(t.sub)+'</span></div>'
    +(t.discount?'<div style="color:var(--green)"><span>Cupom PURE10 (−10%)</span><span>−'+money(t.discount)+'</span></div>':"")
    +'<div><span>Entrega</span><span>'+(t.freight===0?(t.sub?"Grátis 🎉":"—"):money(t.freight))+'</span></div>'
    +'<div class="grand"><span>Total</span><span>'+money(t.total)+'</span></div>';
}
function openCart(){$("drawer").classList.add("open");$("overlay").classList.add("open")}
function closeCart(){$("drawer").classList.remove("open");if(!$("modal").classList.contains("open"))$("overlay").classList.remove("open")}
$("openCart").onclick=openCart;
$("closeCart").onclick=closeCart;
$("applyCoupon").onclick=function(){
  var code=$("coupon").value.trim().toUpperCase();
  if(code==="PURE10"){state.coupon=true;toast("🎉 Cupom PURE10 aplicado: 10% OFF!")}
  else{state.coupon=false;toast("Cupom não encontrado. Tente PURE10 🌿")}
  renderCart();
};
$("checkoutBtn").onclick=function(){
  var t=totals();
  if(t.count===0){toast("Sua cesta está vazia 🧺 Adicione um produto primeiro.");return}
  var fields=$("checkoutFields");
  if(!fields.classList.contains("show")){
    fields.classList.add("show");
    this.textContent="Enviar pedido pelo WhatsApp 💬";
    $("ckName").focus(); return;
  }
  var name=$("ckName").value.trim(), addr=$("ckAddress").value.trim(), pay=$("ckPay").value;
  if(!name||!addr){toast("Preencha seu nome e o endereço de entrega 📍");return}
  var lines=["Olá, PureVita! 🌿 Quero fazer um pedido:",""];
  cartEntries().forEach(function(i){lines.push("• "+i.qty+"x "+i.name+" — "+money(i.price*i.qty))});
  lines.push("");
  lines.push("Subtotal: "+money(t.sub));
  if(t.discount) lines.push("Cupom PURE10: −"+money(t.discount));
  lines.push("Entrega: "+(t.freight===0?"Grátis":money(t.freight)));
  lines.push("*Total: "+money(t.total)+"*");
  lines.push(""); lines.push("Nome: "+name); lines.push("Endereço: "+addr); lines.push("Pagamento: "+pay);
  window.open("https://wa.me/"+WA+"?text="+encodeURIComponent(lines.join("\n")),"_blank");
};

/* clube da cesta */
var plan={size:"Cesta Média (8 kg)",price:99.9,freq:"semanal",extras:{}};
function renderPlan(){
  var extraTotal=0,names=[];
  Object.keys(plan.extras).forEach(function(k){extraTotal+=plan.extras[k].price;names.push(plan.extras[k].name)});
  var total=plan.price+extraTotal;
  $("planPrice").textContent=money(total);
  $("planDesc").textContent="por entrega · "+plan.freq+(names.length?" · com "+names.join(", "):"")+" · frete grátis no clube";
  return total;
}
document.querySelectorAll("#planSize .opt").forEach(function(b){
  b.onclick=function(){
    document.querySelectorAll("#planSize .opt").forEach(function(x){x.classList.remove("active")});
    b.classList.add("active"); plan.price=+b.getAttribute("data-price"); plan.size=b.getAttribute("data-name"); renderPlan();
  };
});
document.querySelectorAll("#planFreq .opt").forEach(function(b){
  b.onclick=function(){
    document.querySelectorAll("#planFreq .opt").forEach(function(x){x.classList.remove("active")});
    b.classList.add("active"); plan.freq=b.getAttribute("data-name"); renderPlan();
  };
});
document.querySelectorAll("#planExtras .opt").forEach(function(b){
  b.onclick=function(){
    var name=b.getAttribute("data-name");
    if(plan.extras[name]){delete plan.extras[name];b.classList.remove("active")}
    else{plan.extras[name]={name:name,price:+b.getAttribute("data-price")};b.classList.add("active")}
    renderPlan();
  };
});
$("addPlan").onclick=function(){
  var total=renderPlan();
  var names=Object.keys(plan.extras);
  var label="Clube da Cesta — "+plan.size+" ("+plan.freq+")"+(names.length?" + "+names.join(", "):"");
  addCustom("clube-"+label,label,total,"legumes.jpg");
  openCart();
};

/* depoimentos */
var TESTI=[
  {text:"“A cesta semanal mudou nossa alimentação. Tudo chega fresquinho, com cheiro de horta, e ainda conheço quem plantou.”",name:"Mariana S.",role:"Cliente do Clube da Cesta · Oficinas"},
  {text:"“O mel e a cúrcuma da PureVita viraram itens fixos aqui em casa. Qualidade que dá para sentir no sabor.”",name:"Carlos E.",role:"Cliente desde 2021 · Centro"},
  {text:"“Pedi às 14h e às 17h já estava na minha porta. Atendimento pelo WhatsApp super atencioso e produtos impecáveis.”",name:"Fernanda L.",role:"Cliente do delivery · Jardim Carvalho"}
];
var testiIdx=0,testiTimer;
function showTesti(i){
  testiIdx=(i+TESTI.length)%TESTI.length;
  var t=TESTI[testiIdx];
  $("testiText").textContent=t.text; $("testiName").textContent=t.name; $("testiRole").textContent=t.role;
  $("testiAvatar").textContent=t.name.charAt(0);
  $("testiDots").innerHTML=TESTI.map(function(_,j){
    return '<button class="dot'+(j===testiIdx?" active":"")+'" data-t="'+j+'" aria-label="Depoimento '+(j+1)+'"></button>';
  }).join("");
  document.querySelectorAll("[data-t]").forEach(function(d){d.onclick=function(){showTesti(+d.getAttribute("data-t"));resetTesti()}});
}
function resetTesti(){clearInterval(testiTimer);testiTimer=setInterval(function(){showTesti(testiIdx+1)},5500)}
showTesti(0); resetTesti();

/* faq */
var FAQ=[
  {q:"Os produtos são realmente orgânicos?",a:"Sim. Trabalhamos apenas com produtores certificados e auditados anualmente, sem agrotóxicos e sem transgênicos. Cada lote tem rastreabilidade até o sítio de origem."},
  {q:"Como funciona a entrega?",a:"Pedidos feitos até às 15h são entregues no mesmo dia em Ponta Grossa. O frete é R$ 12,90 e fica grátis em pedidos acima de R$ 150 — e sempre grátis para membros do Clube da Cesta."},
  {q:"Posso pausar ou cancelar o Clube da Cesta?",a:"Pode, quando quiser e sem multa. É só chamar no WhatsApp até um dia antes da entrega para pausar, trocar itens ou cancelar a assinatura."},
  {q:"Quais formas de pagamento vocês aceitam?",a:"Pix, cartão na entrega e dinheiro. No Pix você ainda ganha prioridade na separação do pedido. Tudo é combinado na finalização pelo WhatsApp."},
  {q:"E se algo chegar murcho ou estragado?",a:"A gente troca ou devolve o valor, sem burocracia. É só mandar uma foto no WhatsApp em até 24h que resolvemos na próxima entrega ou na hora."}
];
$("faq").innerHTML=FAQ.map(function(f,i){
  return '<div class="faq-item"><button class="faq-q" data-faq="'+i+'">'+f.q+'<span>＋</span></button>'
    +'<div class="faq-a"><p>'+f.a+'</p></div></div>';
}).join("");
document.querySelectorAll("[data-faq]").forEach(function(b){
  b.onclick=function(){
    var panel=b.nextElementSibling, open=panel.style.maxHeight && panel.style.maxHeight!=="0px";
    document.querySelectorAll(".faq-a").forEach(function(p){p.style.maxHeight="0px"});
    document.querySelectorAll(".faq-q span").forEach(function(s){s.textContent="＋"});
    if(!open){panel.style.maxHeight=panel.scrollHeight+"px";b.querySelector("span").textContent="−"}
  };
});

/* newsletter -> WhatsApp */
$("newsForm").addEventListener("submit",function(e){
  e.preventDefault();
  var name=$("newsName").value.trim(), phone=$("newsPhone").value.replace(/\D/g,"");
  if(!name||phone.length<10){$("newsMsg").textContent="Preencha seu nome e um WhatsApp válido 🌿";$("newsMsg").style.color="var(--terra)";return}
  $("newsMsg").style.color="var(--green)";
  $("newsMsg").textContent="Pronto, "+name.split(" ")[0]+"! Abrimos o WhatsApp para confirmar seu cadastro 💬";
  window.open("https://wa.me/"+WA+"?text="+encodeURIComponent("Olá, PureVita! 🌿 Sou "+name+" e quero entrar no Clube de Ofertas. Meu WhatsApp é "+$("newsPhone").value.trim()+"."),"_blank");
});

/* menu mobile, contadores, reveal */
$("burger").onclick=function(){$("nav").classList.toggle("open")};
document.querySelectorAll("#nav a").forEach(function(a){a.onclick=function(){$("nav").classList.remove("open")}});
document.addEventListener("keydown",function(e){if(e.key==="Escape"){closeModal();closeCart()}});
var io=new IntersectionObserver(function(entries){
  entries.forEach(function(en){
    if(en.isIntersecting){
      en.target.classList.add("in");
      en.target.querySelectorAll("[data-count]").forEach(function(el){
        if(el._done)return; el._done=true;
        var target=+el.getAttribute("data-count"),start=null;
        function step(ts){if(!start)start=ts;var p=Math.min(1,(ts-start)/1400);el.textContent=Math.round(target*p);if(p<1)requestAnimationFrame(step)}
        requestAnimationFrame(step);
      });
    }
  });
},{threshold:.15});
document.querySelectorAll(".reveal,.hero").forEach(function(el){io.observe(el)});

renderCats(); renderGrid(); renderCart(); renderPlan();

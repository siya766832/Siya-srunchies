const P=[["Velvet Scrunchie",99,135,"women","🩷","27% OFF"],["Floral Print Scrunchie",99,125,"girls","🌸","20% OFF"],["Satin Silk Scrunchie",109,145,"women","🎀","25% OFF"],["Polka Dot Scrunchie",99,127,"girls","⚫","22% OFF"],["Pastel Combo Pack",299,425,"women","🎀","30% OFF"],["Lavender Soft",99,149,"girls","🪻","33% OFF"],["Sky Blue Satin",129,179,"women","💙","28% OFF"],["Black Luxe",149,199,"women","🖤","25% OFF"],["Rose Pink",129,179,"girls","🌷","28% OFF"],["Mint Green",99,149,"girls","🌿","33% OFF"]];
let cat="all",cart=[];
function render(){let q=document.getElementById("q").value.toLowerCase();let a=P.filter(x=>(cat==="all"||x[3]===cat)&&x[0].toLowerCase().includes(q));document.getElementById("products").innerHTML=a.map((x,i)=>`<article class="card"><div class="photo">${x[4]}</div><div class="info"><span class="discount">${x[5]}</span><h3>${x[0]}</h3><div>Girls/Women · S, M, XL</div><div class="stars">★ 4.${4+i%6} (${80+i*13})</div><div class="price">₹${x[1]} <span class="old">₹${x[2]}</span></div><button class="add" onclick="add(${P.indexOf(x)})">🛒 Add to Cart</button></div></article>`).join("")}
function setCat(x){cat=x;render();scrollTo(0,400)}
function add(i){let x=P[i],c=cart.find(y=>y.i===i);c?c.qty++:cart.push({i,qty:1});update()}
function update(){document.getElementById("badge").textContent=cart.reduce((a,x)=>a+x.qty,0)}
function openCart(){document.getElementById("cartModal").style.display="flex";showCart()}
function closeCart(){document.getElementById("cartModal").style.display="none"}
function showCart(){let total=0;document.getElementById("cart").innerHTML=cart.length?cart.map(x=>{let p=P[x.i],v=p[1]*x.qty;total+=v;return `<div class="line"><span>${p[4]} ${p[0]} × ${x.qty}</span><b>₹${v}</b></div>`}).join(""):"<p>Your cart is empty.</p>";document.getElementById("total").textContent=total}
function checkout(){if(!cart.length)return alert("Please add a product first.");closeCart();document.getElementById("buyModal").style.display="flex"}
function closeBuy(){document.getElementById("buyModal").style.display="none"}
function placeOrder(e){e.preventDefault();alert("Order details received! For LIVE UPI/Card payments, connect a payment gateway such as Razorpay on a secure server. Do not put secret keys in this page.");closeBuy()}
render();update();
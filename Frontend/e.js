const PRODUCTS = [
	{id:1,name:'Classic White Tee',price:19.99,img:'White t shirt.jpeg'},
	{id:2,name:'Blue Denim Jacket',price:59.99,img:'Jacket.jpeg'},
	{id:3,name:'Running Sneakers',price:89.99,img:'sneakers.jpeg'},
	{id:4,name:'Leather Wallet',price:29.99,img:'Wallet.jpeg'},
	{id:5,name:'Sunglasses',price:14.99,img:'Sunglasses.jpeg'},
	{id:6,name:'Backpack',price:39.99,img:'Backpack.jpeg'}
];

function loadCart(){
	try{const raw=localStorage.getItem('shop_cart');return raw?JSON.parse(raw):{}}catch(e){return{}}}
function saveCart(cart){localStorage.setItem('shop_cart',JSON.stringify(cart));}

function updateCartCount(){
	const cart = loadCart();
	const count = Object.values(cart).reduce((s,q)=>s+q,0);
	document.querySelectorAll('#cart-count').forEach(el=>el.textContent = count);
}

function addToCart(id, qty=1){
	const cart = loadCart();
	cart[id] = (cart[id]||0)+qty;
	saveCart(cart);
	updateCartCount();
}

function renderCard(product){
	const card = document.createElement('article');card.className='card';
	card.innerHTML = `
		<img src="${product.img}" alt="${product.name}" />
		<div class="card-body">
			<h3>${product.name}</h3>
			<div class="price">$${product.price.toFixed(2)}</div>
			<div class="actions">
				<button class="btn" data-id="${product.id}">Add to cart</button>
				<a class="btn-ghost" href="products.html">View</a>
			</div>
		</div>
	`;
	return card;
}

function renderProductsTo(containerId, list){
	const container = document.getElementById(containerId);
	if(!container) return;
	container.innerHTML='';
	list.forEach(p => container.appendChild(renderCard(p)));
}

function setupAddToCartHandlers(){
	document.body.addEventListener('click', e=>{
		const btn = e.target.closest('[data-id]');
		if(!btn) return;
		const id = Number(btn.getAttribute('data-id'));
		addToCart(id,1);
		showMiniToast('Added to cart');
	});
}

function showMiniToast(msg){
	const t = document.createElement('div');t.textContent = msg; t.style.position='fixed';t.style.right='16px';t.style.bottom='16px';t.style.background='#111';t.style.color='#fff';t.style.padding='0.5rem 0.75rem';t.style.borderRadius='6px';t.style.zIndex=9999;document.body.appendChild(t);
	setTimeout(()=>t.remove(),1400);
}

// Cart modal UI
function buildCartModal(){
	let modal = document.querySelector('.cart-modal');
	if(modal) return modal;
	modal = document.createElement('aside');modal.className='cart-modal';
	modal.innerHTML = `
		<header>Cart</header>
		<div class="items"></div>
		<div class="cart-total">
			<div class="text-muted">Total:</div>
			<div class="total-amount">$0.00</div>
		</div>
		<div style="padding:0.75rem;border-top:1px solid #eee;display:flex;gap:0.5rem;">
			<button class="btn" id="checkout">Checkout</button>
			<button class="btn-ghost" id="clear-cart">Clear</button>
		</div>
	`;
	document.body.appendChild(modal);
	modal.querySelector('#clear-cart').addEventListener('click', ()=>{localStorage.removeItem('shop_cart');updateCartCount();renderCart();});
	modal.querySelector('#checkout').addEventListener('click', ()=>{alert('Checkout demo: thank you!');localStorage.removeItem('shop_cart');updateCartCount();renderCart();});
	return modal;
}

function renderCart(){
	const modal = buildCartModal();
	const itemsWrap = modal.querySelector('.items');
	const totalEl = modal.querySelector('.total-amount');
	const cart = loadCart();
	const ids = Object.keys(cart).map(Number);
	if(ids.length===0){itemsWrap.innerHTML='<div class="empty">Your cart is empty</div>'; totalEl.textContent='$0.00'; return}
	itemsWrap.innerHTML='';
	let total = 0;
	ids.forEach(id=>{
		const prod = PRODUCTS.find(p=>p.id===id);
		const qty = cart[id]||0;
		const line = document.createElement('div');line.className='cart-item';
		line.innerHTML = `
			<img src="${prod.img}" alt="${prod.name}" />
			<div class="meta">
				<div>${prod.name}</div>
				<div class="text-muted">$${prod.price.toFixed(2)} × ${qty}</div>
			</div>
			<div style="text-align:right">$${(prod.price*qty).toFixed(2)}</div>
		`;
		itemsWrap.appendChild(line);
		total += prod.price*qty;
	});
	totalEl.textContent = `$${total.toFixed(2)}`;
}

function toggleCart(){
	const modal = buildCartModal();
	if(getComputedStyle(modal).display==='none' || !document.body.contains(modal)){
		modal.style.display='block'; renderCart();
	} else {
		modal.style.display='none';
	}
}

function initSite(){
	document.querySelectorAll('#year').forEach(el=>el.textContent = new Date().getFullYear());

	renderProductsTo('featured-products', PRODUCTS.slice(0,3));
	renderProductsTo('product-grid', PRODUCTS);

	setupAddToCartHandlers();
	updateCartCount();

	document.querySelectorAll('#cart-button').forEach(btn=>btn.addEventListener('click', ()=>{toggleCart();}));

	const contact = document.getElementById('contact-form');
	if(contact){
		contact.addEventListener('submit', e=>{
			e.preventDefault();
			showMiniToast('Message sent (demo)');
			contact.reset();
		});
	}
}

if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',initSite);else initSite();

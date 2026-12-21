const q=s=>document.querySelector(s), cart=[], modal=q('dialog')
function restore(){
 try {const data=JSON.parse(sessionStorage.getItem('sari-cart')||'[]')
 if(Array.isArray(data))cart.splice(0,cart.length,...data.filter(x=>x&&typeof x.name==='string'&&Number.isFinite(x.price)))}catch{}
 render()
}
window.addEventListener('pageshow',restore)
function render(){
 try{sessionStorage.setItem('sari-cart',JSON.stringify(cart))}catch{}
 q('#bag').textContent='Carrito ('+cart.length+')'
 q('#list').replaceChildren()
 cart.forEach(({name,price},i)=>{
 const row=document.createElement('p'),b=document.createElement('button')
 b.textContent='Quitar'; b.setAttribute('aria-label','Quitar '+name)
 b.onclick=()=>{cart.splice(i,1);render();q('#close').focus()}
 row.append(name+' · $'+price+' ',b);q('#list').append(row)
 })
 q('#total').textContent=cart.length?'Total USD $'+cart.reduce((t,x)=>t+x.price,0):'Tu carrito está vacío.'
}
q('#bag').onclick=()=>{render();modal.showModal()}
q('#close').onclick=()=>modal.close()
document.querySelectorAll('article').forEach(a=>{
 a.querySelectorAll('.shade').forEach(b=>b.onclick=()=>{
 a.style.setProperty('--tone',b.dataset.color)
 a.querySelectorAll('.shade').forEach(t=>t.setAttribute('aria-pressed',String(t===b)))
 })
 const btn=a.querySelector('.add')
 btn.onclick=()=>{cart.push({name:btn.dataset.name+' · '+a.querySelector('[aria-pressed=true]').textContent,price:Number(btn.dataset.price)});render();modal.showModal()}
})
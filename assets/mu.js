const root=document.documentElement
try{root.className=localStorage.muTheme||''}catch{}
document.querySelector('#theme').onclick=()=>{
 root.classList.toggle('dark')
 try{localStorage.muTheme=root.className}catch{}
}
const buttons=document.querySelectorAll('#thumbs button')
buttons.forEach(b=>b.onclick=()=>{
 const photo=document.querySelector('#portrait')
 photo.src=b.firstChild.src
 photo.alt=b.firstChild.alt
 buttons.forEach(x=>x.setAttribute('aria-pressed',x===b))
})
const q=document.querySelector('input')
if(q){
 q.oninput=()=>{
 let n=0
 document.querySelectorAll('article').forEach(row=>{
 row.hidden=!row.textContent.replace(/\s/g,'').toLowerCase().includes(q.value.replace(/\s/g,'').toLowerCase())
 if(!row.hidden)n++
 })
 document.querySelector('output').textContent=n?n+' 份':'无匹配课程'
 }
 q.oninput()
}


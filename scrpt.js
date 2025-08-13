let inp = document.querySelector('input')
let btn = document.querySelector ('button')
let ul = document.querySelector ('ul')

btn.addEventListener('click',()=>{
    let li = document.createElement('li')
    ul.appendChild(li)
    li.textContent = inp.value
    inp.value = ''
})


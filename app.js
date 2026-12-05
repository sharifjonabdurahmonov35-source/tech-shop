


let input = document.getElementById('input')
let cart = document.querySelectorAll('section')
console.log(cart);



input.addEventListener('input', function(){
    let fuu = input.value.trim().toLowerCase()

    cart.forEach(hero =>{
        let text = hero.textContent.toLowerCase()

        hero.style.display= text.includes(fuu) ? 'block' : 'none';
    })
    
})
let message = document.getElementById('xatolik')

input.addEventListener('input', function(){
    let found = [...cart].some(hero => hero.style.display !== 'none')

    xatolik.style.display = found ? 'none' : 'block'
})



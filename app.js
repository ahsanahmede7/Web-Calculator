let row = document.querySelector('.row')
let input = document.getElementById('inp')

let button = document.querySelectorAll('button')

button.forEach(btn => {
    btn.addEventListener('click', function () {

        let val = btn.textContent
        const validChars = '0123456789+-*/.'

        if (val == "") {
            input.value = 'Please Enter Some number'

        } else if (val == "=") {
            input.value = eval(input.value)

        } else if (val == 'c') {
            input.value = input.value.slice(0, -1)

        } else if (val == 'ac') {
            input.value = ''

        }else if (validChars.includes(val)) {

            if ((input.value==' ')&&(input.value=='+')&&(input.value=='/')) {
                let modal = document.getElementById("modal")
                let closeBtn = document.getElementById("closeBtn")
                modal.firstElementChild.firstElementChild.innerText ="Please Valid Number"
               modal.style.display = "block"}else{
                input.value += val
               }

            
        }

    })
})






// close modal
closeBtn.addEventListener("click", function(){
  modal.style.display = "none"
})
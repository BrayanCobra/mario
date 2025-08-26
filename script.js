const form = document.querySelector(".form-fale-conosco")
const mascara = document.querySelector(".mascara-form")




function cliqueiNoBotao(){
    form.style.left = "50%"
    form.style.transform = "translateX(-50%)"
    form.style.transform = "scale(1)"
    mascara.style.visibility = "visible"
}

function cliqueiNaMascara(){
    form.style.transform = "translateX(-50%)"
    form.style.transform = "scale(0)"
    mascara.style.visibility = "hidden"
}
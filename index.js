function carregar() {
    let msg = document.getElementById("msg");
    let img = document.getElementById("img");
    let date = new Date();
    let horas = date.getHours();
    msg.innerHTML = `Agora são ${horas} horas!`;

    if (horas >= 0 && horas<12){
        img.src = 'imgs/manha.jpg'
    } else if (horas >= 12 && horas < 19){
        img.src = 'imgs/tarde.jpg'
        document.body.style.background = "#E1AF59"
    } else {
        img.src = 'imgs/noite.jpg'
        document.body.style.background = "#3F366B"
    }

}







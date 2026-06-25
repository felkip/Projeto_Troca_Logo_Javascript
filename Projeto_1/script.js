var secao = document.getElementById("area")
var img = document.getElementById("google_logo");
var p = document.getElementById("texto");
var clicou = false;
secao.addEventListener("click",clique);
img.addEventListener("mouseout", entra);
secao.addEventListener("mouseleave",volta);

function clique() {
     clicou = true
     img.src = "https://scrimba.com/articles/content/images/2022/09/programming-languages-ranking-1.png"
     var agora = new Date()
     var hora = agora.getHours()
     var minutos = agora.getMinutes()
     if (hora >= 0 && hora < 13){
        if (hora < 6){
            p.innerHTML = `<br>São ${hora}:${minutos} da manhã. O que você tá fazendo aqui ? Vai descansar !`
        }else{
                p.innerHTML = `<br>São ${hora}:${minutos} da manhã. Hora de estudar programação !`
            }
     }else if (hora >= 13 && hora < 18){
            p.innerHTML = `<br>São ${hora}:${minutos} da tarde. Hora de estudar programação !`
     }else if(hora >= 18 && hora <= 23){
            p.innerHTML = `<br>São ${hora}:${minutos} da tarde. Hora de estudar programação !`
        }
    }

function entra() {
    if (!clicou) return;
        img.src = "https://www.pngitem.com/pimgs/m/78-787363_transparent-javascript-icon-png-html-css-js-png.png";
        p.innerHTML= "<br><b>Sabe que horas são ?</b>";
            
}

function volta(){
    img.src = "https://tse1.mm.bing.net/th/id/OIP.EhTMbGiYfYzQnWLgjZaoJAHaHa?pid=Api&P=0&h=180"
    p.innerHTML = "<br><b>Seja bem vindo</b>"
}
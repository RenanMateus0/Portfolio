// Script responsável por alternar de modo escuro para claro.

var numMode = 0; 
/* 
    Quando A variável numMode for 0, significa que o botão irá mudar para o modo claro quando for clicado.
    E quando a variável for igual a 1, o botão irá executar o modo escuro ao ser clicado.
    Dessa maneira o código saberá qual ação deverá ser executada.
*/

function mode(){
    /*
        Esses são todos os elementos que mudam de cor no site.
    */
    var page_mode = document.getElementById("page_mode");
    var apresentation = document.getElementById("apresentation");
    var paragrafo = document.querySelectorAll("p");
    var listas = document.querySelectorAll("ul");
    var trajetory = document.getElementById("trajetory");
    var article = document.getElementsByClassName("article_content");
    var h1 = document.querySelectorAll("h1");
    var h2 = document.querySelectorAll("h2");
    var label = document.querySelectorAll("label");
    var projects = document.getElementById("projects");
    var backgroundImage = document.querySelector(".secao_inicial");
    var contact = document.getElementById("contact");
    var name = document.getElementById("nome");
    var email = document.getElementById("email");
    var mensagem = document.getElementById("mensagem");

    if(numMode == 0){
        /*
            Todo Esse bloco de código será responsável por mudar o site para o modo claro.
            Quando é necessário alterar várias tags iguais de cor, o código armazena tudo dentro de uma lista, como por exemplo: "var paragrafo = document.querySelectorAll("p")"
            Pelo fato de ter várias tags <p>, o programa armazena em uma lista, então é necessário percorrer toda a lista e mudando de cor 1 por 1. 
            Portanto foi utilizado o For para realizar isso.
        */
        page_mode.innerHTML = "Modo Claro";
        apresentation.style.background = "linear-gradient(to bottom, rgb(255, 255, 255), var(--fifth-color))";
        trajetory.style.background = "linear-gradient(to top, rgb(255, 255, 255), var(--fifth-color))";
        projects.style.background = "linear-gradient(to bottom, rgb(255, 255, 255), var(--fifth-color))";
        contact.style.background = "linear-gradient(to top, rgb(255, 255, 255), var(--fifth-color))";
        name.style.background = "#d5d5d5ff";
        email.style.background = "#d5d5d5ff";
        mensagem.style.background = "#d5d5d5ff";
        backgroundImage.style.backgroundImage = "url('imagens/backgroundWhite.png')";
        for (let i = 0; i < paragrafo.length; i++) {
            paragrafo[i].style.color = "#000000";
        }
        for (let i = 0; i < listas.length; i++){
            listas[i].style.color = "#000000";
        }
        for (let i = 0; i < article.length;i++){
            article[i].style.borderBottom = "2px solid #000000";
        }
        for (let i = 0; i < h1.length; i++){
            h1[i].style.color = "#000000";
        }
        for (let i = 0;i < h2.length; i++){
            h2[i].style.color = "#000000";
        }
        for (let i = 0; i < label.length; i++){
            label[i].style.color = "#000000";
        }

        numMode = 1;

    }else if(numMode == 1){ // Modo Escuro.
        page_mode.innerHTML = "Modo Escuro";
        apresentation.style.background = "linear-gradient(to bottom, black, var(--primary-color))";
        trajetory.style.background = "linear-gradient(to top, black, var(--primary-color))";
        projects.style.background = "linear-gradient(to bottom, black, var(--primary-color))";
        contact.style.background = "linear-gradient(to top, black, var(--primary-color))";
        name.style.background = "#ffffffff";
        email.style.background = "#ffffffff";
        mensagem.style.background = "#ffffffff";
        backgroundImage.style.backgroundImage = "url('imagens/background.png')";
        for (let i = 0; i < paragrafo.length; i++) {
            paragrafo[i].style.color = "#ffffffff";
        }
        for (let i = 0; i < listas.length; i++){
            listas[i].style.color = "#ffffff";
        }
        for (let i = 0; i < article.length; i++){
            article[i].style.borderBottom = "2px solid #ffffff";
        }
        for (let i = 0; i < h1.length; i++){
            h1[i].style.color = "#ffffff";
        }
        for (let i = 0;i < h2.length; i++){
            h2[i].style.color = "#ffffff";
        }
        for (let i = 0; i < label.length; i++){
            label[i].style.color = "#ffffff";
        }

        numMode = 0;
    }
    
}



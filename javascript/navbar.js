// Menu responsivo
function loadPage(){
  const largura = window.innerWidth; // Retorna o tamanho da tela
  const navbar = document.querySelector(".navbar");  // A classe da navbar

  

  // Modo de dispositivo móvel
  if (largura <= 618) { // Quando a tela for menor ou igual a 618px, o código irá remover o menu do desktop e apenas adicionar o botão de menu.
    navbar.innerHTML = `
      <div class="fixed_sideBar">
        <img onclick="showNavbar()" src="imagens/menu.png" alt="menu"> 
      </div>
    `;
  } 
  // Modo para Desktop
  else {
    // Se a tela não for menor que 618px, o menu vai ser o modelo normal para desktop
    navbar.innerHTML = `
      <ul class="navbar_options">
        <li><a href="#apresentation">Sobre mim</a></li>
        <li><a href="#trajetory">Formação</a></li>
        <li><a href="#projects">Portfolio</a></li>
        <li><a href="#contact">Contato</a></li>
      </ul>
      <div onclick="mode()" class="page_mode" id="page_mode">Modo Escuro</div>
    `;
  } 
}
window.addEventListener("load", loadPage); // Quando a página é carregada, automaticamente o sistema irá chamar a função loadpage, para redimensionar o menu de acordo com o tamanho da tela.
window.addEventListener("resize", loadPage); // Quando a página for redimensionada, o sistema chamará a função loadpage.
let numNavbar = 0;

function showNavbar() { 
  /*
    Função é chamada quando o botão de menu é clicado, para mostrar as opções de navegação.
    Essa função só poderá ser chamada, quando a tela for menor que 618px.
  */
  const navbar = document.querySelector(".navbar");
  
  if (numNavbar == 0) {
    /*
      Quando o numNavbar for 0, o código irá mostrar todo o menu com as opções de navegação.
    */
    navbar.innerHTML = `
      <div class="fixed_sideBar">
        <img onclick="showNavbar()" src="imagens/menu.png" alt="menu">
        <nav class="sideBar">
          <ul class="sideBar_options">
            <li><a href="#apresentation">Sobre mim</a></li>
            <li><a href="#trajetory">Formação</a></li>
            <li><a href="#projects">Portfolio</a></li>
            <li><a href="#contact">Contato</a></li>
          </ul>
          <div onclick="mode()" class="page_mode" id="page_mode">Modo Escuro</div>
        </nav>
      </div>
    `;
    numNavbar = 1;
  } else {
    // Esconde o menu
    navbar.innerHTML = `
      <div class="fixed_sideBar">
        <img onclick="showNavbar()" src="imagens/menu.png" alt="menu">
      </div>
    `;
    numNavbar = 0;
  }
}

function entrarSite() {
  document.getElementById('tela-inicial').style.display = 'none';
  document.querySelector('header').style.display = 'block';
  document.querySelector('main').style.display = 'block';
  document.querySelector('footer').style.display = 'block';
}

function vamosNessa() {
  alert('Você está pronto para jogar Cursed Lands!');
}

// POPUP da imagem
const popup = document.getElementById("popup");
const popupImg = document.getElementById("imagem-ampliada");
const fecharBtn = document.querySelector(".fechar");

// Pega TODAS as miniaturas
const imagens = document.querySelectorAll(".miniatura");

// Para cada imagem, adiciona o evento de clique
imagens.forEach(img => {
  img.addEventListener("click", function() {
    popup.style.display = "block";
    popupImg.src = this.src;
  });
});

// Botão fechar
fecharBtn.addEventListener("click", function() {
  popup.style.display = "none";
});

// Fechar ao clicar fora da imagem
popup.addEventListener("click", function(e) {
  if (e.target === popup) {
    popup.style.display = "none";
  }
});

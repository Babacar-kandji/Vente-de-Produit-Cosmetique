alert("Ceci n'est pas un vrai site, mais sert de publicite pour ce qui veulent des sites peuvent me contacter avec ces contacts qui se trouve sur cette page")


const bouton = document.querySelector('.bouton');
const menu = document.querySelector('.menu');

function afficher(id) {
  document.querySelectorAll('.page').forEach(page => {
    page.classList.toggle('active', page.id === id);
  });
}

document.querySelectorAll('.navbar a').forEach(lien => {
  lien.addEventListener('click', event => {
    event.preventDefault();
    afficher(lien.getAttribute('href').slice(1));
    menu.classList.remove('ouvert');
  });
});

bouton.addEventListener('click', () => menu.classList.toggle('ouvert'));

afficher('accueil');
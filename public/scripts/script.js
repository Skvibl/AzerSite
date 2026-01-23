let button = document.querySelector('#button');
let menu = document.querySelector('#menu');
button.onclick = function () {
    menu.classList.toggle('menu__open');
};

let loadMoreButton = document.querySelector(".works__load-more");

let index = 0;

async function renderItems() {
  const response = await fetch(`/items?index=${index}`);
  index = index+1;
  let data = await response.json();

if (Array.isArray(data) && data.length > 0 && data[0] !== null) {
  const works = data.map(item => `
<div class="works__list-item">
  <img class="works__list-item-image" src="${item.image}" />
  <div class="works__list-item-description">
    <h3 class="works__list-item-title">${item.title}</h3>
    <div class="works__list-item-info">
      <span class="works__list-item-date">${item.year}</span>
      <span class="works__list-item-type">${item.type}</span>
    </div>
    <div class="works__list-item-text">${item.description}</div>
  </div>
</div>`).join('');

  document.querySelector('#root').insertAdjacentHTML("beforeend", works);
} else {
  if (loadMoreButton) {
  loadMoreButton.remove();
  };
};
};

loadMoreButton.onclick = renderItems;

renderItems();
const img = './assets/images/';

const web3 = ['The Bright Future of Web 3.0?', 'We dive into the next evolution of the web that claims to put the power of the platforms back into the hands of the people.', 'image-web-3-desktop.jpg'];
const hydrogen = ['Hydrogen VS Electric Cars', 'Will hydrogen-fueled cars ever catch up to EVs?'];
const ai = ['The Downsides of AI Artistry', 'What are the possible adverse effects of on-demand AI image generation?'];
const vc = ['Is VC Funding Drying Up?', 'Private funding by VC firms is down 50% YOY. We take a look at what that means.'];
const retro = ['Reviving Retro PCs', 'What happens when old PCs are given modern upgrades?', 'image-retro-pcs.jpg'];
const laptops = ['Top 10 Laptops of 2022', 'Our best picks for various needs and budgets.', 'image-top-laptops.jpg'];
const gaming = ['The Growth of Gaming', 'How the pandemic has sparked fresh opportunities.', 'image-gaming-growth.jpg'];

const routes = {
  '/new': { title: 'New', items: [hydrogen, ai, vc] },
  '/popular': { title: 'Popular', items: [web3, laptops, ai] },
  '/trending': { title: 'Trending', items: [retro, laptops, gaming] },
  '/categories': {
    title: 'Categories',
    items: [
      ['Technology', 'Web 3.0, AI and hardware.'],
      ['Business', 'Funding, startups and markets.'],
      ['Cars', 'Electric and hydrogen vehicles.'],
      ['Gaming', 'The industry and its trends.'],
    ],
  },
};

const home = document.querySelector('#main-content');
const page = document.querySelector('#page');

const card = ([title, text, image]) => `
  <li class="flex flex-col gap-3 border-t border-grayish-blue pt-5">
    ${image ? `<img src="${img}${image}" alt="" class="w-full h-52 object-cover">` : ''}
    <h2 class="text-[18px] font-extrabold text-dark-blue">${title}</h2>
    <p class="text-description">${text}</p>
  </li>`;

function render() {
  const path = location.hash.slice(1) || '/';
  const isHome = path === '/';

  home.hidden = !isHome;
  page.hidden = isHome;

  if (!isHome) {
    const route = routes[path] || { title: 'Page not found', items: [] };
    page.innerHTML = `
      <h1 class="text-[40px] font-extrabold text-dark-blue mb-8">${route.title}</h1>
      <ul class="grid gap-8 md:grid-cols-2 lg:grid-cols-3">${route.items.map(card).join('')}</ul>
      <a href="#/" class="btn-primary inline-block mt-10">Back to home</a>`;
  }

  document.title = `${isHome ? 'News homepage' : routes[path]?.title || 'Page not found'} | Frontend Mentor`;

  document.querySelectorAll('.nav-link').forEach((link) => {
    if (link.getAttribute('href') === `#${path}`) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });

  // fecha o menu mobile após navegar
  document.querySelector('#navigation').classList.add('hidden');
  document.querySelector('#menu-toggle').setAttribute('aria-expanded', 'false');
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', render);
render();
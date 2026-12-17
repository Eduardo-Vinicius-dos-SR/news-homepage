const img = './assets/images/';

const vc = ['AI Takes the Lead in Venture Capital', 'Startups raised US$159 billion in Q3 2026, and 64% of it went to AI-driven companies.', 'news-vc.svg', 'https://news.crunchbase.com/?p=94169', 'Crunchbase News'];
const seed = ['Fewer Checks for Early Startups', 'Funding neared US$680 billion through Q3, but seed and early-stage deals are getting scarcer.', 'news-seed.svg', 'https://news.crunchbase.com/?p=94310', 'Crunchbase News'];
const ev = ['EVs Pull Further Ahead', 'The IEA expects 23 million electric car sales in 2026, about 28% of all cars sold.', 'news-ev.svg', 'https://interestingengineering.com/transportation/electric-cars-vs-hydrogen-cars', 'Interesting Engineering'];
const mj = ['Midjourney Launches V9', 'The new image models arrived on December 9, with live previews in the prompt bar.', 'news-midjourney.svg', 'https://www.theneuron.ai/digest/everything-that-happened-in-ai-today-december-11-2026/', 'The Neuron'];
const gpt = ['OpenAI Tops Image Rankings', 'As of December 2, GPT Image models led two major blind-vote leaderboards.', 'news-ranking.svg', 'https://www.entagl.com/blog/ai-image-models-december-2026-leaders-trust-gap', 'Entagl'];
const retro = ['The Commodore 64 Returns', 'The 64C Ultimate, based on the 1986 design, began arriving in late 2026.', 'news-retro.svg', 'https://www.gamespress.com/Commodore-Slims-Down-for-the-Holidays-The-Ultimate-Version-of-the-Slim', 'Games Press'];
const pc = ['PC Gaming Keeps Growing', 'Newzoo forecast US$45.9 billion in PC game revenue for 2026, up 5.3%.', 'news-pcgaming.svg', 'https://pocketgamer.biz/no-single-model-for-growth-says-newzoo/', 'PocketGamer.biz'];
const gaming = ['A Record Year for Games', 'Newzoo raised its 2026 forecast to US$216.9 billion, up 7.6% on 2025.', 'news-games.svg', 'https://gameworldobserver.com/2026/12/09/in-2026-the-global-video-game-market-will-earn-more-than-expected-according-to-analytics', 'Game World Observer'];

const web3 = ['The Bright Future of Web 3.0?', 'We dive into the next evolution of the web that claims to put the power of the platforms back into the hands of the people. But is it really fulfilling its promise?', 'image-web-3-desktop.jpg'];
const hydrogen = ['Hydrogen VS Electric Cars', 'Will hydrogen-fueled cars ever catch up to EVs?', 'news-hydrogen.svg'];
const ai = ['The Downsides of AI Artistry', 'What are the possible adverse effects of on-demand AI image generation?', 'news-ai.svg'];
const funding = ['Is VC Funding Drying Up?', 'Private funding by VC firms is down 50% YOY. We take a look at what that means.', 'news-funding.svg'];
const oldPcs = ['Reviving Retro PCs', 'What happens when old PCs are given modern upgrades?', 'image-retro-pcs.jpg'];
const laptops = ['Top 10 Laptops of 2022', 'Our best picks for various needs and budgets.', 'image-top-laptops.jpg'];
const growth = ['The Growth of Gaming', 'How the pandemic has sparked fresh opportunities.', 'image-gaming-growth.jpg'];

const routes = {
  '/new': { title: 'New', items: [hydrogen, ai, funding, ev, mj, gpt] },
  '/popular': { title: 'Popular', items: [web3, laptops, ai, vc, gaming, ev] },
  '/trending': { title: 'Trending', items: [oldPcs, laptops, growth, retro, pc, gaming] },
  '/categories': {
    title: 'Categories',
    items: [['Technology', [web3, ai, oldPcs, laptops, mj, gpt, retro]], ['Business', [funding, vc, seed]], ['Cars', [hydrogen, ev]], ['Gaming', [growth, pc, gaming]]]
      .flatMap(([name, list]) => list.map(([title, ...rest]) => [`${name}: ${title}`, ...rest])),
  },
};
const home = document.querySelector('#main-content');
const page = document.querySelector('#page');

const alts = {
  'image-web-3-desktop.jpg': 'Colorful geometric blocks and cylinders',
  'image-retro-pcs.jpg': 'Retro computers under blue and pink lights',
  'image-top-laptops.jpg': 'Laptop keyboard with red backlight',
  'image-gaming-growth.jpg': 'Hand below a floating game controller',
  'news-hydrogen.svg': 'Illustration of a red car with bubbles',
  'news-ev.svg': 'Illustration of a car and a lightning bolt',
  'news-ai.svg': 'Illustration of a picture breaking into squares',
  'news-midjourney.svg': 'Illustration of a sailboat and an orange sun',
  'news-ranking.svg': 'Illustration of a podium with a star',
  'news-vc.svg': 'Illustration of a rising bar chart',
  'news-funding.svg': 'Illustration of a falling bar chart',
  'news-seed.svg': 'Illustration of a sprout in a pot',
  'news-retro.svg': 'Illustration of a vintage computer',
  'news-pcgaming.svg': 'Illustration of a gaming computer',
  'news-games.svg': 'Illustration of a game controller',
};

const card = ([title, text, image, url, source]) => `
  <li class="flex flex-col gap-3 border-t border-grayish-blue pt-5">
    ${image ? `<img src="${img}${image}" alt="${alts[image] || ''}" class="w-full h-52 object-cover">` : ''}
    <h2 class="text-[18px] font-extrabold text-dark-blue">${title}</h2>
    <p class="text-description">${text}</p>
    ${url ? `<a href="${url}" target="_blank" rel="noopener noreferrer" class="text-[15px] font-bold text-dark-blue underline hover:text-red">Source: ${source}</a>` : ''}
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
      <a href="#/" class="btn-primary inline-block mt-14">Back to home</a>`;
  }

  document.title = `${isHome ? 'News homepage' : routes[path]?.title || 'Page not found'} | Frontend Mentor`;

  document.querySelectorAll('.nav-link').forEach((link) => {
    if (link.getAttribute('href') === `#${path}`) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });

  document.querySelector('#navigation').classList.add('hidden');
  const toggle = document.querySelector('#menu-toggle');
  toggle.setAttribute('aria-expanded', 'false');
  toggle.children[0].setAttribute('src', `${img}icon-menu.svg`);
  toggle.children[0].setAttribute('alt', 'Abrir menu');
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', render);
render();
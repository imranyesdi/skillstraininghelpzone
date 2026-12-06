// বাংলাদেশ সময় (Asia/Dhaka) অনুযায়ী তারিখ ও ঘড়ি
const dateTime = document.getElementById('date-time');
function updateClock() {
  if (!dateTime) return;
  const now = new Date();
  const date = new Intl.DateTimeFormat('bn-BD', {
    timeZone: 'Asia/Dhaka', weekday: 'long', day: 'numeric',
    month: 'long', year: 'numeric'
  }).format(now);
  const time = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Dhaka', hour: '2-digit', minute: '2-digit',
    second: '2-digit', hour12: true
  }).format(now);
  dateTime.textContent = `${date} • ${time}`;
}
updateClock();
setInterval(updateClock, 1000);

document.getElementById('year').textContent = new Date().getFullYear();

// মোবাইল নেভিগেশন
const menuToggle = document.getElementById('menu-toggle');
const mainNav = document.getElementById('main-nav');
menuToggle?.addEventListener('click', () => {
  const opened = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(opened));
});
mainNav?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  });
});

// বিভাগ অনুযায়ী সহজ সার্চ
const searchForm = document.getElementById('training-search');
const searchInput = document.getElementById('search-input');
const cards = [...document.querySelectorAll('.category-card')];
const emptyMessage = document.getElementById('search-empty');
function filterCards() {
  const term = (searchInput.value || '').trim().toLocaleLowerCase('bn-BD');
  let visible = 0;
  cards.forEach(card => {
    const haystack = (card.innerText + ' ' + card.dataset.search).toLocaleLowerCase('bn-BD');
    const match = !term || haystack.includes(term);
    card.hidden = !match;
    if (match) visible++;
  });
  emptyMessage.hidden = visible !== 0;
}
searchForm?.addEventListener('submit', event => {
  event.preventDefault();
  filterCards();
});
searchInput?.addEventListener('input', filterCards);

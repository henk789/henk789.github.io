const theme = document.querySelector('.theme');
function setDarkMode(dark) {
  document.documentElement.classList.toggle('dark', dark);
  theme.setAttribute('aria-pressed', dark);
  theme.querySelector('use').setAttribute('href', dark ? '#sun' : '#moon');
}
theme.hidden = false;
try {
  setDarkMode(localStorage.getItem('theme') === 'dark');
} catch { /* Storage is optional for local previews. */ }
theme.addEventListener('click', () => {
  const dark = !document.documentElement.classList.contains('dark');
  setDarkMode(dark);
  try {
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  } catch { /* The toggle still works for the current page. */ }
});

// Keep the address out of the initial page and reveal it only on request.
const revealEmail = document.querySelector('#reveal-email');
revealEmail.hidden = false;
revealEmail.addEventListener('click', () => {
  const address = atob('aGVuZHJpay5rcmFzc0BraS51bmktc3R1dHRnYXJ0LmRl');
  const link = document.createElement('a');
  link.href = 'mailto:' + address;
  link.textContent = address;
  revealEmail.replaceWith(link);
  link.focus();
});

const papers = document.querySelectorAll('#publications article');
const references = {
  glass: {
    key: 'krass2026GLASS',
    fields: {howpublished: 'arXiv:2609.37158', eprint: '2609.37158', archivePrefix: 'arXiv', primaryClass: 'cs.LG', doi: '10.48550/arXiv.2609.37158'}
  },
  mofsimbench: {
    key: 'krass2026MOFSimBench',
    fields: {journal: 'npj Computational Materials', volume: '12', number: '1', pages: '4', doi: '10.1038/s41524-025-01872-3'}
  },
  adsorption: {
    key: 'mitro2026adsorption',
    fields: {howpublished: 'ChemRxiv, version 2', doi: '10.26434/chemrxiv.15004133/v2'}
  },
  design: {
    key: 'duan2026rise',
    authors: 'Chenru Duan and Aditya Nandy and Chand Pal, Shyam and Xin Yang and Wenhao Gao and Yuanqi Du and Hendrik Kraß and Yeonghun Kang and Varinia Bernales and Zuyang Ye and Tristan Pyle and Ray Yang and Zeqi Gu and Philippe Schwaller and Shengqian Ma and Shijing Sun and Alán Aspuru-Guzik and Seyed Mohamad Moosavi and Robert Wexler and Zhiling Zheng',
    fields: {journal: 'Matter', volume: '9', number: '5', pages: '102748', doi: '10.1016/j.matt.2026.102748'}
  }
};

function citation(paper) {
  const {key, authors, fields} = references[paper.id];
  const type = fields.journal ? 'article' : 'misc';
  const data = {
    // Protect acronyms while letting the bibliography style case the rest of the title.
    title: paper.querySelector('h3').textContent.replace(/\b(GLASS|MOFSimBench|AI)\b/g, '{$1}'),
    author: authors || paper.querySelector('.authors').textContent.replaceAll(', ', ' and '),
    year: paper.querySelector('.venue span').textContent,
    ...fields
  };
  const lines = Object.entries(data).map(([field, value]) => `  ${field} = {${value}}`);
  return `@${type}{${key},\n${lines.join(',\n')}\n}`;
}

const dialog = document.querySelector('dialog');
const bibtex = dialog.querySelector('pre');
const copy = document.querySelector('#copy');
for (const paper of papers) {
  if (!references[paper.id]) continue;
  const button = document.createElement('button');
  button.textContent = 'BibTeX';
  button.addEventListener('click', () => {
    bibtex.textContent = citation(paper);
    copy.textContent = 'Copy BibTeX';
    dialog.showModal();
  });
  paper.querySelector('.resources').append(button);
}
copy.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(bibtex.textContent);
    copy.textContent = 'Copied!';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(bibtex);
    window.getSelection().removeAllRanges();
    window.getSelection().addRange(range);
    copy.textContent = 'Selected — use Ctrl+C or ⌘C';
  }
});
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const rect = dialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right ||
      event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
});

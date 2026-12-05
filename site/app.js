const search = document.querySelector('#search');
const category = document.querySelector('#category');
const status = document.querySelector('#status');
const results = document.querySelector('#results');
let cases = [];

function element(tag, className, content) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  node.textContent = content;
  return node;
}

function link(label, url) {
  const node = element('a', '', label);
  node.href = url;
  node.target = '_blank';
  node.rel = 'noopener noreferrer';
  return node;
}

function renderCard(item) {
  const card = element('article', 'card', '');
  const top = element('div', 'top', '');
  top.append(element('span', 'tag', item.category), element('span', 'repo', item.repository));
  card.append(top, element('h2', '', item.title));
  const description = element('p', '', item.reportedBehavior);
  const prompt = element('div', 'prompt', '');
  prompt.append(element('strong', '', 'Review question'), element('p', '', item.reviewQuestion));
  const paths = element('p', 'paths', `Files to inspect: ${item.changedFiles.join(' · ')}`);
  card.append(description, prompt, paths, link(`Open original PR #${item.number} ↗`, `https://github.com/${item.repository}/pull/${item.number}`));
  return card;
}

function render() {
  const query = search.value.trim().toLocaleLowerCase();
  const selected = category.value;
  const filtered = cases.filter((item) => (selected === 'all' || item.category === selected) &&
    [item.repository, item.title, item.reportedBehavior, item.reviewQuestion].join(' ').toLocaleLowerCase().includes(query));
  results.replaceChildren(...filtered.map(renderCard));
  status.textContent = `${filtered.length} of ${cases.length} cases`;
}

search.addEventListener('input', render);
category.addEventListener('change', render);

try {
  const response = await fetch('cases.json');
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  cases = await response.json();
  render();
} catch {
  status.textContent = 'Cases could not be loaded. Please try again later.';
}

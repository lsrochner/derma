import data from './screens.js';

const stage = document.querySelector('#stage');
const variables = new Map();
const timers = [];
let current = data.start;
let overlay = null;

function asset(id) {
  return './assets/' + id.replace(':', '-') + '.webp';
}

function position(node, bounds, screen) {
  node.style.left = (bounds.x / screen.w * 100) + '%';
  node.style.top = (bounds.y / screen.h * 100) + '%';
  node.style.width = (bounds.w / screen.w * 100) + '%';
  node.style.height = (bounds.h / screen.h * 100) + '%';
}

function follow(actions) {
  for (const [type, target, value] of actions) {
    if (type === 'SET_VARIABLE') variables.set(target, value || '');
    if (type === 'CLOSE') overlay = null;
    if (type === 'OVERLAY') overlay = target;
    if (type === 'NAVIGATE') {
      current = target;
      overlay = null;
    }
  }
  render();
}

function surface(id, isOverlay = false) {
  const screen = data.screens[id];
  const layer = document.createElement('div');
  layer.className = 'surface';
  if (isOverlay) {
    layer.classList.add('dialog');
    layer.style.width = (screen.w / 1440 * 100) + '%';
    layer.style.height = (screen.h / 900 * 100) + '%';
    layer.role = 'dialog';
    layer.ariaModal = 'true';
  }
  const image = new Image();
  image.src = asset(id);
  image.alt = screen.name;
  layer.append(image);
  for (const item of screen.items) {
    if (item.trigger.type === 'AFTER_TIMEOUT') {
      const transition = Number(item.actions[0][2]) || 0;
      timers.push(setTimeout(() => follow(item.actions), (item.trigger.timeout + transition) * 1000));
      continue;
    }
    const noteAction = item.actions.find(([kind, , value]) => kind === 'SET_VARIABLE' && value);
    const note = noteAction && variables.get(noteAction[1]);
    if (note) {
      const text = document.createElement('p');
      text.className = 'note';
      text.textContent = note;
      position(text, item, screen);
      layer.append(text);
    }
    const button = document.createElement('button');
    button.className = 'hotspot';
    button.type = 'button';
    button.ariaLabel = item.label;
    position(button, item, screen);
    button.addEventListener('click', () => follow(item.actions));
    layer.append(button);
  }
  return layer;
}

function render() {
  timers.splice(0).forEach(clearTimeout);
  stage.replaceChildren(surface(current));
  if (overlay) {
    const backdrop = document.createElement('div');
    backdrop.className = 'backdrop';
    stage.firstChild.inert = true;
    backdrop.append(surface(overlay, true));
    backdrop.addEventListener('click', (event) => {
      if (event.target === backdrop) follow([['CLOSE']]);
    });
    stage.append(backdrop);
    backdrop.querySelector('button')?.focus();
  }
}

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && overlay) follow([['CLOSE']]);
});

render();
for (const id of Object.keys(data.screens)) {
  const image = new Image();
  image.src = asset(id);
}

'use strict';
const picker = document.querySelector('#ios-version');
const flows = [...document.querySelectorAll('[data-flow]')];
function selectFlow(value) {
  if (!flows.some(flow => flow.dataset.flow === value)) value = '16';
  picker.value = value;
  const versions = { '16': 'iOS 16.4–16.x', '17': 'iOS 17–18.1', 'modern': 'iOS 18.2 or later' };
  const action = value === 'modern' ? 'Heemu easy pause' : 'Heemu easy pause 16';
  const actionName = document.createElement('strong');
  actionName.textContent = action;
  document.querySelector('#selected-action').replaceChildren(
    `Selected guide: ${versions[value]}. Choose `, actionName,
    value === 'modern' ? ' (without 16).' : '.',
  );
  flows.forEach(flow => { flow.hidden = flow.dataset.flow !== value; });
  const url = new URL(location.href);
  url.searchParams.set('ios', value);
  history.replaceState(null, '', url);
}
picker.addEventListener('change', () => selectFlow(picker.value));
selectFlow(new URL(location.href).searchParams.get('ios') || '16');
const viewer = document.querySelector('#image-viewer');
const caption = document.querySelector('#viewer-caption');
const body = viewer.querySelector('.viewer-body');
let opener;
document.querySelectorAll('button.capture').forEach(button => {
  button.addEventListener('click', () => {
    opener = button;
    caption.textContent = button.closest('figure').querySelector('figcaption').textContent;
    const image = document.createElement('div');
    const showOriginal = button.classList.contains('original-action');
    image.className = showOriginal ? 'capture' : button.className;
    if (!showOriginal && button.hasAttribute('style')) {
      image.setAttribute('style', button.getAttribute('style'));
    }
    [...button.children].forEach(child => image.appendChild(child.cloneNode(true)));
    image.querySelector('img').loading = 'eager';
    body.replaceChildren(image);
    viewer.showModal();
  });
});
document.querySelector('#close-viewer').addEventListener('click', () => viewer.close());
viewer.addEventListener('click', event => { if (event.target === viewer) viewer.close(); });
viewer.addEventListener('close', () => { body.replaceChildren(); opener?.focus(); });

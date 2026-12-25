'use strict';
const picker = document.querySelector('#ios-version');
const flows = [...document.querySelectorAll('[data-flow]')];
function selectFlow(value) {
  if (!flows.some(flow => flow.dataset.flow === value)) value = '16';
  picker.value = value;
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
    image.className = 'capture';
    [...button.children].forEach(child => image.appendChild(child.cloneNode(true)));
    image.querySelector('img').loading = 'eager';
    body.replaceChildren(image);
    viewer.showModal();
  });
});
document.querySelector('#close-viewer').addEventListener('click', () => viewer.close());
viewer.addEventListener('click', event => { if (event.target === viewer) viewer.close(); });
viewer.addEventListener('close', () => { body.replaceChildren(); opener?.focus(); });

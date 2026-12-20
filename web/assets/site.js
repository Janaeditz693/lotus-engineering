const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#main-nav');
if (menu && navigation) {
  menu.hidden = false;
  document.documentElement.classList.add('js-nav');
  const setMenu = open => {
    menu.setAttribute('aria-expanded', open);
    navigation.classList.toggle('is-open', open);
  };
  menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
  navigation.addEventListener('click', event => {
    if (event.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      menu.focus();
    }
  });
}

const controls = document.querySelector('#product-controls');
if (controls) {
  const search = document.querySelector('#product-search');
  const cards = [...document.querySelectorAll('[data-product]')];
  const filters = [...document.querySelectorAll('[data-filter]')];
  const count = document.querySelector('#results-count');
  const empty = document.querySelector('#no-products');
  let category = '';
  const update = () => {
    const words = search.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    let visible = 0;
    for (const card of cards) {
      const matches = (!category || card.dataset.category === category) &&
        words.every(word => card.dataset.search.includes(word));
      card.hidden = !matches;
      if (matches) visible++;
    }
    for (const filter of filters) filter.setAttribute('aria-pressed', filter.dataset.filter === category);
    count.textContent = visible + (visible === 1 ? ' product' : ' products');
    empty.hidden = visible > 0;
  };
  const restore = () => {
    const params = new URLSearchParams(window.location.search);
    const requestedCategory = params.get('category');
    category = filters.find(button => button.dataset.filter === requestedCategory)?.dataset.filter || '';
    search.value = (params.get('q') || '').slice(0, 100);
    update();
  };
  const save = () => {
    const url = new URL(window.location.href);
    if (category) url.searchParams.set('category', category);
    else url.searchParams.delete('category');
    if (search.value.trim()) url.searchParams.set('q', search.value.trim());
    else url.searchParams.delete('q');
    history.replaceState(null, '', url);
    update();
  };
  for (const filter of filters) {
    filter.addEventListener('click', () => {
      category = filter.dataset.filter;
      save();
    });
  }
  search.addEventListener('input', save);
  document.querySelector('#clear-filters').addEventListener('click', () => {
    category = '';
    search.value = '';
    save();
    search.focus();
  });
  window.addEventListener('popstate', restore);
  restore();
  controls.hidden = false;
}

const fanViewer = document.querySelector('#fan-viewer');
if (fanViewer) {
  const stage = fanViewer.querySelector('.fan-viewer-stage');
  const frames = [...stage.children];
  const angleControls = fanViewer.querySelector('.fan-viewer-controls');
  const angles = [...angleControls.querySelectorAll('button')];
  const status = fanViewer.querySelector('[role="status"]');
  let active = 0;
  let drag = null;

  const showAngle = index => {
    const next = (index + frames.length) % frames.length;
    if (next === active) return;
    frames[active].hidden = true;
    angles[active].setAttribute('aria-pressed', 'false');
    frames[next].hidden = false;
    angles[next].setAttribute('aria-pressed', 'true');
    status.textContent = `${angles[next].textContent} view, ${next + 1} of ${frames.length}`;
    active = next;
  };

  angles.forEach((button, index) => button.addEventListener('click', () => showAngle(index)));
  stage.tabIndex = 0;
  stage.setAttribute('role', 'group');
  stage.setAttribute('aria-label', 'Blower photo');
  stage.setAttribute('aria-describedby', 'fan-viewer-help');
  stage.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    showAngle(active + (event.key === 'ArrowRight' ? 1 : -1));
  });
  stage.addEventListener('dragstart', event => event.preventDefault());
  stage.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    stage.setPointerCapture(event.pointerId);
    stage.classList.add('is-dragging');
    drag = { id: event.pointerId, x: event.clientX, step: Math.max(40, stage.clientWidth / 5) };
  });
  stage.addEventListener('pointermove', event => {
    if (drag?.id !== event.pointerId) return;
    const steps = Math.trunc((event.clientX - drag.x) / drag.step);
    if (!steps) return;
    showAngle(active - steps % frames.length);
    drag.x += steps * drag.step;
  });
  stage.addEventListener('lostpointercapture', event => {
    if (drag?.id !== event.pointerId) return;
    drag = null;
    stage.classList.remove('is-dragging');
  });
  fanViewer.querySelector('#fan-viewer-help').hidden = false;
  angleControls.hidden = false;
}

const form = document.querySelector('#quote-form');
if (form) {
  const selection = document.querySelector('#quote-product');
  const draft = document.querySelector('#quote-draft');
  const draftText = document.querySelector('#draft-text');
  const openDraft = document.querySelector('#open-quote-draft');
  const draftInstructions = document.querySelector('#quote-draft-instructions');
  const attachmentNote = document.querySelector('#quote-attachment-note');
  const channel = form.elements.namedItem('channel');
  const emailField = form.elements.namedItem('email');
  const emailRequired = document.querySelector('#quote-email-required');
  const photo = form.elements.namedItem('photo');
  const preview = document.querySelector('#quote-photo-preview');
  const copyStatus = document.querySelector('#copy-status');
  const product = new URLSearchParams(window.location.search).get('product');
  if ([...selection.options].some(option => option.value === product)) selection.value = product;
  form.hidden = false;
  const updateEmailRequirement = () => {
    emailField.required = channel.value === 'email';
    emailRequired.hidden = !emailField.required;
  };
  channel.addEventListener('change', updateEmailRequirement);
  updateEmailRequirement();

  let photoUrl;
  photo.addEventListener('change', () => {
    if (photoUrl) URL.revokeObjectURL(photoUrl);
    const file = photo.files[0];
    photoUrl = file ? URL.createObjectURL(file) : undefined;
    preview.hidden = !photoUrl;
    if (photoUrl) preview.src = photoUrl;
    else preview.removeAttribute('src');
  });
  preview.addEventListener('error', () => { preview.hidden = true; });

  const heading = document.querySelector('#draft-heading');
  const subjectField = document.querySelector('#draft-subject-field');
  const subject = document.querySelector('#draft-subject');
  const copy = document.querySelector('#copy-enquiry');
  const syncDraft = () => {
    const body = draftText.value;
    copyStatus.textContent = '';
    copy.disabled = !body.trim();
    if (copy.disabled) {
      openDraft.removeAttribute('href');
      openDraft.setAttribute('aria-disabled', 'true');
      return;
    }
    openDraft.removeAttribute('aria-disabled');
    openDraft.href = channel.value === 'whatsapp'
      ? form.dataset.whatsapp + '?text=' + encodeURIComponent(body)
      : 'mailto:' + form.dataset.email + '?subject=' + encodeURIComponent(subject.value)
        + '&body=' + encodeURIComponent(body.replace(/\n/g, '\r\n'));
  };
  const showDraft = () => {
    const useWhatsApp = channel.value === 'whatsapp';
    const app = useWhatsApp ? 'WhatsApp' : 'your email app';
    heading.textContent = useWhatsApp ? 'WhatsApp draft' : 'Email draft';
    subjectField.hidden = useWhatsApp;
    openDraft.textContent = useWhatsApp ? 'Open WhatsApp' : 'Open email app';
    openDraft.target = useWhatsApp ? '_blank' : '_self';
    draftInstructions.textContent = 'Edit your draft here, then send it in ' + app + '.';
    const file = photo.files[0];
    attachmentNote.hidden = !file;
    attachmentNote.textContent = file ? 'Attach “' + file.name + '” in ' + app + ' before sending.' : '';
    syncDraft();
    draft.hidden = false;
  };
  draft.addEventListener('input', syncDraft);
  form.addEventListener('input', event => {
    if (event.target !== channel && event.target !== photo) draft.hidden = true;
  });
  form.addEventListener('change', () => {
    if (draft.hidden) return;
    if (form.checkValidity()) showDraft();
    else draft.hidden = true;
  });
  let previousBody;
  form.addEventListener('submit', event => {
    event.preventDefault();
    const fields = new FormData(form);
    const get = name => fields.get(name).trim();
    const nameField = form.elements.namedItem('name');
    const requirementsField = form.elements.namedItem('requirements');
    nameField.setCustomValidity(get('name') ? '' : 'Enter your name.');
    requirementsField.setCustomValidity(get('requirements').length >= 10 ? '' : 'Add at least 10 characters about your requirements.');
    if (!form.reportValidity()) return;

    const productName = selection.selectedOptions[0].textContent;
    const contactDetails = [
      ['Name', 'name'],
      ['Company', 'company'],
      ['Email', 'email'],
      ['Phone', 'phone'],
      ['Project location', 'location'],
    ].filter(([, field]) => get(field)).map(([label, field]) => label + ': ' + get(field));
    const body = [
      'Hello Lotus Engineering,', '',
      'I would like to request a quote for ' + productName + '.', '',
      ...contactDetails, '', 'Requirements:', get('requirements'), '', 'Thank you.',
    ].join('\r\n');
    if (previousBody !== body) {
      subject.value = 'Quote enquiry: ' + productName;
      draftText.value = body;
      previousBody = body;
    }
    showDraft();
    heading.focus();
  });
  for (const field of [form.elements.namedItem('name'), form.elements.namedItem('requirements')]) {
    field.addEventListener('input', () => field.setCustomValidity(''));
  }
  copy.addEventListener('click', async () => {
    try {
      const prefix = channel.value === 'email' ? 'Subject: ' + subject.value + '\n\n' : '';
      await navigator.clipboard.writeText(prefix + draftText.value);
      copyStatus.textContent = 'Enquiry copied.';
    } catch {
      draftText.focus();
      draftText.select();
      copyStatus.textContent = 'Message selected. Use your device’s copy command.';
    }
  });
}

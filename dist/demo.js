const drafts = [
  {
    date: 'Dec 2', channel: 'Instagram Reel', glyph: '▶', color: 'reel',
    title: 'What happens while you’re with a client?',
    copy: 'Your client gets your full attention. Maia can help answer new inquiries and keep the next conversation moving while you’re with them.',
    details: 'Open with an artist at work. Cut to a sample inquiry and Maia’s draft reply. End with a shot of the artist reviewing the response and an invitation to try the demo.',
    label: 'Shot list'
  },
  {
    date: 'Dec 8', channel: 'Email campaign', glyph: '✉', color: 'email',
    title: 'A smoother path from inquiry to booking',
    copy: 'Studio owners know the back-and-forth that can follow a simple inquiry. Maia helps gather the details, organize the conversation, and point clients to the next step.',
    details: 'Subject: Make the first inquiry easier to manage. Preview text: See how Maia helps a studio gather the right details.',
    label: 'Subject and preview text'
  },
  {
    date: 'Dec 17', channel: 'Social post', glyph: '◆', color: 'post',
    title: 'A front desk that fits the way you work',
    copy: 'Every studio handles inquiries a little differently. Maia helps organize messages, estimates, and appointment details so you can stay focused on the work in front of you.',
    details: 'Pair this with a screenshot of a sample studio inbox. Invite readers to explore the interactive Maia demo.',
    label: 'Creative direction'
  }
];

const content = document.getElementById('demo-content');
const preview = document.getElementById('draft-preview');
const views = [...document.querySelectorAll('[data-view]')];
let opener;

function render(view) {
  for (const option of views) option.setAttribute('aria-pressed', String(option.dataset.view === view));
  content.innerHTML = drafts.map((draft, index) => {
    const icon = view === 'calendar' ? '<span class="date-tile"><strong>' + draft.date.slice(4) + '</strong> DEC</span>'
      : '<span class="type-icon ' + draft.color + '" aria-hidden="true">' + draft.glyph + '</span>';
    return '<button class="sample-row" data-draft="' + index + '">' + icon +
      '<span class="sample-copy"><strong>' + draft.title + '</strong><small>' + draft.channel + '</small></span>' +
      '<span class="row-date">' + (view === 'calendar' ? '9:00 AM' : draft.date) + '</span></button>';
  }).join('');
}

views.forEach(option => option.addEventListener('click', () => render(option.dataset.view)));
content.addEventListener('click', event => {
  const button = event.target.closest('[data-draft]');
  if (!button) return;
  opener = button;
  const draft = drafts[Number(button.dataset.draft)];
  document.getElementById('draft-format').textContent = draft.channel + ' · ' + draft.date;
  document.getElementById('draft-title').textContent = draft.title;
  document.getElementById('copy-label').textContent = draft.channel === 'Email campaign' ? 'Email copy' : 'Caption';
  document.getElementById('draft-copy').textContent = draft.copy;
  document.getElementById('details-label').textContent = draft.label;
  document.getElementById('draft-details').textContent = draft.details;
  preview.showModal();
});

document.getElementById('close-draft').addEventListener('click', () => preview.close());
preview.addEventListener('close', () => opener?.focus());
render('drafts');

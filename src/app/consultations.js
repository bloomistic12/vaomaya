function renderWays() {
  $('practice').textContent = rites[petal];
  $('action').textContent = paths[pathIndex][2][petal];
}
function online() {
  show(
    'Connect with Nealum',
    '<p>Choose a private online session or a meeting.</p><div class="flex">' +
      btn('Online', 'sessionEnquiry(0)') +
      btn('In person', 'sessionEnquiry(1)', 'outline') +
      btn('Follow-up', 'sessionEnquiry(2)', 'outline') +
      '</div>' +
      contactLine(),
    'One-to-one guidance',
  );
}
function contactLine() {
  return (
    '<p class="contact">' +
    (whatsappNumber
      ? 'WhatsApp +' + whatsappNumber
      : 'Choose Nealum in WhatsApp or copy your enquiry to share separately.') +
    '</p>'
  );
}
function sessionEnquiry(i) {
  requestInfo(
    false,
    [
      'a private online session',
      'an in-person session',
      'a follow-up session to review my progress',
    ][i],
  );
}
function paidReport() {
  show(
    'Personal report',
    '<p>Nealum looks at the four areas and any questions shared with her.</p><div class="note"><b>Inside the paid report</b><ul><li>Patterns in the answers and possible triggers</li><li>Guidance for each question</li><li>A personal ritual and seven practical steps</li><li>Optional products and follow-up support</li></ul></div><p>Ask about the fee and timing first. Answers stay private unless shared.</p><div class="flex">' +
      btn('Request a quote', 'quote()') +
      btn('Private session', 'online()', 'outline') +
      '</div>',
    'Paid · Personal review',
  );
}
function quote() {
  requestInfo(false, 'the paid personal report. How can I share my questions and assessment?');
  if (historyPlan) {
    const b = document.createElement('button');
    b.className = 'outline';
    b.textContent = 'Add my answers';
    b.onclick = () => {
      $('msg').value +=
        '\n' +
        groups
          .map(
            (g, i) =>
              vaTranslate(areas[i]) +
              '\n' +
              g
                .map(([q], j) => vaTranslate(q) + ' — ' + vaTranslate(scale[answers[i * 5 + j]]))
                .join('\n'),
          )
          .join('\n\n');
      b.remove();
    };
    $('msg').before(b);
  }
}
let checkNotes = ['', '', '', ''];
function reviewWeek() {
  show(
    'Progress check-in',
    [
      'Which practice or product felt worth trying?',
      'How did it feel?',
      'What changed, even a little?',
      'What still needs attention?',
    ]
      .map(
        (t, i) =>
          '<label for="review' +
          i +
          '">' +
          t +
          '</label><textarea id="review' +
          i +
          '" rows="2" maxlength="300" oninput="checkNotes[' +
          i +
          ']=this.value"></textarea>',
      )
      .join('') +
      '<p>Notes stay in this tab.</p>' +
      btn('Draft follow-up', 'followDraft()'),
    'Four weeks of reflection',
  );
  checkNotes.forEach((x, i) => ($('review' + i).value = x));
}
function followDraft() {
  sessionEnquiry(2);
  $('msg').value += '\n' + checkNotes.filter(Boolean).join('\n');
}
renderWays();

const guideProfile = { affiliations: [], testimonials: [] };
for (const name of guideProfile.affiliations) {
  const tag = document.createElement('p');
  tag.textContent = name;
  $('credentials').append(tag);
}
for (const entry of guideProfile.testimonials) {
  const note = document.createElement('blockquote');
  note.textContent = '“' + entry.quote + '” — ' + entry.author;
  $('credentials').append(note);
}

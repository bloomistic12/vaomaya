let openingFocus = 0;
const landing = $('consult').innerHTML;
function homeReading(focus = false) {
  $('consult').innerHTML = landing;
  $('thoughts').innerHTML = readings
    .map(
      ([title, icon], i) =>
        '<button onclick="openPath(' +
        i +
        ')"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="' +
        icon +
        '"/></svg><div class="thoughtCopy">' +
        title +
        '<small>' +
        heartAreas[i] +
        '</small></div><span>+</span></button>',
    )
    .join('');
  if (focus) $('thoughts').children[openingFocus].focus();
}
function openPath(i) {
  openingFocus = i;
  selectPath(i);
  const [title, , ...options] = readings[i];
  $('consult').innerHTML =
    '<button class="back" onclick="homeReading(true)">Back</button><h2 tabindex="-1">' +
    title +
    '</h2><div class="heartArea">' +
    heartAreas[i] +
    '</div><div id="thoughts" class="intentions">' +
    options
      .map(([t], j) => '<button onclick="readNote(' + j + ')">' + t + '<span>+</span></button>')
      .join('') +
    '</div>';
  focusNote();
}
function focusNote() {
  $('consult').querySelector('h2').focus({ preventScroll: true });
  if ($('consult').getBoundingClientRect().top < 60) $('welcome').scrollIntoView();
}
function readNote(j) {
  const [issue, title, reflection, act, sense] = readings[openingFocus][j + 2];
  selectPath(openingFocus);
  selectSense(sense);
  $('consult').innerHTML =
    '<button class="back" onclick="openPath(openingFocus)">Back</button><div class="byline">' +
    areas[pathIndex] +
    ' · ' +
    senses[sense] +
    '</div><h2 tabindex="-1">' +
    title +
    '</h2><p>' +
    reflection +
    '</p><div class="today"><b>Today</b><p>' +
    act +
    '</p></div><div class="flex"><a class="dark" href="#paths">Try the ' +
    senses[sense].toLowerCase() +
    ' practice</a><button class="under" onclick="previewSession()">See a sample session</button></div><button class="back" onclick="homeReading(true)">Start again</button>';
  focusNote();
}
homeReading();

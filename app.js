// Update the footer year
document.addEventListener('DOMContentLoaded', () => {
  const year = document.getElementById('year');

  if (year) {
    year.textContent = new Date().getFullYear();
  }
});

// Read and validate numeric input
function num(id) {
  const element = document.getElementById(id);

  if (!element || element.value.trim() === '') {
    return NaN;
  }

  const value = Number(element.value);

  return Number.isFinite(value) ? value : NaN;
}

// Display calculator results safely
function show(id, value, help = '') {
  const element = document.getElementById(id);

  if (!element) return;

  element.replaceChildren();

  const resultValue = document.createElement('div');
  resultValue.className = 'result-value';
  resultValue.textContent = value;

  const resultHelp = document.createElement('div');
  resultHelp.className = 'result-help';
  resultHelp.textContent = help;

  element.append(resultValue, resultHelp);
}

// 1. Percentage Calculator
function percentage() {
  const obtained = num('obtained');
  const total = num('total');

  if (
    !Number.isFinite(obtained) ||
    !Number.isFinite(total) ||
    total <= 0 ||
    obtained < 0 ||
    obtained > total
  ) {
    show(
      'result',
      'Check your inputs',
      'Enter obtained marks between 0 and the total marks. Total marks must be greater than 0.'
    );
    return;
  }

  const result = (obtained / total) * 100;

  show(
    'result',
    result.toFixed(2) + '%',
    `${obtained} out of ${total} marks.`
  );
}

// 2. CGPA Calculator
function cgpa() {
  const input = document.getElementById('cgpas');

  if (!input || input.value.trim() === '') {
    show(
      'result',
      'Enter CGPAs',
      'Enter semester CGPAs separated by commas or spaces.'
    );
    return;
  }

  const parts = input.value.trim().split(/[,\s]+/);
  const values = parts.map(Number);

  if (
    values.some(value => !Number.isFinite(value) || value < 0)
  ) {
    show(
      'result',
      'Invalid CGPA',
      'Enter only valid non-negative numbers.'
    );
    return;
  }

  const average =
    values.reduce((sum, value) => sum + value, 0) / values.length;

  show(
    'result',
    average.toFixed(2),
    `Simple average of ${values.length} semester value(s). Check your institution's official CGPA calculation rules.`
  );
}

// 3. Age Calculator
function age() {
  const input = document.getElementById('birthdate');

  if (!input || !input.value) {
    show('result', 'Choose a date', 'Enter your date of birth.');
    return;
  }

  const dob = new Date(input.value + 'T00:00:00');
  const today = new Date();

  if (Number.isNaN(dob.getTime()) || dob > today) {
    show(
      'result',
      'Invalid date',
      'Enter a valid date that is not in the future.'
    );
    return;
  }

  let years = today.getFullYear() - dob.getFullYear();
  let months = today.getMonth() - dob.getMonth();
  let days = today.getDate() - dob.getDate();

  if (days < 0) {
    months--;
    days += new Date(
      today.getFullYear(),
      today.getMonth(),
      0
    ).getDate();
  }

  if (months < 0) {
    years--;
    months += 12;
  }

  show(
    'result',
    `${years} years`,
    `${months} months and ${days} days.`
  );
}

// 4. Word Counter
function words() {
  const input = document.getElementById('text-input');

  if (!input) return;

  const text = input.value;
  const trimmed = text.trim();

  const wordCount = trimmed
    ? trimmed.split(/\s+/).length
    : 0;

  const characters = text.length;
  const charactersWithoutSpaces = text.replace(/\s/g, '').length;

  const readingTime = wordCount
    ? Math.max(1, Math.ceil(wordCount / 200))
    : 0;

  const result = document.getElementById('result');

  if (!result) return;

  result.replaceChildren();

  const heading = document.createElement('div');
  heading.className = 'result-value';
  heading.textContent = `${wordCount} words`;

  const help = document.createElement('div');
  help.className = 'result-help';

  const list = document.createElement('div');
  list.className = 'result-list';

  const items = [
    ['Characters (with spaces)', characters],
    ['Characters (without spaces)', charactersWithoutSpaces],
    ['Estimated reading time', `${readingTime} min`]
  ];

  items.forEach(([label, value]) => {
    const row = document.createElement('div');
    const name = document.createElement('span');
    const number = document.createElement('strong');

    name.textContent = label;
    number.textContent = value;

    row.append(name, number);
    list.appendChild(row);
  });

  help.appendChild(list);
  result.append(heading, help);
}

// 5. Study Time Calculator
function studytime() {
  const sessions = num('sessions');
  const minutes = num('minutes');
  const breaks = num('breaks');

  if (
    !Number.isInteger(sessions) ||
    !Number.isFinite(minutes) ||
    !Number.isFinite(breaks) ||
    sessions <= 0 ||
    minutes <= 0 ||
    breaks < 0
  ) {
    show(
      'result',
      'Check your inputs',
      'Enter at least 1 session, positive study minutes and zero or more break minutes.'
    );
    return;
  }

  const focusMinutes = sessions * minutes;
  const breakMinutes = Math.max(0, sessions - 1) * breaks;
  const totalMinutes = focusMinutes + breakMinutes;

  show(
    'result',
    `${(focusMinutes / 60).toFixed(2)} hours focused`,
    `${focusMinutes} focused minutes. Total planned time including breaks: ${totalMinutes} minutes.`
  );
}

// 6. Marks Calculator
function marks() {
  const obtained = num('marks-obtained');
  const total = num('marks-total');

  if (
    !Number.isFinite(obtained) ||
    !Number.isFinite(total) ||
    total <= 0 ||
    obtained < 0 ||
    obtained > total
  ) {
    show(
      'result',
      'Check your inputs',
      'Obtained marks must be between 0 and the total marks. Total marks must be greater than 0.'
    );
    return;
  }

  const percentageValue = (obtained / total) * 100;

  show(
    'result',
    `${percentageValue.toFixed(2)}%`,
    `${obtained} out of ${total} marks.`
  );
}


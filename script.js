let questions = [];
let current = 0;
let answered = false;

fetch('questions.json')
  .then(res => res.json())
  .then(data => {
    questions = data;
    document.getElementById('totalQ').textContent = questions.length;
    loadQ();
  })
  .catch(err => {
    document.getElementById('errorBox').innerHTML = 'Error loading questions.json';
    document.getElementById('errorBox').style.display = 'block';
  });

function loadQ() {
  answered = false;
  document.getElementById('errorBox').style.display = 'none';
  
  const q = questions[current];
  document.getElementById('questionBox').innerHTML = `<div>${current + 1}. ${q.question}</div>`;

  let html = '';
  q.options.forEach((opt, i) => {
    if (opt.trim()) {
      html += `<div class="option" onclick="check(${i}, this)">${opt}</div>`;
    }
  });
  document.getElementById('optionsBox').innerHTML = html;
  
  document.getElementById('currentQ').textContent = current + 1;
  document.getElementById('prevBtn').disabled = current === 0;
  document.getElementById('nextBtn').disabled = current === questions.length - 1;
}

function check(index, el) {
  if (answered) return;
  answered = true;

  const correct = 0; // First option (Column 3) is always correct
  const options = document.querySelectorAll('.option');

  options[correct].classList.add('correct');
  if (index !== correct) {
    el.classList.add('wrong');
  }
}

function nextQ() {
  if (current < questions.length - 1) {
    current++;
    loadQ();
  }
}

function prevQ() {
  if (current > 0) {
    current--;
    loadQ();
  }
}

function jumpQ() {
  const n = parseInt(document.getElementById('jumpInput').value) - 1;
  if (n >= 0 && n < questions.length) {
    current = n;
    loadQ();
  } else {
    document.getElementById('errorBox').innerHTML = 'Invalid question number!';
    document.getElementById('errorBox').style.display = 'block';
  }
}

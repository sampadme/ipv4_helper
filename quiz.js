// quiz.js

document.getElementById('ipType').addEventListener('change', function() {
    const manual = this.value === 'manual';
    document.getElementById('manualIp').disabled = !manual;
    document.getElementById('manualCidr').disabled = !manual;
});

document.getElementById('startQuizBtn').addEventListener('click', generateQuiz);
document.getElementById('checkAllBtn').addEventListener('click', checkAllAnswers);

// Generate random IP
function randomIp() {
    return `${Math.floor(Math.random()*223)+1}.${Math.floor(Math.random()*256)}.${Math.floor(Math.random()*256)}.${Math.floor(Math.random()*256)}`;
}

// Generate quiz table
function generateQuiz() {
    const type = document.getElementById('ipType').value;
    let ip, cidr;

    if (type === 'random') {
        ip = randomIp();
        cidr = Math.floor(Math.random() * (30 - 8 + 1)) + 8;
        document.getElementById('randomDisplay').innerText = `Random IP: ${ip}/${cidr}`;
    } else {
        ip = document.getElementById('manualIp').value;
        cidr = parseInt(document.getElementById('manualCidr').value);
        document.getElementById('randomDisplay').innerText = '';
        if (!ip || isNaN(cidr)) return alert('Enter valid IP and CIDR');
    }

    window.quizData = ipv4Calculator(ip, cidr);

    const tbody = document.querySelector('#quizTable tbody');
    tbody.innerHTML = '';

    for (const section in window.quizData) {
        for (const key in window.quizData[section]) {
            const row = document.createElement('tr');
            // Animation for row appearance
            row.style.opacity = 0;
            setTimeout(() => { row.style.transition = "opacity 0.7s"; row.style.opacity = 1; }, 60);

            // Field name with hint icon (ℹ) inline
            const fieldCell = document.createElement('td');
            fieldCell.setAttribute('data-label', 'Field');
            fieldCell.style.whiteSpace = 'nowrap';
            fieldCell.style.position = 'relative';

            // Field label
            const fieldLabel = document.createElement('span');
            fieldLabel.innerText = key;

            // Hint icon
            const hintIcon = document.createElement('span');
            hintIcon.innerText = ' ℹ';
            hintIcon.className = 'hint-icon';
            hintIcon.style.cursor = 'pointer';

            // Hint text popup
            const hintText = document.createElement('div');
            hintText.className = 'hint-text';
            hintText.innerText = ipv4Tips[key] || 'No tutorial available';

            hintIcon.onclick = function(e) {
                // Hide all other hints
                document.querySelectorAll('.hint-text.active').forEach(el => {
                    if (el !== hintText) el.classList.remove('active');
                });
                hintText.classList.toggle('active');
                e.stopPropagation();
            };

            fieldCell.appendChild(fieldLabel);
            fieldCell.appendChild(hintIcon);
            fieldCell.appendChild(hintText);

            // User input
            const inputCell = document.createElement('td');
            inputCell.setAttribute('data-label', 'Your Answer');
            const input = document.createElement('input');
            input.className = 'answer';
            input.dataset.correct = window.quizData[section][key];
            inputCell.appendChild(input);

            // Correct answer display
            const resultCell = document.createElement('td');
            resultCell.setAttribute('data-label', 'Correct Answer');
            const resultInput = document.createElement('input');
            resultInput.className = 'result';
            resultInput.readOnly = true;
            resultCell.appendChild(resultInput);

            // Check / Show buttons
            const checkCell = document.createElement('td');
            checkCell.setAttribute('data-label', 'Check / Show');
            const btnFlex = document.createElement('div');
            btnFlex.style.display = 'flex';
            btnFlex.style.alignItems = 'center';
            btnFlex.style.gap = '10px';

            const checkBtn = document.createElement('button');
            checkBtn.innerText = 'Check';
            checkBtn.className = 'show-btn';
            checkBtn.onclick = function() {
                if (input.value.trim() === input.dataset.correct) {
                    input.classList.add('correct'); input.classList.remove('wrong');
                } else {
                    input.classList.add('wrong'); input.classList.remove('correct');
                }
                input.disabled = true;
                resultInput.value = input.dataset.correct;
                updateScore();
            };

            const showBtn = document.createElement('button');
            showBtn.innerText = 'Show';
            showBtn.className = 'show-btn';
            showBtn.onclick = function() {
                input.classList.add('wrong'); input.classList.remove('correct');
                input.disabled = true;
                resultInput.value = input.dataset.correct;
                updateScore();
            };

            btnFlex.appendChild(checkBtn);
            btnFlex.appendChild(showBtn);
            checkCell.appendChild(btnFlex);

            // Append row: field (with hint), input, result, check/show
            row.appendChild(fieldCell);
            row.appendChild(inputCell);
            row.appendChild(resultCell);
            row.appendChild(checkCell);
            tbody.appendChild(row);
        }
    }
    // Hide hints when clicking outside
    document.body.onclick = function() {
        document.querySelectorAll('.hint-text.active').forEach(el => el.classList.remove('active'));
    };
    updateScore();
}

// Check all answers
function checkAllAnswers() {
    const inputs = document.querySelectorAll('input.answer');
    inputs.forEach(input => {
        if (!input.disabled) {
            const resultInput = input.parentElement.nextSibling.firstChild;
            if (input.value.trim() === input.dataset.correct) {
                input.classList.add('correct'); input.classList.remove('wrong');
            } else {
                input.classList.add('wrong'); input.classList.remove('correct');
            }
            input.disabled = true;
            resultInput.value = input.dataset.correct;
        }
    });
    updateScore();
}

// Update live score
function updateScore() {
    const inputs = document.querySelectorAll('input.answer');
    let correctCount = 0;
    let total = 0;
    inputs.forEach(input => {
        if (input.disabled) {
            total++;
            if (input.classList.contains('correct')) correctCount++;
        }
    });
    const scoreText = `Score: ${correctCount} / ${total}`;
    document.getElementById('score').innerText = scoreText;
    const scoreTop = document.getElementById('score-top');
    if (scoreTop) scoreTop.innerText = scoreText;
}

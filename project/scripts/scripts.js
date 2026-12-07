// Sidebar Menu
const menuBtn = document.querySelector('#menu-btn');
const sideNav = document.querySelector('#sideNav');

menuBtn.addEventListener('click', () => {
    sideNav.classList.toggle('open');
    menuBtn.textContent = sideNav.classList.contains('open') ? '✕' : '☰';
});


// Sample Music Mixer Section
const audioCtx = new AudioContext();
const rows = document.querySelectorAll('.track-row');
const masterBtn = document.querySelector('#master-toggle');
let isStarted = false;

// Load Audio Files Into Memory
async function setupTrack(row) {
    const audioTag = row.querySelector('.track-audio');
    const toggleBtn = row.querySelector('.toggle-btn');

    const response = await fetch(audioTag.src);
    const data = await response.arrayBuffer();
    const sound = await audioCtx.decodeAudioData(data);

    // Start Muted By Default
    const volume = audioCtx.createGain();
    volume.gain.value = 0;
    volume.connect(audioCtx.destination);

    const player = audioCtx.createBufferSource();
    player.buffer = sound;
    player.loop = true;
    player.connect(volume);

    // ON/OFF Mute Toggle
    toggleBtn.addEventListener('click', () => {
        row.classList.toggle('muted');

        if (row.classList.contains('muted')) {
            volume.gain.setTargetAtTime(0, audioCtx.currentTime, 0.015);
            toggleBtn.textContent = 'OFF';
        } else {
            volume.gain.setTargetAtTime(1, audioCtx.currentTime, 0.015);
            toggleBtn.textContent = 'ON';
        }
    });

    return player;
}

// Track Rows
const players = [];
rows.forEach(async row => {
    const player = await setupTrack(row);
    players.push(player);
});

// Master "Play/Pause All" Button
if (masterBtn) {
    masterBtn.addEventListener('click', () => {
        if (masterBtn.textContent.includes('PLAY')) {
            audioCtx.resume();
            if (isStarted === false) {
                players.forEach(player => player.start(0));
                isStarted = true;
            }
            masterBtn.textContent = '❚❚ PAUSE ALL';
        } else {
            audioCtx.suspend();
            masterBtn.textContent = '▶ PLAY ALL';
        }
    });
}

// Feedback Page Section
const feedbackForm = document.querySelector('#feedback-form');
const feedbackList = document.querySelector('#feedback-list');

let savedFeedback = JSON.parse(localStorage.getItem('audhesiveFeedback')) || [];

function displayFeedback() {
    let html = "";
    savedFeedback.forEach(item => {
        html += `
            <article class="feedback-card">
                <h3>${item.name} (${item.rating}/5 ★)</h3>
                <p><strong>Favorite:</strong> ${item.layer}</p>
                <p><strong>Tried:</strong> ${item.layersTried}</p>
                <p>${item.comment}</p>
            </article>
        `;
    });
    feedbackList.innerHTML = html;
}

if (feedbackForm) {
    displayFeedback();

    feedbackForm.addEventListener('submit', event => {
        event.preventDefault();

        const checked = [];
        document.querySelectorAll('input[name="layersTried"]:checked').forEach(box => {
            checked.push(box.value);
        });

        const newEntry = {
            name: document.querySelector('#user-name').value,
            layer: document.querySelector('#fav-layer').value,
            rating: document.querySelector('input[name="rating"]:checked').value,
            layersTried: checked.join(', ') || 'None',
            comment: document.querySelector('#comments').value
        };

        savedFeedback.push(newEntry);
        localStorage.setItem('audhesiveFeedback', JSON.stringify(savedFeedback));

        displayFeedback();
        feedbackForm.reset();
    });
}
/* MUSIC */
// Music player functionality
const music = document.getElementById("bgMusic");
let isPlaying = localStorage.getItem('musicPlaying') === 'true';

// Initialize music state
function initMusic() {
    // Set volume and mute state
    music.volume = 0.3; // Lower volume for background music
    music.loop = true;
    
    // Restore playback position if available
    const savedTime = parseFloat(localStorage.getItem("musicTime")) || 0;
    const wasPlaying = localStorage.getItem('musicPlaying') === 'true';
    
    if (savedTime) {
        music.currentTime = savedTime;
    }
    
    // Auto-play if it was playing before
    if (wasPlaying) {
        const playPromise = music.play();
        if (playPromise !== undefined) {
            playPromise.catch(() => {
                // Auto-play was prevented, update UI
                updateMusicButton();
            });
        }
    }
    
    updateMusicButton();
}

// Toggle play/pause
function toggleMusic() {
    if (music.paused) {
        const playPromise = music.play();
        if (playPromise !== undefined) {
            playPromise.catch(error => {
                console.log("Playback failed:", error);
            });
        }
        isPlaying = true;
    } else {
        music.pause();
        isPlaying = false;
    }
    
    // Save playback state
    localStorage.setItem('musicPlaying', isPlaying);
    updateMusicButton();
}

// Update music button icon
function updateMusicButton() {
    const musicBtn = document.querySelector('.music-control');
    if (!musicBtn) return;
    
    if (music.paused) {
        musicBtn.innerHTML = '&#x1F515;';
        musicBtn.title = 'Play music';
    } else {
        musicBtn.innerHTML = '&#x1F50A;';
        musicBtn.title = 'Pause music';
    }
}

// Save music time when leaving the page
function saveMusicState() {
    if (!isNaN(music.duration)) {
        localStorage.setItem("musicTime", music.currentTime);
    }
}

// Initialize when document is ready
document.addEventListener('DOMContentLoaded', () => {
    // Add music control button if it doesn't exist
    if (!document.querySelector('.music-control')) {
        const musicBtn = document.createElement('button');
        musicBtn.className = 'music-control';
        musicBtn.onclick = toggleMusic;
        musicBtn.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            width: 50px;
            height: 50px;
            border-radius: 50%;
            background: rgba(255, 192, 203, 0.7);
            border: 2px solid white;
            color: white;
            font-size: 24px;
            cursor: pointer;
            z-index: 1000;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.3s ease;
        `;
        musicBtn.addEventListener('mouseover', () => {
            musicBtn.style.transform = 'scale(1.1)';
            musicBtn.style.background = 'rgba(255, 105, 180, 0.9)';
        });
        musicBtn.addEventListener('mouseout', () => {
            musicBtn.style.transform = 'scale(1)';
            musicBtn.style.background = 'rgba(255, 192, 203, 0.7)';
        });
        document.body.appendChild(musicBtn);
    }
    
    // Initialize music
    initMusic();
});

// Save state when page is unloaded
window.addEventListener('beforeunload', saveMusicState);

// Handle page visibility changes
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        saveMusicState();
    } else if (isPlaying) {
        const playPromise = music.play();
        if (playPromise !== undefined) {
            playPromise.catch(() => {
                // Auto-play was prevented
                isPlaying = false;
                updateMusicButton();
            });
        }
    }
});

// Handle page navigation
window.addEventListener('pageshow', (event) => {
    // Check if this is a back/forward navigation
    if (event.persisted) {
        initMusic();
    }
});

function goBack(){
    window.location.href="story.html";
}
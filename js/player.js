// --- NETFLIX WATCHING SPECIAL PLAYER CONTROLLER ---

// 1. Dynamic Web Audio API click sound for player
let audioCtx = null;

function initAudio() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
}

function playClickSound() {
  initAudio();
  const now = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  
  osc.type = 'sine';
  osc.frequency.setValueAtTime(320, now);
  osc.frequency.exponentialRampToValueAtTime(80, now + 0.08);
  
  gain.gain.setValueAtTime(0.15, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
  
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  
  osc.start(now);
  osc.stop(now + 0.1);
}

function playEndingSwellSound() {
  initAudio();
  const now = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(130.81, now); // Low C
  osc.frequency.linearRampToValueAtTime(261.63, now + 1.2); // Mid C
  
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(0.4, now + 0.5);
  gain.gain.exponentialRampToValueAtTime(0.2, now + 1.0);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 3.0);
  
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  
  osc.start(now);
  osc.stop(now + 3.0);

  // Soft high warm chord
  const freqs = [329.63, 392.00, 523.25]; // E, G, C chord
  freqs.forEach((freq) => {
    const o = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(freq, now + 0.3);
    g.gain.setValueAtTime(0.001, now + 0.3);
    g.gain.exponentialRampToValueAtTime(0.1, now + 0.8);
    g.gain.exponentialRampToValueAtTime(0.001, now + 2.5);
    o.connect(g);
    g.connect(audioCtx.destination);
    o.start(now + 0.3);
    o.stop(now + 2.5);
  });
}

// 2. Auto-Play & Video Ended Logic
window.addEventListener('DOMContentLoaded', () => {
  const video = document.getElementById('birthday-video');
  const endingScreen = document.getElementById('ending-screen');
  const transitionFlash = document.getElementById('screen-transition-flash');
  const endingHomeBtn = document.getElementById('ending-home-btn');
  const playerBackBtn = document.getElementById('player-back-trigger');

  // Attempt to autoplay the video on page load
  if (video) {
    video.play().catch(error => {
      console.log("Autoplay blocked by browser. Awaiting user interaction.", error);
      // Modern browsers might block it, but since the user clicks the play button on index.html
      // to change location to here, it will play correctly.
    });

    // Event listener: Video Ended
    video.addEventListener('ended', () => {
      // Play warm ending ambient synth swell
      playEndingSwellSound();

      // Show ending screen container
      endingScreen.style.display = 'flex';
      
      // Smooth fade-in
      setTimeout(() => {
        endingScreen.style.opacity = '1';
        // Run particle animation
        initEndingParticles();
      }, 100);
    });
  }

  // Handle Home Redirections
  if (endingHomeBtn) {
    endingHomeBtn.addEventListener('click', (e) => {
      e.preventDefault();
      playClickSound();
      
      transitionFlash.style.opacity = '0.9';
      setTimeout(() => {
        window.location.href = '../index.html';
      }, 500);
    });
  }

  if (playerBackBtn) {
    playerBackBtn.addEventListener('click', (e) => {
      e.preventDefault();
      playClickSound();
      
      transitionFlash.style.opacity = '0.9';
      setTimeout(() => {
        window.location.href = '../index.html';
      }, 500);
    });
  }
});


// 3. Floating Hearts & Glow Lights Particle System for Ending Screen
let endingParticles = [];
let endingAnimFrameId = null;

function initEndingParticles() {
  const canvas = document.getElementById('ending-particle-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  endingParticles = [];
  const maxParticles = 50;

  for (let i = 0; i < maxParticles; i++) {
    endingParticles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height + canvas.height, // Start from bottom
      size: Math.random() * 8 + 3,
      opacity: Math.random() * 0.4 + 0.1,
      speedY: -(Math.random() * 1.0 + 0.4), // Float upwards
      speedX: (Math.random() * 0.4 - 0.2),
      isHeart: Math.random() > 0.5, // 50% hearts, 50% circular fairy dust
      color: Math.random() > 0.4 ? '#E50914' : '#FFD700', // Red and Golden warm sparkles
      pulseSpeed: Math.random() * 0.02 + 0.005,
      pulseDir: 1
    });
  }

  // Draw heart helper
  function drawHeart(ctx, x, y, size) {
    ctx.beginPath();
    ctx.moveTo(x, y + size / 4);
    ctx.quadraticCurveTo(x, y, x + size / 2, y);
    ctx.quadraticCurveTo(x + size, y, x + size, y + size / 3);
    ctx.quadraticCurveTo(x + size, y + size * 2/3, x + size / 2, y + size);
    ctx.quadraticCurveTo(x, y + size * 2/3, x, y + size / 4);
    ctx.closePath();
    ctx.fill();
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    endingParticles.forEach(p => {
      // Glow effect for ending particles
      ctx.shadowBlur = 10;
      ctx.shadowColor = p.color;

      ctx.beginPath();
      ctx.fillStyle = p.color;
      ctx.globalAlpha = p.opacity;

      if (p.isHeart) {
        drawHeart(ctx, p.x, p.y, p.size);
      } else {
        ctx.arc(p.x, p.y, p.size / 2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Reset shadow blur
      ctx.shadowBlur = 0;

      // Update positions
      p.y += p.speedY;
      p.x += p.speedX;

      // Slowly pulse opacity
      p.opacity += p.pulseSpeed * p.pulseDir;
      if (p.opacity > 0.7 || p.opacity < 0.1) {
        p.pulseDir *= -1;
      }

      // Reset offscreen
      if (p.y < -30) {
        p.y = canvas.height + 30;
        p.x = Math.random() * canvas.width;
      }
    });

    ctx.globalAlpha = 1.0;
    endingAnimFrameId = requestAnimationFrame(animate);
  }

  if (endingAnimFrameId) {
    cancelAnimationFrame(endingAnimFrameId);
  }
  
  animate();
}

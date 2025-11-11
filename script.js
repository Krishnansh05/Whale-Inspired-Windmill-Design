const rotor = document.getElementById('rotor');
const statusSpan = document.getElementById('status');
const powerSpan = document.getElementById('power');
const effBar = document.getElementById('effBar');
const effValue = document.getElementById('effValue');
const blades = [document.getElementById('blade1'), document.getElementById('blade2'), document.getElementById('blade3')];
const darkToggle = document.getElementById('darkModeToggle');
const windSpeedInput = document.getElementById('windSpeed');
const effTooltip = document.getElementById('effTooltip');

let isRunning = false;
let powerOutput = 0;
let currentEfficiency = 0.0;
let targetEfficiency = 1.0;
let rotorSpeed = 2;
let interval;

// Audio
const turbineSound = new Audio('https://freesound.org/data/previews/522/522968_9617904-lq.mp3');
turbineSound.loop = true;
turbineSound.volume = 0.2;

function startSimulation() {
  if (isRunning) return;
  isRunning = true;
  rotor.classList.add('rotating');
  statusSpan.textContent = 'Running';
  turbineSound.play();

  currentEfficiency = 0.0;
  effBar.style.width = '0%';
  effValue.textContent = '0%';

  updatePower();
}

function stopSimulation() {
  if (!isRunning) return;
  isRunning = false;
  rotor.classList.remove('rotating');
  statusSpan.textContent = 'Stopped';
  clearInterval(interval);
  powerOutput = 0;
  powerSpan.textContent = powerOutput.toFixed(1);
  turbineSound.pause();

  currentEfficiency = 0;
  effBar.style.width = '0%';
  effValue.textContent = '—';
  windSpeedInput.value = 2;
  rotorSpeed = 2;
}

function smoothEfficiencyUpdate() {
  const diff = targetEfficiency - currentEfficiency;
  if (Math.abs(diff) < 0.005) return;
  currentEfficiency += diff * 0.03;
  effBar.style.width = `${(currentEfficiency / 1.5) * 100}%`;
  effValue.textContent = `${Math.round(currentEfficiency * 100)}%`;
}

function updatePower() {
  clearInterval(interval);
  interval = setInterval(() => {
    if (!isRunning) return;
    smoothEfficiencyUpdate();

    powerOutput += currentEfficiency * 0.4 * rotorSpeed;
    if (powerOutput > 50 * currentEfficiency) powerOutput = 0;
    powerSpan.textContent = powerOutput.toFixed(1);

    rotor.style.animationDuration = `${2 / rotorSpeed}s`;

    document.querySelectorAll('.air').forEach((air, idx) => {
      air.style.animationDuration = `${3 / rotorSpeed + idx * 0.2}s`;
    });
  }, 50);
}

function toggleTubercles() {
  const isEnabled = document.getElementById('tuberclesToggle').checked;
  blades.forEach(blade => {
    if (isEnabled) blade.classList.add('tubercles-enabled');
    else blade.classList.remove('tubercles-enabled');
  });

  targetEfficiency = isEnabled ? 1.3 : 1.0;
  effTooltip.textContent = isEnabled ? "Tubercles improve efficiency" : "Tubercles disabled";
}

function toggleDarkMode() {
  document.body.classList.toggle('dark-mode', darkToggle.checked);
}

windSpeedInput.addEventListener('input', () => {
  rotorSpeed = parseFloat(windSpeedInput.value);
});

// FAQ toggle functionality
document.querySelectorAll('.faq-item').forEach(item => {
  item.querySelector('.faq-question').addEventListener('click', () => {
    item.classList.toggle('open');
  });
});

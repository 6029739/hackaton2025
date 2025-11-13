// Systeem status
let systemState = 'idle'; // 'idle', 'pumping', 'generating'
let upperWaterLevel = 75; // Percentage (0-100)
let lowerWaterLevel = 25; // Percentage (0-100)
let animationInterval = null;
let windPower = 3; // 0-5 (0 = geen wind, 5 = zeer harde wind)
let windInterval = null;

// DOM elementen
const upperWater = document.getElementById('upper-water');
const lowerWater = document.getElementById('lower-water');
const waterFlow = document.getElementById('water-flow');
const turbineIcon = document.querySelector('.turbine-icon');
const pumpIcon = document.querySelector('.pump-icon');
const facilityLabel = document.getElementById('facility-label');
const systemStatus = document.getElementById('system-status');
const waterLevel = document.getElementById('water-level');
const energyDemand = document.getElementById('energy-demand');
const windPowerDisplay = document.getElementById('wind-power');
const pumpBtn = document.getElementById('pump-btn');
const generateBtn = document.getElementById('generate-btn');
const stopBtn = document.getElementById('stop-btn');
const blades1 = document.getElementById('blades-1');
const blades2 = document.getElementById('blades-2');
const blades3 = document.getElementById('blades-3');

// Initialiseer de water levels
updateWaterLevels();

// Initialiseer windmolens
initWindmills();
updateWindmills();

// Start wind simulatie
startWindSimulation();

function updateWaterLevels() {
    // Zorg dat water altijd boven de oever blijft (minimaal 10% voor oever)
    const upperHeight = Math.max(10, upperWaterLevel);
    const lowerHeight = Math.max(10, lowerWaterLevel);
    
    upperWater.style.height = upperHeight + '%';
    lowerWater.style.height = lowerHeight + '%';
    waterLevel.textContent = Math.round(upperWaterLevel) + '%';
}

function startPumping() {
    if (systemState === 'pumping') return;
    
    stopSystem();
    systemState = 'pumping';
    
    // Update UI
    systemStatus.textContent = '⬆️ Energie Opslaan';
    systemStatus.style.color = '#3498db';
    energyDemand.textContent = windPower >= 3 ? 'Laag (Windenergie)' : 'Laag (Overschot)';
    energyDemand.style.color = '#27ae60';
    
    // Activate pump icon
    pumpIcon.classList.add('active');
    turbineIcon.classList.remove('active');
    facilityLabel.textContent = 'Pomp Actief → Opslaan';
    
    // Update buttons
    pumpBtn.classList.add('active');
    generateBtn.disabled = true;
    stopBtn.disabled = false;
    
    // Start water flow animation (upward)
    waterFlow.classList.add('active', 'up');
    waterFlow.classList.remove('down');
    
    // Start water level changes
    animationInterval = setInterval(() => {
        if (lowerWaterLevel > 10 && upperWaterLevel < 95) {
            lowerWaterLevel -= 0.5;
            upperWaterLevel += 0.4; // 80% efficiency
            updateWaterLevels();
        } else {
            stopSystem();
            alert('Water niveau limiet bereikt!');
        }
    }, 100);
    
    // Add flowing animation to water
    upperWater.classList.add('flowing');
    lowerWater.classList.add('flowing');
}

function startGenerating() {
    if (systemState === 'generating') return;
    
    stopSystem();
    systemState = 'generating';
    
    // Update UI
    systemStatus.textContent = '⚡ Elektriciteit Genereren';
    systemStatus.style.color = '#e74c3c';
    energyDemand.textContent = 'Hoog (Vraag)';
    energyDemand.style.color = '#e74c3c';
    
    // Activate turbine icon
    turbineIcon.classList.add('active');
    pumpIcon.classList.remove('active');
    facilityLabel.textContent = 'Turbine Draait → Stroom';
    
    // Update buttons
    generateBtn.classList.add('active');
    pumpBtn.disabled = true;
    stopBtn.disabled = false;
    
    // Start water flow animation (downward)
    waterFlow.classList.add('active', 'down');
    waterFlow.classList.remove('up');
    
    // Start water level changes
    animationInterval = setInterval(() => {
        if (upperWaterLevel > 10 && lowerWaterLevel < 95) {
            upperWaterLevel -= 0.5;
            lowerWaterLevel += 0.4; // 80% efficiency
            updateWaterLevels();
        } else {
            stopSystem();
            alert('Water niveau limiet bereikt!');
        }
    }, 100);
    
    // Add flowing animation to water
    upperWater.classList.add('flowing');
    lowerWater.classList.add('flowing');
}

function stopSystem() {
    systemState = 'idle';
    
    // Stop animations
    if (animationInterval) {
        clearInterval(animationInterval);
        animationInterval = null;
    }
    
    // Update UI
    systemStatus.textContent = 'Inactief';
    systemStatus.style.color = '#7f8c8d';
    energyDemand.textContent = 'Normaal';
    energyDemand.style.color = '#34495e';
    
    // Deactivate icons
    turbineIcon.classList.remove('active');
    pumpIcon.classList.remove('active');
    facilityLabel.textContent = 'Turbine/Pomp';
    
    // Remove water flow
    waterFlow.classList.remove('active', 'up', 'down');
    
    // Remove flowing animation
    upperWater.classList.remove('flowing');
    lowerWater.classList.remove('flowing');
    
    // Update buttons
    pumpBtn.classList.remove('active');
    generateBtn.classList.remove('active');
    pumpBtn.disabled = false;
    generateBtn.disabled = false;
    stopBtn.disabled = true;
}

// Initialiseer stop button als disabled
stopBtn.disabled = true;

// Voeg touch event listeners toe voor betere mobiele ervaring
document.addEventListener('touchstart', function() {}, {passive: true});

// Windmolen functies
function initWindmills() {
    // Zet alle wieken op dezelfde snelheid
    updateWindmillSpeed(blades1, windPower);
    updateWindmillSpeed(blades2, windPower);
    updateWindmillSpeed(blades3, windPower);
}

function updateWindmillSpeed(bladesElement, windLevel) {
    // Verwijder alle snelheidsklassen
    bladesElement.classList.remove('stopped', 'slow', 'medium', 'fast', 'very-fast');
    
    if (windLevel === 0) {
        bladesElement.classList.add('stopped');
    } else if (windLevel === 1) {
        bladesElement.classList.add('slow');
    } else if (windLevel === 2) {
        bladesElement.classList.add('medium');
    } else if (windLevel === 3 || windLevel === 4) {
        bladesElement.classList.add('fast');
    } else if (windLevel === 5) {
        bladesElement.classList.add('very-fast');
    }
}

function updateWindmills() {
    updateWindmillSpeed(blades1, windPower);
    updateWindmillSpeed(blades2, windPower);
    updateWindmillSpeed(blades3, windPower);
}

function updateWindPowerDisplay() {
    const windLabels = ['Geen', 'Zwak', 'Matig', 'Sterk', 'Zeer Sterk', 'Stormachtig'];
    const windColors = ['#95a5a6', '#3498db', '#2ecc71', '#f39c12', '#e67e22', '#e74c3c'];
    
    windPowerDisplay.textContent = windLabels[windPower];
    windPowerDisplay.style.color = windColors[windPower];
}

function startWindSimulation() {
    // Simuleer veranderende windkracht
    let previousWindPower = windPower;
    
    windInterval = setInterval(() => {
        // Langzame, natuurlijke veranderingen in windkracht
        const change = (Math.random() - 0.5) * 0.3;
        windPower = Math.max(0, Math.min(5, windPower + change));
        
        // Rond af naar hele getallen voor duidelijkere weergave
        const roundedWind = Math.round(windPower);
        
        if (roundedWind !== previousWindPower) {
            previousWindPower = roundedWind;
            windPower = roundedWind;
            updateWindmills();
            updateWindPowerDisplay();
            
            // Automatisch pompen bij veel wind (als systeem inactief is)
            if (systemState === 'idle' && windPower >= 3 && upperWaterLevel < 90) {
                // Suggestie om te pompen (niet automatisch, maar visueel duidelijk)
                pumpBtn.style.boxShadow = '0 4px 20px rgba(46, 204, 113, 0.6)';
                setTimeout(() => {
                    if (systemState === 'idle') {
                        pumpBtn.style.boxShadow = '';
                    }
                }, 2000);
            }
        }
    }, 3000);
    
    // Initialiseer display
    updateWindPowerDisplay();
}

// Simuleer automatische energie vraag veranderingen (optioneel)
// Dit kan worden uitgebreid met een timer die de energie vraag simuleert
setInterval(() => {
    if (systemState === 'idle') {
        // Random kleine fluctuaties in water level door natuurlijke processen
        if (Math.random() > 0.95) {
            const change = (Math.random() - 0.5) * 0.1;
            upperWaterLevel = Math.max(10, Math.min(95, upperWaterLevel + change));
            lowerWaterLevel = Math.max(10, Math.min(95, lowerWaterLevel - change));
            updateWaterLevels();
        }
    }
}, 2000);


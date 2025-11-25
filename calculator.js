// Add value to the display
function appendValue(value) {
    document.getElementById('display').value += value;
}

// Calculate the result
function calculateResult() {
    const display = document.getElementById('display');
    try {
        display.value = eval(display.value); // Calculate the result
        document.getElementById('result').innerText = `Result: ${display.value}`; // Display result
    } catch (error) {
        display.value = 'Error';
    }
}

// Clear the display
function clearDisplay() {
    document.getElementById('display').value = '';
    document.getElementById('result').innerText = '';
}

function createDroplet() {
    const droplet = document.createElement('div');
    droplet.classList.add('droplet');

    const size = Math.random() * 6 + 4; // 4 to 10px
    droplet.style.width = `${size}px`;
    droplet.style.height = `${size}px`;

    droplet.style.left = `${Math.random() * 100}vw`;
    droplet.style.animationDuration = `${Math.random() * 3 + 2}s`; // 2s to 5s
    droplet.style.animationDelay = `${Math.random() * 2}s`;

    document.getElementById('droplets-container').appendChild(droplet);

    // Remove droplet after animation ends
    setTimeout(() => {
        droplet.remove();
    }, 6000);
}

// Create droplets continuously
setInterval(createDroplet, 200); // every 200ms

// SNOW GENERATOR
function createSnowflake() {
    const snowflake = document.createElement('div');
    snowflake.classList.add('snowflake');
    snowflake.style.left = `${Math.random() * 100}vw`;
    snowflake.style.animationDuration = `${Math.random() * 5 + 5}s`; // 5–10s
    snowflake.style.opacity = Math.random();
    snowflake.style.width = snowflake.style.height = `${Math.random() * 5 + 3}px`;

    document.getElementById('snow-container').appendChild(snowflake);

    setTimeout(() => snowflake.remove(), 12000);
}

// RAIN GENERATOR
function createRaindrop() {
    const raindrop = document.createElement('div');
    raindrop.classList.add('raindrop');
    raindrop.style.left = `${Math.random() * 100}vw`;
    raindrop.style.animationDuration = `${Math.random() * 1 + 0.5}s`; // 0.5–1.5s

    document.getElementById('rain-container').appendChild(raindrop);

    setTimeout(() => raindrop.remove(), 2000);
}

// Loops
setInterval(createSnowflake, 300); // Snow every 300ms
setInterval(createRaindrop, 100);  // Rain every 100ms

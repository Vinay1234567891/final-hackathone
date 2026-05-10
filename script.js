// 1. Automatically generate the 15 Micro-Hubs
const hubsGrid = document.getElementById('hubs-grid');

for (let i = 1; i <= 15; i++) {
    const hubCard = document.createElement('div');
    hubCard.className = 'hub-card';
    hubCard.id = `hub-${i}`;
    
    hubCard.innerHTML = `
        <h3>Micro-Hub ${i}</h3>
        <p>Coastal Zone ${String.fromCharCode(64 + i)}</p>
        <div class="progress-bar">
            <div id="bar-${i}" style="width: 0%;"></div>
        </div>
        <p id="status-${i}" class="status-pending">Waiting for Exotel Call...</p>
    `;
    
    hubsGrid.appendChild(hubCard);
}

// 2. The function that updates the screen
function updateHub(hubId, cratesCount) {
    // Let's assume a hub holds a maximum of 50 crates
    const maxCapacity = 50; 
    const fillPercentage = Math.min((cratesCount / maxCapacity) * 100, 100);
    
    // Slide the green bar to the right
    const bar = document.getElementById(`bar-${hubId}`);
    bar.style.width = fillPercentage + '%';
    
    // Change the text to show the booking was successful
    const statusText = document.getElementById(`status-${hubId}`);
    statusText.innerText = `Logged: ${cratesCount} Crates Stored!`;
    statusText.style.color = '#28a745'; // Turns the text green
}

// 3. HACKATHON DEMO MODE
// This simulates the Exotel data arriving 6 seconds after you open the page.
setTimeout(() => {
    console.log("Exotel Webhook Data Received!");
    
    // This updates Hub 1 with the "10 crates"
    updateHub(1, 10); 
    
}, 6000); // 6000 milliseconds = 6 seconds delay
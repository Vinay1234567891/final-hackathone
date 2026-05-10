// 3. CONTINUOUS DEMO MODE
// This makes the dashboard look like a live, busy network!
// It will update a random hub every 8 seconds.

setInterval(() => {
    // Pick a random hub between 1 and 15
    const randomHub = Math.floor(Math.random() * 15) + 1;
    
    // Pick a random number of crates between 5 and 50
    const randomCrates = Math.floor(Math.random() * 45) + 5;
    
    console.log(`New call received! Hub ${randomHub} storing ${randomCrates} crates.`);
    
    // Update the screen
    updateHub(randomHub, randomCrates);
    
}, 8000); // 8000 milliseconds = updates every 8 seconds
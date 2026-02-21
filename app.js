
let moodLevel = Math.floor(Math.random() * 10) + 1;


function generateBoard() {

    let container = document.getElementById("container");
    container.innerHTML = ""; 

    // FOR LOOP 
    for (let i = 0; i < 7; i++) {

        let box = document.createElement("div");
        box.className = "box";

        let r = Math.floor(Math.random() * 255);
        let g = Math.floor(Math.random() * 255);
        let b = Math.floor(Math.random() * 255);

        box.style.backgroundColor = "rgb(" + r + "," + g + "," + b + ")";
        container.appendChild(box);
    }

    // WHILE LOOP
    while (moodLevel < 5) {
        moodLevel++;
    }

    // CHANGE CSS BASED ON VARIABLE VALUE
    if (moodLevel >= 5) {
        document.body.style.backgroundColor = "#3e3c5a"; 
        document.getElementById("title").style.color = "#0d2645";
    }

    console.log("Mood Level:", moodLevel);
}
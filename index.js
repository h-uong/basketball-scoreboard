let homeSC = document.getElementById("home-score")
let guestSC = document.getElementById("guest-score")


let scoreH = 0
let scoreG = 0


// HOME SCORE BOARD
function homeOne() {
    scoreH += 1
    homeSC.textContent = scoreH 
}

function homeTwo() {
    scoreH += 2
    homeSC.textContent = scoreH 
}

function homeThree() {
    scoreH += 3
    homeSC.textContent = scoreH 
}

// GUEST SCORE BOARD
function guestOne() {
    scoreG += 1
    guestSC.textContent = scoreG 
}

function guestTwo() {
    scoreG += 2
    guestSC.textContent = scoreG 
}

function guestThree() {
    scoreG += 3
    guestSC.textContent = scoreG 
}

// RESET

function reset() {
    homeSC.textContent = 0
    guestSC.textContent = 0
    scoreH = 0
    scoreG = 0
    homeBox.classList.remove("has-border")
    guestBox.classList.remove("has-border")  
}

// WINNER
          
function checkScores() {
        if (scoreH > scoreG) {
            homeBox.classList.add("has-border");
            guestBox.classList.remove("has-border");
        } else if (scoreG > scoreH) {
            homeBox.classList.remove("has-border");
            guestBox.classList.add("has-border");
        } else {
            homeBox.classList.remove("has-border");
            guestBox.classList.remove("has-border");
        }
    }



// FEATURE 1: Did you know?
const FUN_FACTS = [
    "Real Madrid was founded on 6 March 1902 as 'Madrid Football Club'.",
    "The 'Real' (Royal) title and the crown on the crest were granted by King Alfonso XIII in 1920.",
    "During Spain's Second Republic (1931-1941), the crown was removed from the crest and replaced with a purple band.",
    "Real Madrid won the first five European Cups in a row, from 1956 to 1960.",
    "Alfredo Di Stéfano scored in five consecutive European Cup finals.",
    "In the 1960 European Cup final, Real Madrid beat Eintracht Frankfurt 7-3. Puskás scored four and Di Stéfano scored three.",
    "Paco Gento won six European Cups as a player. That record stood for decades until Modrić, Kroos, Carvajal and Nacho matched it in 2024.",
    "Real Madrid won three Champions Leagues in a row (2016, 2017, 2018), the first club to do so in the Champions League era.",
    "Sergio Ramos scored the 92:48 equaliser in the 2014 final in Lisbon, which led to 'La Décima', the club's 10th European Cup.",
    "Cristiano Ronaldo is the club's all-time top scorer with 450 goals in 438 games.",
    "FIFA named Real Madrid the 'Club of the 20th Century' in 2000.",
    "Real Madrid was a founding member of La Liga in 1929 and has never been relegated.",
    "The stadium opened in 1947 and was named after club president Santiago Bernabéu in 1955.",
    "The renovated Bernabéu has a retractable roof and a pitch that can be stored underground.",
    "The club is owned by its members, the 'socios', rather than a single owner.",
    "Fans call the team 'Los Blancos' (The Whites) and 'Los Merengues' because of the all-white kit.",
    "The anthem 'Hala Madrid y nada más' was recorded in 2014 to celebrate La Décima and features Plácido Domingo.",
    "Real Madrid has won more European Cups and Champions Leagues than any other club in history."
]

let factCounter = 0;

const factText = document.getElementById("fun-fact-text");
const factCount = document.getElementById("fun-fact-count");
const factButton = document.getElementById("fun-fact-button");

function showFact() {
    factText.textContent = FUN_FACTS[factCounter];
    factCount.textContent = `Fact ${factCounter + 1} of ${FUN_FACTS.length}`;
}

if (factButton) {
    factButton.addEventListener("click", () => {
        factCounter = (factCounter + 1) % FUN_FACTS.length; // To go from 17 to 1 if reaches end
        showFact();
    });

    showFact(); // To execute directly on page load
}


// FEATURE 2: Burger menu

const burger = document.getElementById("burger");
const burgerIcon = document.getElementById("burger-icon");
const navList = document.getElementById("nav-list");

function setMenu(isOpen) {
    navList.classList.toggle("open", isOpen);
    burger.setAttribute("aria-expanded", isOpen);
    burger.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    burgerIcon.src = isOpen ? "media/close.svg" : "media/menu.svg";
}

if(burger && navList) {
    burger.addEventListener("click", () => {
        setMenu(!navList.classList.contains("open")); // flip the menu state
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && navList.classList.contains("open")) {
            setMenu(false);
            burger.focus();
        }
    });
}

// FEATURE 3: Squad Filter

const filterButtons = document.querySelectorAll(".filter-btn"); // gets array of all the elements with that class, the filter buttons
const positionGroups = document.querySelectorAll(".position-group"); // gets array of all the elements with that class, the components to be filtered

function filterSquad(filter) {
    positionGroups.forEach((group) => {
        group.hidden = (filter === "all" || group.id === filter) ? false : true;
    });

    filterButtons.forEach((button) => {
        const isActive = button.value === filter;
        button.classList.toggle("active", isActive);
        button.setAttribute("aria-pressed", isActive ? "true" : "false");
    })
}

filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        filterSquad(button.value);
    });
})
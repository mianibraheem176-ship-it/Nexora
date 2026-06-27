// ==========================
// Nexora JavaScript v1.0
// ==========================

// Elements
const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");
const phoneCards = document.querySelectorAll(".phone-card");
const exploreButton = document.querySelector(".hero-text button");
const latestSection = document.querySelector(".latest-phones");

// ---------- Create "Not Found" Message ----------
const message = document.createElement("h3");
message.textContent = "No phone found.";
message.style.textAlign = "center";
message.style.marginTop = "30px";
message.style.display = "none";

latestSection.appendChild(message);

// ---------- Search Function ----------
function searchPhones() {

    const search = searchInput.value.trim().toLowerCase();

    let found = false;

    phoneCards.forEach(card => {

        const phoneName =
            card.querySelector("h3").textContent.toLowerCase();

        if (
            phoneName.includes(search) ||
            search === ""
        ) {
            card.style.display = "block";
            found = true;
        }
        else {
            card.style.display = "none";
        }

    });

    if (found) {
        message.style.display = "none";
    }
    else {
        message.style.display = "block";
    }

    latestSection.scrollIntoView({
        behavior: "smooth"
    });

}

// ---------- Search Button ----------
searchButton.addEventListener(
    "click",
    searchPhones
);

// ---------- Enter Key ----------
searchInput.addEventListener(
    "keydown",
    function(event){

        if(event.key==="Enter"){
            searchPhones();
        }

    }
);

// ---------- Explore Button ----------
exploreButton.addEventListener(
    "click",
    function(){

        latestSection.scrollIntoView({
            behavior:"smooth"
        });

    }
);

// ---------- Card Hover Animation ----------
phoneCards.forEach(function(card){

    card.addEventListener(
        "mouseenter",
        function(){

            card.style.transform="translateY(-10px) scale(1.03)";

        }
    );

    card.addEventListener(
        "mouseleave",
        function(){

            card.style.transform="translateY(0px) scale(1)";

        }
    );

});

// ---------- View Specs Buttons ----------
const specButtons =
document.querySelectorAll(".phone-card button");

specButtons.forEach(function(button){

    button.addEventListener(
        "click",
        function(){

            const phone =
            button.parentElement.querySelector("h3").textContent;

            alert(phone + "\n\nDetailed specifications coming soon!");

        }
    );

});

// ---------- Welcome ----------
console.log("Welcome to Nexora!");// ==========================
// Nexora Phone Comparison
// ==========================

const phone1 = document.getElementById("phone1");
const phone2 = document.getElementById("phone2");
const compareButton = document.getElementById("compareButton");
const comparisonResult = document.getElementById("comparisonResult");

const phoneData = {

    Galaxy: {
        name: "Galaxy S26 Ultra",
        ram: "12GB RAM",
        storage: "256GB",
        camera: "200MP Camera",
        display: "6.9 inch AMOLED"
    },

    iPhone: {
        name: "iPhone 18 Pro",
        ram: "12GB RAM",
        storage: "512GB",
        camera: "48MP Camera",
        display: "6.8 inch OLED"
    },

    Xiaomi: {
        name: "Xiaomi 16 Ultra",
        ram: "16GB RAM",
        storage: "512GB",
        camera: "200MP Camera",
        display: "6.8 inch AMOLED"
    }

};


compareButton.addEventListener("click", function(){

    let firstPhone = phone1.value;
    let secondPhone = phone2.value;


    if(firstPhone === "" || secondPhone === ""){
        comparisonResult.innerHTML =
        "<p>Please select two phones.</p>";
        return;
    }


    if(firstPhone === secondPhone){
        comparisonResult.innerHTML =
        "<p>Please select two different phones.</p>";
        return;
    }


    let phoneA = phoneData[firstPhone];
    let phoneB = phoneData[secondPhone];


    comparisonResult.innerHTML = `

    <div class="comparison-card">

        <h3>${phoneA.name} VS ${phoneB.name}</h3>

        <table>

            <tr>
                <th>Specification</th>
                <th>${phoneA.name}</th>
                <th>${phoneB.name}</th>
            </tr>

            <tr>
                <td>RAM</td>
                <td>${phoneA.ram}</td>
                <td>${phoneB.ram}</td>
            </tr>

            <tr>
                <td>Storage</td>
                <td>${phoneA.storage}</td>
                <td>${phoneB.storage}</td>
            </tr>

            <tr>
                <td>Camera</td>
                <td>${phoneA.camera}</td>
                <td>${phoneB.camera}</td>
            </tr>

            <tr>
                <td>Display</td>
                <td>${phoneA.display}</td>
                <td>${phoneB.display}</td>
            </tr>

        </table>

    </div>

    `;


});// ==========================
// Nexora Dark Mode
// ==========================

// ==========================
// Nexora Dark Mode Pro
// ==========================

const darkModeButton = document.getElementById("darkModeButton");


// Check saved mode

if(localStorage.getItem("theme") === "dark"){

    document.body.classList.add("dark-mode");

    darkModeButton.textContent = "☀️ Light Mode";

}


// Button click

darkModeButton.addEventListener("click", function(){

    document.body.classList.toggle("dark-mode");


    if(document.body.classList.contains("dark-mode")){

        darkModeButton.textContent = "☀️ Light Mode";

        localStorage.setItem("theme","dark");

    }
    else{

        darkModeButton.textContent = "🌙 Dark Mode";

        localStorage.setItem("theme","light");

    }

});;
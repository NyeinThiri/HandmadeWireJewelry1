/* Handmade Jewelry - Interactive features
   Basic JavaScript following class concepts: functions, DOM, events
*/

function showWelcome() {
    // Show the centered welcome message in the middle of the screen
    var popup = document.getElementById("welcomePopup");
    if (popup) {
        popup.style.display = "block";
    }
}

function closeWelcome() {
    // Hide the welcome message when the button is clicked
    var popup = document.getElementById("welcomePopup");
    if (popup) {
        popup.style.display = "none";
    }
}

function recommendJewelry() {
    // Original interactive function: user enters name and preference
    var nameInput = document.getElementById("visitorName");
    var styleSelect = document.getElementById("stylePref");
    var resultDiv = document.getElementById("resultMessage");

    var name = nameInput.value.trim();
    var style = styleSelect.value;

    if (name === "") {
        resultDiv.style.display = "block";
        resultDiv.innerHTML = "Please enter your name so I can personalize a suggestion for you.";
        return;
    }

    var recommendation = "";
    if (style === "armcuff") {
        recommendation = "the silver wire arm cuff with soft blue beads — a piece that feels both bold and gentle";
    } else if (style === "bracelet") {
        recommendation = "the braided silver bracelet with purple beads — comfortable and full of quiet detail";
    } else if (style === "earrings") {
        recommendation = "the wire hoop earrings with pearl and purple accents — light and graceful";
    } else if (style === "necklace") {
        recommendation = "the heart-shaped wire necklace with a warm pendant — a little reminder of care";
    } else if (style === "rings") {
        recommendation = "the set of wire rings with blue stones and pearls — perfect for everyday wear";
    } else {
        recommendation = "one of the handmade pieces from the gallery — each made with patience and love";
    }

    resultDiv.style.display = "block";
    resultDiv.innerHTML = "Hello, <strong>" + name + "</strong>! I think you might enjoy " + recommendation + ". You can see how I made them in the Tutorials section.";
}

function clearForm() {
    document.getElementById("visitorName").value = "";
    document.getElementById("stylePref").selectedIndex = 0;
    var resultDiv = document.getElementById("resultMessage");
    resultDiv.style.display = "none";
    resultDiv.innerHTML = "";
}

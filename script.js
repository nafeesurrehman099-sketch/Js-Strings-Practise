var cities = ["Faisalabad", "Lahore", "Samundri", "Islamabad", "Kasur", "Sahiwal", "Quetta"];


document.getElementById("inputClear").onclick = function () {
    document.getElementById("inputBox").value = "";
};

document.getElementById("outputClear").onclick = function () {
    document.getElementById("outputBox").innerHTML = "";
};



let fstring = "I love my country <br>\n I am living in the pakistan <br>\n I am a patriot for my country.";
function lowerCase(){
  fstring = fstring.toLowerCase();
  document.getElementById("outputBox").innerHTML = fstring
}

function upperCase(){
    fstring = fstring.toUpperCase();
    document.getElementById("outputBox").innerHTML = fstring
}

function capitalize(){
    fstring = fstring.toLowerCase();
    document.getElementById("inputBox").style.textTransform = "capitalize"
    document.getElementById("outputBox").innerHTML = fstring
}

function betterFormatting(){
    let text= document.getElementById("inputBox").value;
        if (!text){
        alert("Enter your leters.....")
        return

    }
    text = text.toLowerCase()
    document.getElementById("outputBox").style.textTransform = "capitalize"
    document.getElementById("outputBox").innerHTML = text
}


function printCities() {
    let result = "";

    for (let i = 0; i < cities.length; i++) {
        result = result + cities[i] + "<br>";
    }

    document.getElementById("outputBox").innerHTML = result;
}

function addCity () {
  let city = document.getElementById("inputBox").value.trim()
  if(city.length<3){
    alert("Please enter your city correctly!");
        return;
  }
   cities.push(city);

    document.getElementById("outputBox").innerHTML =
        cities.join("<br>");
}


function checkCity() {
    let city = document.getElementById("inputBox").value.trim();

    if (city.length < 3) {
        alert("Please enter your city correctly!");
        return;
    }

    let found = cities.some(function (c) {
        return c.toLowerCase() === city.toLowerCase();
    });

    if (found) {
        document.getElementById("outputBox").innerHTML =
            city + " is available in the city list!";
    } else {
        document.getElementById("outputBox").innerHTML =
            city + " is not available in the city list!";
    }
}

function findWord(){
    let word = document.getElementById("inputBox").value.trim();

    if(word===""){
        alert("Enter your words...")
        return
    }
    let text = fstring.toLowerCase();
    word = word.toLowerCase();
      if (text.includes(word)) {
        document.getElementById("outputBox").innerHTML =
            word + " found in the text!";
    } else {
        document.getElementById("outputBox").innerHTML =
            word + " not found in the text!";
    }
}


function replaceWord() {
    let oldWord = document.getElementById("inputBox").value.trim();

    if (oldWord === "") {
        alert("Please enter a word!");
        return;
    }

    let newWord = prompt("Enter new word:");

    if (newWord === null || newWord === "") {
        return;
    }

    let result = fstring.replaceAll(oldWord, newWord);

    document.getElementById("outputBox").innerHTML = result;
}




// open dropdown on click
function dropdown(n) {
  document.getElementById(n).classList.toggle("show");
};

// populate dropdown menus with color choices
const colorChoices = [
    "rgba(255, 0, 0, 1)", "rgba(0, 255, 0, 1)", "rgba(0, 0, 255, 1)",
    "rgba(255, 255, 0, 1)", "rgba(255, 0, 255, 1)", "rgba(0, 255, 255, 1)"
];
let dropdowns = document.getElementsByClassName("dropdown-content");
for (let d of dropdowns) {
    let n = d.id;
    for (let c of colorChoices) {
        let b = document.createElement("button");
        b.onclick = function() {set(n, c); updateImage();};
        b.style = "background-color:" + c;
        d.appendChild(b);
    }
};

// initialize button colors
let color2 = colorChoices[0];
let color3 = colorChoices[1];
let color5 = colorChoices[2];

// set color on button click
function set(n, c) {
    let button = document.getElementById("button" + n);
    switch (n) {
        case "2": color2 = c; break;
        case "3": color3 = c; break;
        case "5": color5 = c; break;
    };
    button.style = ("background-color: " + c); 
};

// close the dropdown menu if the user clicks outside of it
window.onclick = function(event) {
  if (!event.target.matches('.dropbtn')) {
    var dropdowns = document.getElementsByClassName("dropdown-content");
    var i;
    for (i = 0; i < dropdowns.length; i++) {
      var openDropdown = dropdowns[i];
      if (openDropdown.classList.contains('show')) {
        openDropdown.classList.remove('show');
      }
    }
  }
};

// prime factorization data computed in Mathematica
// StringReplace[ToString[ Flatten[Table @@@ FactorInteger[#]] & /@ Range[0, 100]], {"{" -> "[", "}" -> "]"}]
const primeFactorizations = [
    [0], [1], [2], [3], [2, 2], [5], [2, 3], [7], [2, 2, 2], [3, 3],
    [2, 5], [11], [2, 2, 3], [13], [2, 7], [3, 5], [2, 2, 2, 2], [17],
    [2, 3, 3], [19], [2, 2, 5], [3, 7], [2, 11], [23], [2, 2, 2, 3], [5,
    5], [2, 13], [3, 3, 3], [2, 2, 7], [29], [2, 3, 5], [31], [2, 2, 2,
    2, 2], [3, 11], [2, 17], [5, 7], [2, 2, 3, 3], [37], [2, 19], [3,
    13], [2, 2, 2, 5], [41], [2, 3, 7], [43], [2, 2, 11], [3, 3, 5], [2,
    23], [47], [2, 2, 2, 2, 3], [7, 7], [2, 5, 5], [3, 17], [2, 2, 13],
    [53], [2, 3, 3, 3], [5, 11], [2, 2, 2, 7], [3, 19], [2, 29], [59],
    [2, 2, 3, 5], [61], [2, 31], [3, 3, 7], [2, 2, 2, 2, 2, 2], [5, 13],
    [2, 3, 11], [67], [2, 2, 17], [3, 23], [2, 5, 7], [71], [2, 2, 2, 3,
    3], [73], [2, 37], [3, 5, 5], [2, 2, 19], [7, 11], [2, 3, 13], [79],
    [2, 2, 2, 2, 5], [3, 3, 3, 3], [2, 41], [83], [2, 2, 3, 7], [5, 17],
    [2, 43], [3, 29], [2, 2, 2, 11], [89], [2, 3, 3, 5], [7, 13], [2, 2,
    23], [3, 31], [2, 47], [5, 19], [2, 2, 2, 2, 2, 3], [97], [2, 7, 7],
    [3, 3, 11], [2, 2, 5, 5]
];

// number of numbers
let max = 100;

// return the color assigned to a prime number
let increaseQ = false;
function primeColor(p) {
    switch (p) {
        case 2: return color2; break;
        case 3: return color3; break;
        case 5: return color5; break;
        default:
            let grayVal = Math.round(255 * p/max);
            if (increaseQ) {grayVal = 255 - grayVal};
            return `rgba(${grayVal}, ${grayVal}, ${grayVal}, 1)`;
            break;       
    }
};

// show swatches for primes above 5
const otherPrimes = [7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97];
function showSwatches() {
    let swatches = document.getElementById("swatches");
    swatches.innerHTML = "";
    let reorder = document.createElement("button");
    reorder.id = "reorder";
    reorder.onclick = function() {
        increaseQ = !increaseQ;
        showSwatches();
        updateImage();
    };
    reorder.innerText = "↔";
    for (let p of otherPrimes) {
        let s = document.createElement("div");
        s.classList.add("swatch");
        s.style = "background-color:" + primeColor(p);
        s.innerText = p;
        swatches.appendChild(s);
    }
    swatches.appendChild(reorder);
}

// return a list of colors associated with the prime numbers in the prime factorization of a number
function factorColors(n) {
    let factors = primeFactorizations[n];
    let alpha = Math.round(150/(factors.length))/100;
    let colors = []; 
    for (let p of factors) {
        // blend colors by overlapping alphas < 1
       let c = primeColor(p);
       c = c.replace(/[^,]+(?=\))/, " " + alpha)
       colors.push(c);
    };
    return colors;
};


let pageBackgroundColor = "rgb(255, 255, 255)";

// draw result to canvas
function updateImage() {
    let c = document.getElementById("canvas");
    let ctx = c.getContext("2d");

    ctx.canvas.width = Math.min(0.85 * window.innerWidth, 800);
    let w = c.width;
    ctx.canvas.height = w/2;
    let h = c.height;
    
    ctx.fillStyle = pageBackgroundColor;
    ctx.fillRect(0, 0, w, h);

    let l = (w/max);
    ctx.lineWidth = l;

    for (let n = 2; n < max; n++) {
        let colors = factorColors(n);
        ctx.beginPath();
        for (let f of colors) {
            ctx.moveTo(l * n, h);
            ctx.lineTo(l * n, h - ((h/max) * n));
            ctx.strokeStyle = f;
            ctx.stroke();
        } 
    }
};
updateImage();
showSwatches();
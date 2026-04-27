function showAlert() {
    alert("Hello, world!");
    const textArea = document.getElementById("mainText");
    textArea.style.fontSize = "24pt";
}

function changeStyle() {
    const textArea = document.getElementById("mainText");
    const fancyRadio = document.getElementById("fancy");

    if (fancyRadio.checked) {
        textArea.style.fontWeight = "bold";
        textArea.style.color = "blue";
        textArea.style.textDecoration = "underline";
    } else {
        textArea.style.fontWeight = "normal";
        textArea.style.color = "black";
        textArea.style.textDecoration = "none";
    }
}

function radioAlert() {
    alert("Style Changed");
}

function moo() {
    const textArea = document.getElementById("mainText");
    let text = textArea.value.toUpperCase();
    
    let parts = text.split(/(?<=[.!?])\s*/);
    for (let i = 0; i < parts.length; i++) {
        if (parts[i].trim().length > 0) {
            // finds the last character to see if its punctuation
            let lastChar = parts[i].slice(-1);
            if (/[.!?]/.test(lastChar)) {
                // removes the punctuation, add -Moo suffix, then puts the punctuation back
                parts[i] = parts[i].slice(0, -1) + "-Moo" + lastChar;
            } else {
                // if theres no punctuation, just add -Moo
                parts[i] = parts[i] + "-Moo";
            }
        }
    }
    textArea.value = parts.join(" ");
}
const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const form = document.getElementById("cipher-form");
const messageInput = document.getElementById("message");
const shiftInput = document.getElementById("shift");
const output = document.getElementById("output");

function encrypt(message, shift) {
    let result = "";

    for (let character of message.toUpperCase()) {
        let position = alphabet.indexOf(character);

        if (position !== -1) {
            let newPosition = (position + shift) % 26;
            result += alphabet[newPosition];

        } else {
            result += character;
        }
    }

    return result;
}

form.addEventListener("submit", function(event){
    event.preventDefault();

    const message = messageInput.value;
    const shift = Number(shiftInput.value);

    output.textContent = encrypt(message, shift);
});
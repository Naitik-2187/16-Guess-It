let randomnumber = parseInt(Math.random() * 10) + 1;
let attempt = 0;

console.log(randomnumber);

function guessthenumber() {
    let inp = Number(document.querySelector(".inp-number").value);
    document.querySelector(".inp-number").value = ``;
    attempt++;
    document.querySelector(".attempt").innerHTML = `${attempt}`;

    if (randomnumber === inp) {
        document.querySelector(".result").innerHTML = `
            <p class="success">You Guessed It Correctly !</p>
        `;
    } else {
        document.querySelector(".result").innerHTML = `
            <p class="error">Try Again Later !</p>
        `;
    }
}

function restartgame() {
    document.querySelector(".result").innerHTML = ``;
    document.querySelector(".attempt").innerHTML = ``;
    document.querySelector(".inp-number").value = ``;
}
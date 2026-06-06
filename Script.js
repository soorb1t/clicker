function salam() {
    alert("salam")
}

let money = 0;

function addmoney() {
    money++;
    console.log(money);
}
const count = document.getElementById("count")
const button = document.getElementById("osu")
function salam() {
    money++
    const randomColor = Math.floor(Math.random() * 16777215).toString(16);
    button.style.backgroundColor = "#" + randomColor

    count.textContent = money
}
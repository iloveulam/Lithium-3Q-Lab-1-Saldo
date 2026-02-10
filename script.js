const PI = 3.1415
const G = 6.6743*10**-11

function calculateTime() {
    let radius = (document.getElementById("input-radius").value);
    let mass = (document.getElementById("input-mass").value);
    let time = Math.sqrt(((4) * (PI) ** 2 * (radius) ** 3 / (G) * (mass) * 1/2));

    let output = `The time is ${time}`;
    document.getElementById("result-time").innerText = output;

}
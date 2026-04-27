let isOn = false;

function toggleLamp() {
    const bulb = document.getElementById("bulb");
    const light = document.getElementById("light");
    const button = document.querySelector("button");

    isOn = !isOn;

    if (isOn) {
        bulb.classList.add("on");
        light.classList.add("on");
        button.textContent = "Turn OFF";
    } else {
        bulb.classList.remove("on");
        light.classList.remove("on");
        button.textContent = "Turn ON";
    }
}
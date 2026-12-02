import {sendMessageSelf, getLedState, turnOffLed, turnOnLed, getBoardState} from "./scripts/board.js"

export const ME = "w03"; // เเก้เป็นเลขูคู่่ตัวเอง ex. w01
export const BOARD = "b03"; // เเก้เป็นเลขูคู่่ตัวเอง ex. b01

export function updateLDR(value) {
    const element = document.getElementById("ldr-value");
    if(!element) return;

    element.textContent = value.toString() || 0;
}

export function updateText(msg) {
    const element = document.getElementById("");
    if (!element) return;

    element.textContent = msg;
}

export function setConnectionStatus(isOnline) {
    const status = document.getElementById("connection-status");

    status.classList.toggle("online", isOnline);
    status.classList.toggle("offline", !isOnline);

    status.querySelector(".status-text").textContent =
        isOnline ? "Online" : "Offline";
}

export function updateESP32Visual() {
    const boardState = getBoardState();

    document.querySelector("#display-message").textContent = boardState.text;
    document.querySelector("#display-board").textContent = `Board: ${BOARD}`;

    const ledElement = document.getElementById("visual-led");
    ledElement.classList.toggle("led-glow", boardState.led);
    ledElement.classList.toggle("led-off", !boardState.led);
}

document.getElementById('text-form')
    ?.addEventListener('submit', function (e) {
        e.preventDefault();
        const input = document.getElementById('text-input');
        const text = input.value;

        if (!text) return;

        sendMessageSelf(text);

        input.value = "";
    })

document.getElementById('led-btn')
    ?.addEventListener('click', function () {
        if (getLedState()) {
            turnOffLed();
        } else {
            turnOnLed();
        }
    })
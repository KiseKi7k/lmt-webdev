import { getBoardState } from "./board.js";
import { BOARD } from "../camp-scripts/01-config.js";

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
import { client, publish, subscribe } from "./client.js"
import { BOARD } from "../camp-scripts/01-config.js";

const LED_TOPIC = `public/lmt6/board/${BOARD}/led`;
const TEXT_TOPIC = `public/lmt6/board/${BOARD}/text`;

const initState = {
    connection: false,
    led: false,
    light: 0,
    text: ""
};

export const boardState = initState;

export function getBoardState() {
    return boardState;
}

export function getConnection() {
    return boardState.connection;
}

export function getLedState() {
    return boardState.light;
}

export function getLight() {
    return boardState.light;
}

export function turnOnLed() {
    client.publish(LED_TOPIC, "1", { retain: true });
}

export function turnOffLed() {
    client.publish(LED_TOPIC, "0", { retain: true });
}

export function sendMessageSelf(msg) {
    const selfTextTopic = `${TEXT_TOPIC}/${BOARD}`;
    client.publish(selfTextTopic, msg);
}

export function sendMessage(msg, otherBoard) {
    const otherTextTopic = `${TEXT_TOPIC}/${otherBoard}`;
    client.publish(otherTextTopic, msg);
}
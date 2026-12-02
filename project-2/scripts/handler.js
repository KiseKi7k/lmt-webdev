import {client, subscribe} from "./client.js";
import {boardState} from "./board.js";
import { BOARD, setConnectionStatus, updateESP32Visual, updateLDR } from "../main.js";

client.on('connect', function () {
    subscribe([
        `public/lmt6/board/${BOARD}/light`,
        `public/lmt6/board/${BOARD}/status`,
        `public/lmt6/board/${BOARD}/led`,
        `public/lmt6/web/all/text/+`
    ])

    console.log("Connected");
})

client.on('message', function (topic, payload) { 
    const parts = topic.split("/");
    const text = payload.toString();

    if (parts[2] == "board") {
        switch (parts[4]) {
            case "light": {
                boardState.light = parseInt(text) || 0;
                updateLDR(boardState.light);
                break;
            }
            case "led": {
                boardState.led = (text == "1" || text == "true");
                break;
            }
            case "status": {
                boardState.connection = (text == "online" || text == "1" || text == "true");
                setConnectionStatus(boardState.connection);
                break;
            }
            case "text": {
                boardState.text = text;
                break;
            }
        }
    } else if (parts[2] == "web") {
        if (parts[3] == "all" && parts[4] == "text") {
            boardState.text = text;
        }
    }

    updateESP32Visual();
    console.log(topic, payload.toString())
})
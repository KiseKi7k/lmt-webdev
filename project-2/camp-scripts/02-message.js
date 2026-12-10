import { sendMessageSelf } from "../scripts/board.js";

/* ส่งข้อความ */
document.getElementById('text-form')
    ?.addEventListener('submit', function (e) {
        e.preventDefault();

        /* เปลี่ยน Id */
        const input = document.getElementById('text-input');

        const text = input.value;

        if (!text) return;

        sendMessageSelf(text);

        input.value = "";
    })
import {getLedState, turnOffLed, turnOnLed} from "../scripts/board.js"

/* เปิด/ปิดไฟ */
document.getElementById('led-btn') /* เปลี่ยน Id */
    ?.addEventListener('click', function () {

        /* เเก็โค้ดตรงนี้ */
        if (getLedState()) {
            turnOffLed();
        } else {
            turnOnLed();
        }
    })
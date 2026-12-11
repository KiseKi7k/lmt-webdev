/* อัพเคตค่า LDR */
export function updateLDR(value) {
    /* เปลี่ยน Id */
    const element = document.getElementById("ldr-value"); 
    if(!element) return;

    /* โค้ดเพิ่มตรงนี้ */
    if (value >= 80) {
        element.style.color = "red";
    } else if (value >= 50) {
        element.style.color = "yellow";
    } else {
        element.style.color = "green";
    }

    element.textContent = value.toString() || 0;
}

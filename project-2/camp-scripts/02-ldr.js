/* อัพเคตค่า LDR */
export function updateLDR(light) {
    /* เปลี่ยน Id */
    const element = document.getElementById("ldr-value"); 
    if(!element) return;

    /* โค้ดเพิ่มตรงนี้ */
    if (light >= 80) {
        element.style.color = "red";
    } else if (light >= 50) {
        element.style.color = "yellow";
    } else {
        element.style.color = "green";
    }

    element.textContent = light.toString() || 0;
}

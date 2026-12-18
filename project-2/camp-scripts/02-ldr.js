/* อัพเคตค่า LDR */
export function updateLDR(light) {
    const element = document.getElementById("ldr-value");
    
    if(!element) return;

    /* โค้ดเพิ่มตรงนี้ */
    /* เปลี่ยนสีได้เช่น element.style.color = "purple" */

    element.textContent = light.toString() || 0;
}


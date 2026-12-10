/* อัพเคตค่า LDR */
export function updateLDR(value) {
    /* เปลี่ยน Id */
    const element = document.getElementById("ldr-value"); 
    if(!element) return;

    element.textContent = value.toString() || 0;
}
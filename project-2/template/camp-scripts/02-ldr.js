/* อัพเคตค่า LDR */
export function updateLDR(light) {
    /* เปลี่ยน Id */
    const element = document.getElementById(""); 
    
    if(!element) return;

    /* โค้ดเพิ่มตรงนี้ */

    element.textContent = light.toString() || 0;
}
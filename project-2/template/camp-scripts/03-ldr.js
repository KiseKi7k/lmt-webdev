/* อัพเคตค่า LDR */
export function updateLDR(value) {
    /* เปลี่ยน Id */
    const element = document.getElementById(""); 
    
    if(!element) return;

    /* โค้ดเพิ่มตรงนี้ */

    element.textContent = value.toString() || 0;
}
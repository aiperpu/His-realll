# Patient Documents Page

## Route และไฟล์หน้า
- Route: `/patient-documents`
- Page: `Components/Pages/PatientDocumentsPage.razor`
- Page CSS: `Components/Pages/PatientDocumentsPage.razor.css`

## โครงสร้างปัจจุบัน
- Sidebar และ Topbar ใช้ layout ส่วนกลางของระบบ
- แถบเมนูงานด้านบนคงไว้ตามหน้าอ้างอิง
- ใช้ Shared Component `PatientRail` ตัวเดียวกับหน้า Doctor Station ทั้งคิวและโปรไฟล์ ไม่ได้สร้างคิวเลียนแบบแยกอีกชุด
- Doctor Station และ Patient Documents เรียก `PatientRail` ซึ่งประกอบด้วย `PatientDocumentsQueue` และ `PatientProfile` เหมือนกัน
- CSS ของคิวใช้กฎชุดสุดท้ายจาก `DoctorStation.razor.css` และกำหนดแถบซ้ายกว้าง 210px พร้อมช่องว่างคิวถึงโปรไฟล์ 9px
- พื้นที่ทำงานเอกสารอยู่ทางขวาและเว้นว่างไว้ เพื่อทยอยสร้างทีละส่วนตามคำสั่ง
- หน้าเป็นเจ้าของข้อมูลคิว สถานะผู้ป่วยที่เลือก และข้อมูลโปรไฟล์ที่ส่งให้ PatientRail

## สิ่งที่ถอดออกในขั้นตอนนี้
- วันที่ลงทะเบียนตรวจ
- ประเภทเอกสารและรายการหมวดหมู่ทั้งหมด
- SelectedCategory และข้อความสถานะเอกสารว่าง
- Components และ CSS ของหมวดหมู่/ผลลัพธ์ที่ไม่ได้ใช้งานแล้ว

## ขอบเขต
ยังไม่เพิ่ม Consult In หรือ Unauthorized Prescriptions ในหน้านี้

## แนวทางพัฒนาต่อ
ทำทีละส่วนตามลำดับที่ผู้ใช้กำหนด แยก Page, Component และ CSS และอัปเดตเอกสารนี้ทุกครั้งที่โครงสร้างเปลี่ยน

# Project 2 — Structure & Development Standards

เอกสารนี้เป็นมาตรฐานหลักสำหรับการพัฒนาโปรเจกต์ Doctor Station ใน `project2`

## 1. หลักการ
- แยกหน้า (Pages), Component, CSS และ JavaScript ตามหน้าที่ ไม่รวมทุกอย่างไว้ในไฟล์เดียว
- ทำงานเป็นส่วน ๆ และแก้เฉพาะไฟล์ที่เกี่ยวข้องกับงานนั้น
- ใช้ CSS Isolation โดยวางไฟล์ `.razor.css` คู่กับไฟล์ `.razor`
- ใช้ `wwwroot/app.css` เฉพาะ Global CSS เช่น reset, font และ design tokens
- ใช้ Lucide สำหรับไอคอนให้เป็นมาตรฐานเดียวกัน
- ไม่เพิ่ม Bootstrap หรือ CSS framework อื่นโดยไม่จำเป็นและไม่ได้รับความเห็นชอบ
- ก่อนจบงานทุกครั้งต้อง Build และตรวจสอบผล หากมีการเปลี่ยนพฤติกรรมหน้าเว็บให้ตรวจหน้าเว็บด้วย
- ห้ามแก้ไข `project1` เมื่อทำงานใน `project2` เว้นแต่ผู้ใช้สั่งโดยตรง

## 2. โครงสร้างโฟลเดอร์

```text
project2/
├── Components/
│   ├── Layout/                 # โครงหน้าหลัก เช่น Sidebar, MainLayout
│   ├── Pages/                  # หน้าเว็บและ route
│   ├── Shared/                 # Component กลางที่ใช้ซ้ำหลายหน้า เช่น Icon
│   ├── App.razor
│   ├── Routes.razor
│   └── _Imports.razor
├── wwwroot/
│   ├── js/                     # JavaScript ที่จำเป็น
│   ├── lib/lucide/             # Lucide
│   └── app.css                 # Global CSS เท่านั้น
├── Program.cs
├── project2.csproj
└── PROJECT-STRUCTURE.md
```

## 3. กติกาการแยกไฟล์

### Pages
- หนึ่งหน้า/หนึ่ง route ต่อหนึ่งไฟล์ `.razor` ใน `Components/Pages/`
- CSS ของหน้านั้นใช้ชื่อเดียวกันตามด้วย `.razor.css`
- ห้ามนำ CSS เฉพาะหน้ามาใส่ใน Global CSS

### Components
- Component ที่ใช้ซ้ำให้แยกเป็นไฟล์ของตัวเอง
- Component แต่ละตัวมีไฟล์ `.razor.css` ของตัวเองเมื่อมี style เฉพาะ
- Component กลางที่ใช้หลายหน้าเก็บใน `Components/Shared/`
- Component ด้านโครงสร้างระบบเก็บใน `Components/Layout/`

### Logic
- ถ้า logic ในหน้า/Component ยาวหรือซับซ้อน ให้แยกเป็น code-behind `.razor.cs`
- ไม่สร้างไฟล์เพิ่มโดยไม่มีเหตุผล และไม่ยัด logic ทั้งระบบไว้ในหน้าเดียว

### CSS
- `wwwroot/app.css`: เฉพาะ global reset, font, variables และ style ระดับแอป
- `ชื่อComponent.razor.css`: style เฉพาะ Component
- `ชื่อPage.razor.css`: style เฉพาะหน้า
- หลีกเลี่ยง selector กว้างที่กระทบหน้าอื่นโดยไม่ตั้งใจ

### JavaScript
- ใช้ JavaScript เฉพาะเมื่อ Blazor/C# ทำงานนั้นได้ไม่เหมาะสม
- เก็บไฟล์ใน `wwwroot/js/` และตั้งชื่อให้สื่อหน้าที่
- ห้ามใส่ JavaScript จำนวนมากปะปนใน markup

## 4. ขั้นตอนทำงานทุกครั้ง
1. ตรวจไฟล์และโครงสร้างเดิมก่อนแก้
2. ระบุหน้า/Component/CSS ที่เกี่ยวข้อง
3. แก้เฉพาะส่วนที่จำเป็น โดยรักษาส่วนที่ผู้ใช้ไม่ได้ขอให้เปลี่ยน
4. ตรวจการอ้างอิง CSS, Component, route และ JavaScript
5. รัน `dotnet build`
6. ตรวจผล Build และแก้ error ก่อนรายงาน
7. อัปเดตเอกสารนี้เมื่อมีการเปลี่ยนโครงสร้างหรือเพิ่มกติกาใหม่

## 5. สิ่งที่ไม่ควรทำ
- ไม่รวมหลายหน้าไว้ใน `Home.razor`
- ไม่ใส่ CSS ทุกหน้ารวมไว้ใน `app.css`
- ไม่สร้าง Component ซ้ำหน้าที่กัน
- ไม่ลบไฟล์ระบบของ Blazor เช่น routing หรือ reconnect โดยไม่ตรวจสอบผลกระทบ
- ไม่เปลี่ยนดีไซน์หรือเมนูที่ผู้ใช้ไม่ได้ร้องขอ

## 6. คำสั่ง Build

รันจากโฟลเดอร์โปรเจกต์:

```powershell
dotnet build .\project2.csproj
```

## 7. หน้า Doctor Station
- Route: `/doctor-station` อยู่ใน `Components/Pages/DoctorStation.razor`
- CSS ของหน้านี้แยกไว้ใน `DoctorStation.razor.css` เท่านั้น
- พื้นที่สีฟ้าอ่อนในหน้าตรวจเป็นช่องกรอกข้อความจริง ใช้ textarea และปรับขนาดแนวตั้งได้ ไม่ใช่กล่องตกแต่ง
- กลุ่มข้อมูลตรวจประกอบด้วย PI, PE, ประวัติแพ้ยา, ข้อมูลภาพประกอบ, Patient Note, Doctor Order, Diagnosis และรายละเอียดใบสั่งยา
- การเข้าหน้านี้เลือกจากเมนูย่อย `ผู้ป่วยนอก > ตรวจผู้ป่วยนอก (Doctor Station)`
- การ์ดผู้ป่วยแยกเป็น `Components/Shared/PatientProfile.razor` พร้อม CSS Isolation และรับข้อมูลผ่าน `PatientProfileModel` จาก Parameters
- การ์ดผู้ป่วยอยู่คอลัมน์ซ้าย กว้าง 200px ใช้ `position: sticky` ภายใน layout และมีส่วนข้อมูลพื้นฐาน 4 รายการกับข้อมูล Admit 8 รายการ

## 8. Design System — Doctor Station
- UI/UX Pro Max Skill is maintained under `.agents/skills/ui-ux-pro-max/` in project2.
- Global design rules: `design-system/softcon-doctor-station/MASTER.md`.
- Doctor Station page-specific rules: `design-system/softcon-doctor-station/pages/doctor-station.md`.
- When changing Doctor Station, read the page override first, then the Master file; keep the clinical workstation priorities (readability, patient safety, clear hierarchy, compact but comfortable density).
- The page uses a three-column desktop layout (patient profile/search, clinical documentation, quick tools) and responsive reflow for smaller screens.

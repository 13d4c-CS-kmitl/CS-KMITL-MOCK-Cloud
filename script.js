document.addEventListener('DOMContentLoaded', () => {
    const quizData = [
        // ACA 10
        {
            module: "ACA 10",
            questionText: "ข้อความใดเกี่ยวกับ Amazon EC2 Auto Scaling ที่ถูกต้อง?",
            options: [
                "สามารถเปิดใช้อินสแตนซ์ Amazon EC2 ใหม่ตามกำหนดเวลาได้",
                "สามารถเปิดใช้อินสแตนซ์ Amazon EC2 ในหลาย Availability Zone ได้",
                "ลูกค้าต้องใช้ Reserved Instances เท่านั้น",
                "สามารถเปิดใช้อินสแตนซ์ Amazon EC2 ได้ แต่ลูกค้าต้องยุติอินสแตนซ์หลังจากที่ไม่ต้องการใช้อีกต่อไป"
            ],
            correctAnswers: ["สามารถเปิดใช้อินสแตนซ์ Amazon EC2 ในหลาย Availability Zone ได้"]
        },
        {
            module: "ACA 10",
            questionText: "วิศวกร DevOps ตรวจพบว่าความต้องการของกลุ่มอินสแตนซ์ Amazon EC2 ใน Auto Scaling group เพิ่มขึ้นตามจำนวนที่กำหนดในวันหยุดสุดสัปดาห์ การปรับขนาดประเภทใดที่เหมาะสมที่สุดในกรณีนี้?",
            options: [
                "ตามกำหนดเวลา (Scheduled)",
                "เชิงคาดการณ์ (Predictive)",
                "ด้วยตนเอง (Manual)",
                "แบบไดนามิก (Dynamic)"
            ],
            correctAnswers: ["ตามกำหนดเวลา (Scheduled)"]
        },
        {
            module: "ACA 10",
            questionText: "วิศวกร DevOps เปิดใช้งานกลุ่มอินสแตนซ์ Amazon EC2 ใน Auto Scaling group ที่อยู่เบื้องหลัง Application Load Balancer อินสแตนซ์ EC2 ต้องรักษาการใช้งาน CPU เฉลี่ย 50 เปอร์เซ็นต์ การปรับขนาดประเภทใดที่เหมาะสมที่จะใช้ตามการใช้งาน CPU?",
            options: [
                "การปรับขนาดแบบขั้นบันได (Step scaling)",
                "การปรับขนาดด้วยตนเอง (Manual scaling)",
                "การปรับขนาดแบบติดตามเป้าหมาย (Target tracking scaling)",
                "การปรับขนาดแบบอย่างง่าย (Simple scaling)"
            ],
            correctAnswers: ["การปรับขนาดแบบติดตามเป้าหมาย (Target tracking scaling)"]
        },
        {
            module: "ACA 10",
            questionText: "ผู้ใช้สามารถปรับขนาดฐานข้อมูล Amazon RDS ในแนวตั้ง (vertically scale) ได้อย่างไร?",
            options: [
                "โดยการเปลี่ยนคลาสหรือขนาดของอินสแตนซ์",
                "โดยการสร้างโหนดสำหรับอ่านและเขียนโดยเฉพาะ",
                "โดยการทำ Sharding ให้กับฐานข้อมูล",
                "โดยการเพิ่ม Read Replicas"
            ],
            correctAnswers: ["โดยการเปลี่ยนคลาสหรือขนาดของอินสแตนซ์"]
        },
        {
            module: "ACA 10",
            questionText: "ลูกค้า AWS สามารถปรับขนาดฐานข้อมูล Amazon Aurora ในแนวนอน (horizontally scale) ได้อย่างไร?",
            options: [
                "โดยการเพิ่มอินสแตนซ์ Aurora Replica โดยใช้ Aurora Auto Scaling",
                "โดยการเปลี่ยนประเภทของอินสแตนซ์",
                "โดยการสร้างการแจ้งเตือนของ Amazon CloudWatch",
                "โดยการสร้างนโยบายการปรับขนาด"
            ],
            correctAnswers: ["โดยการเพิ่มอินสแตนซ์ Aurora Replica โดยใช้ Aurora Auto Scaling"]
        },
        {
            module: "ACA 10",
            questionText: "Amazon DynamoDB ทำการปรับขนาดอัตโนมัติอย่างไร?",
            options: [
                "เพิ่ม Read Replicas เพื่อตอบสนองต่อความต้องการในการอ่านที่เพิ่มขึ้น",
                "ปรับความจุ Throughput ที่จัดเตรียมไว้เพื่อตอบสนองต่อรูปแบบทราฟฟิก",
                "เพิ่มและลบอินสแตนซ์ของฐานข้อมูลเพื่อตอบสนองต่อการเปลี่ยนแปลงของทราฟฟิก",
                "เปลี่ยนประเภทของอินสแตนซ์เพื่อตอบสนองต่อการเปลี่ยนแปลงของภาระงานประมวลผล"
            ],
            correctAnswers: ["ปรับความจุ Throughput ที่จัดเตรียมไว้เพื่อตอบสนองต่อรูปแบบทราฟฟิก"]
        },
        {
            module: "ACA 10",
            questionText: "กลุ่มอินสแตนซ์ Amazon EC2 ถูกเปิดใช้งานในกลุ่ม Amazon EC2 Auto Scaling อินสแตนซ์เหล่านี้รันแอปพลิเคชันที่ใช้โปรโตคอลที่กำหนดเองบนพอร์ต TCP 42000 การเชื่อมต่อจากระบบไคลเอนต์บนอินเทอร์เน็ตจะต้องมีการกระจายโหลดไปยังอินสแตนซ์ต่างๆ โซลูชัน Load Balancing ใดดีที่สุด?",
            options: [
                "Classic Load Balancer",
                "Application Load Balancer",
                "Network Load Balancer",
                "Gateway Load Balancer"
            ],
            correctAnswers: ["Network Load Balancer"]
        },
        {
            module: "ACA 10",
            questionText: "บริษัทต้องสร้างเว็บไซต์ที่มีความพร้อมใช้งานสูงซึ่งใช้สคริปต์ฝั่งเซิร์ฟเวอร์เพื่อให้บริการ HTML แบบไดนามิก โซลูชันใดให้ความพร้อมใช้งานสูงสุดโดยมีค่าใช้จ่ายและความซับซ้อนน้อยที่สุด?",
            options: [
                "ลูกค้าปรับใช้เว็บเซิร์ฟเวอร์ตัวที่สองใน Region อื่น Amazon Route 53 ใช้การกำหนดเส้นทางแบบ Failover สำหรับการกู้คืนจากความเสียหาย (DR)",
                "Auto Scaling group เปิดใช้งานอินสแตนซ์ Amazon EC2 ซึ่งให้บริการโดย Network Load Balancer Amazon Route 53 ใช้การกำหนดเส้นทางตาม Latency",
                "Amazon S3 โฮสต์เว็บไซต์ การแก้ไขชื่อ DNS ชี้ไปยัง S3 bucket",
                "Auto Scaling group เปิดใช้งานอินสแตนซ์ Amazon EC2 ซึ่งให้บริการโดย Application Load Balancer การแก้ไขชื่อ DNS ชี้ไปยัง Load Balancer"
            ],
            correctAnswers: ["Auto Scaling group เปิดใช้งานอินสแตนซ์ Amazon EC2 ซึ่งให้บริการโดย Application Load Balancer การแก้ไขชื่อ DNS ชี้ไปยัง Load Balancer"]
        },
        {
            module: "ACA 10",
            questionText: "ผู้ใช้ในตำแหน่ง A เชื่อมต่อกับแอปพลิเคชันใน Region A ผู้ใช้ในตำแหน่ง B เชื่อมต่อกับแอปพลิเคชันเดียวกันใน Region B หากแอปพลิเคชันใน Region A ไม่สมบูรณ์ ทราฟฟิกสำหรับตำแหน่ง A จะต้องถูกเปลี่ยนเส้นทางไปยังแอปพลิเคชันใน Region B โซลูชันใดที่ตรงตามข้อกำหนดนี้?",
            options: [
                "ใช้การกำหนดเส้นทางตาม Latency ใน Amazon Route 53 พร้อมการแจ้งเตือนของ Amazon CloudWatch",
                "ใช้การกำหนดเส้นทางแบบ Geoproximity และ Network Load Balancer ที่เชื่อมต่อกับทั้งสอง Region",
                "ใช้ Application Load Balancer พร้อมการแจ้งเตือนของ Amazon CloudWatch",
                "ใช้การกำหนดเส้นทางแบบ Geolocation พร้อมระเบียน Failover ใน Amazon Route 53"
            ],
            correctAnswers: ["ใช้การกำหนดเส้นทางแบบ Geolocation พร้อมระเบียน Failover ใน Amazon Route 53"]
        },
        {
            module: "ACA 10",
            questionText: "วิศวกรซอฟต์แวร์ได้สร้างบัญชี AWS สำหรับการพัฒนาและทดสอบส่วนตัวของตนเอง พวกเขาต้องการให้บัญชีอยู่ภายใน AWS Free Tier และไม่สร้างค่าใช้จ่ายที่ไม่คาดคิด วิธีการใดที่จะได้ผลและต้องใช้ความพยายามน้อยที่สุด?",
            options: [
                "สร้าง Service Control Policy (SCP) เพื่อจำกัดบริการทั้งหมดที่ไม่ได้รวมอยู่ใน AWS Free Tier",
                "สร้างการแจ้งเตือนของ Amazon CloudWatch เพื่อส่งข้อความอีเมลเมื่อค่าใช้จ่ายในบัญชีเกิน $0",
                "สร้างเมตริกของ Amazon CloudWatch เพื่อตรวจสอบค่าใช้จ่ายของบัญชีและจำกัดไว้ที่ $0",
                "ลงชื่อเข้าใช้ AWS Management Console ในแต่ละเดือนและตรวจสอบแดชบอร์ดการเรียกเก็บเงิน"
            ],
            correctAnswers: ["สร้างการแจ้งเตือนของ Amazon CloudWatch เพื่อส่งข้อความอีเมลเมื่อค่าใช้จ่ายในบัญชีเกิน $0"]
        },

        // ACA 11
        {
            module: "ACA 11",
            questionText: "Caching คืออะไร?",
            options: [
                "เลเยอร์การจัดเก็บข้อมูลความเร็วสูง",
                "วิธีในการจัดเก็บรหัสผ่าน",
                "เครือข่ายทั่วโลกสำหรับการกระจายเนื้อหา",
                "ฐานข้อมูลในหน่วยความจำ (in-memory)"
            ],
            correctAnswers: ["เลเยอร์การจัดเก็บข้อมูลความเร็วสูง"]
        },
        {
            module: "ACA 11",
            questionText: "ข้อมูลประเภทใดที่คุณควรแคช?",
            options: [
                "ข้อมูลที่สามารถดึงข้อมูลได้อย่างรวดเร็วด้วยคิวรีอย่างง่าย",
                "เนื้อหาเว็บที่สร้างขึ้นแบบไดนามิก",
                "ข้อมูลคงที่ (static data) ที่มีการเข้าถึงบ่อย",
                "ข้อมูลเฉพาะทางที่จำเป็นสำหรับกลุ่มผู้ใช้ย่อย"
            ],
            correctAnswers: ["ข้อมูลคงที่ (static data) ที่มีการเข้าถึงบ่อย"]
        },
        {
            module: "ACA 11",
            questionText: "ประโยชน์ของ Caching คืออะไร?",
            options: [
                "ลดเวลาแฝงในการตอบสนอง (latency)",
                "กระจายโหลดของแอปพลิเคชัน",
                "เพิ่มความน่าเชื่อถือของแอปพลิเคชัน",
                "ลดค่าใช้จ่าย"
            ],
            correctAnswers: ["ลดเวลาแฝงในการตอบสนอง (latency)"]
        },
        {
            module: "ACA 11",
            questionText: "Amazon CloudFront เปิดใช้งานอะไร?",
            options: [
                "การแคชแบบสองทิศทางระหว่างผู้ใช้และโฮสต์ต้นทาง",
                "การแคชเนื้อหาหลายระดับและระดับภูมิภาค",
                "การประมวลผลธุรกรรมด้วยฐานข้อมูลในหน่วยความจำ",
                "การสร้างค่า Time-to-live (TTL) โดยอัตโนมัติ"
            ],
            correctAnswers: ["การแคชเนื้อหาหลายระดับและระดับภูมิภาค"]
        },
        {
            module: "ACA 11",
            questionText: "Amazon CloudFront ใช้ Edge Location อย่างไร?",
            options: [
                "แคชเนื้อหาทั้งหมดจาก Origin Distribution ที่ Edge Location และส่งเนื้อหาไปยังไคลเอนต์ผ่าน Edge Location ที่เร็วที่สุด",
                "แคชเนื้อหาท้องถิ่นที่ Edge Location และส่งเนื้อหาที่แคชไปยังไคลเอนต์ผ่าน Edge Location ที่ต้องการ Network Hop น้อยที่สุดเพื่อเข้าถึงไคลเอนต์เหล่านั้น",
                "แคชเนื้อหาที่มีการเข้าถึงบ่อยที่ Edge Location และส่งเนื้อหาที่แคชไปยังไคลเอนต์ผ่าน Edge Location ที่มี Latency ต่ำที่สุดสำหรับไคลเอนต์เหล่านั้น",
                "แคชข้อมูลระดับภูมิภาคที่ Regional Edge Location และส่งเนื้อหาไปยังไคลเอนต์ผ่าน Regional Edge Location ของพวกเขา"
            ],
            correctAnswers: ["แคชเนื้อหาที่มีการเข้าถึงบ่อยที่ Edge Location และส่งเนื้อหาที่แคชไปยังไคลเอนต์ผ่าน Edge Location ที่มี Latency ต่ำที่สุดสำหรับไคลเอนต์เหล่านั้น"]
        },
        {
            module: "ACA 11",
            questionText: "ข้อมูลเซสชันของแอปพลิเคชันถูกแคชไว้ที่ใดเมื่อใช้ Sticky Sessions?",
            options: [
                "เว็บเซิร์ฟเวอร์",
                "เว็บเบราว์เซอร์",
                "Elastic Load Balancing Load Balancer",
                "Amazon CloudFront"
            ],
            correctAnswers: ["เว็บเซิร์ฟเวอร์"]
        },
        {
            module: "ACA 11",
            questionText: "ข้อความใดอธิบายวิธีที่มีประสิทธิภาพในการส่งมอบเนื้อหาสตรีมมิงแบบออนดีมานด์โดยใช้ Amazon CloudFront ได้ดีที่สุด?",
            options: [
                "CloudFront ไม่ทำงานกับเนื้อหาสตรีมมิง",
                "แนวทางปฏิบัติที่ดีที่สุดคือการสร้างเซิร์ฟเวอร์ต้นทางแยกกันสำหรับแต่ละภูมิภาคที่คุณให้บริการเนื้อหาสตรีมมิง",
                "แนวทางปฏิบัติที่ดีที่สุดคือการสร้าง Distribution สำหรับแต่ละภูมิภาคที่คุณให้บริการเนื้อหาสตรีมมิง",
                "แนวทางปฏิบัติที่ดีที่สุดคือการสร้างเซกเมนต์วิดีโอและจัดเก็บไว้ใน Amazon S3 bucket จากนั้นใช้ CloudFront เพื่อแคชเซกเมนต์เหล่านั้น"
            ],
            correctAnswers: ["แนวทางปฏิบัติที่ดีที่สุดคือการสร้างเซกเมนต์วิดีโอและจัดเก็บไว้ใน Amazon S3 bucket จากนั้นใช้ CloudFront เพื่อแคชเซกเมนต์เหล่านั้น"]
        },
        {
            module: "ACA 11",
            questionText: "Amazon DynamoDB Accelerator (DAX) คืออะไร?",
            options: [
                "แคชในหน่วยความจำ (in-memory) ที่มีการจัดการเต็มรูปแบบ มีความพร้อมใช้งานสูงสำหรับ DynamoDB",
                "คุณสมบัติของ DynamoDB ที่ปรับความสามารถในการอ่าน/เขียนโดยอัตโนมัติเพื่อจัดการกับภาระงาน",
                "แคชที่มีการจัดการเต็มรูปแบบ มีความพร้อมใช้งานสูง ซึ่งสนับสนุนโดย DynamoDB",
                "คุณสมบัติของ DynamoDB ที่ช่วยให้สามารถค้นหารายการได้อย่างรวดเร็วโดยใช้ Secondary Key"
            ],
            correctAnswers: ["แคชในหน่วยความจำ (in-memory) ที่มีการจัดการเต็มรูปแบบ มีความพร้อมใช้งานสูงสำหรับ DynamoDB"]
        },
        {
            module: "ACA 11",
            questionText: "แอปพลิเคชันสามารถใช้ Amazon ElastiCache เพื่อปรับปรุงประสิทธิภาพการอ่านฐานข้อมูลได้อย่างไร?",
            helpText: "(เลือก 2 ข้อ)",
            options: [
                "อ่านข้อมูลจากฐานข้อมูลก่อน และเขียนข้อมูลที่อ่านบ่อยที่สุดไปยัง ElastiCache",
                "ส่งคำขออ่านทั้งหมดไปยังฐานข้อมูลและกำหนดค่าให้อ่านจาก ElastiCache เมื่อเกิดแคชพลาด (cache miss)",
                "อ่านข้อมูลจาก ElastiCache ก่อน และเขียนไปยัง ElastiCache เมื่อเกิดแคชพลาด (cache miss)",
                "เขียนข้อมูลไปยัง ElastiCache ทุกครั้งที่แอปพลิเคชันเขียนลงในฐานข้อมูล",
                "จำลองฐานข้อมูลใน ElastiCache และส่งการอ่านทั้งหมดไปยัง ElastiCache และการเขียนทั้งหมดไปยังฐานข้อมูล"
            ],
            correctAnswers: ["อ่านข้อมูลจาก ElastiCache ก่อน และเขียนไปยัง ElastiCache เมื่อเกิดแคชพลาด (cache miss)", "เขียนข้อมูลไปยัง ElastiCache ทุกครั้งที่แอปพลิเคชันเขียนลงในฐานข้อมูล"]
        },
        {
            module: "ACA 11",
            questionText: "Amazon CloudFront มีบทบาทอย่างไรในการป้องกันการโจมตี DDoS?",
            options: [
                "กำหนดเส้นทางทราฟฟิกผ่าน Edge Location",
                "ควบคุมทราฟฟิกโดยใช้ IP Address ต้นทางของคำขอ",
                "จำกัดทราฟฟิกตามภูมิศาสตร์เพื่อช่วยบล็อกการโจมตีที่มาจากประเทศที่เฉพาะเจาะจง",
                "ทำการตรวจสอบแพ็กเก็ตเชิงลึก (deep packet inspection) เพื่อตรวจจับการโจมตี"
            ],
            correctAnswers: ["กำหนดเส้นทางทราฟฟิกผ่าน Edge Location"]
        },

        // New Module: Automation (Translated to Thai)
        {
            module: "automation",
            questionText: "เหตุผลบางประการในการใช้ระบบอัตโนมัติเพื่อจัดสรรทรัพยากรคืออะไร? (เลือก 2 ข้อ)",
            options: [
                "ขาดการควบคุมเวอร์ชันในกระบวนการที่ทำด้วยตนเอง",
                "ข้อกำหนดด้านระบบอัตโนมัติสำหรับการสร้างทรัพยากรบางอย่าง",
                "สอดคล้องกับหลักการออกแบบด้านความน่าเชื่อถือ",
                "ค่าใช้จ่ายที่สูงขึ้นในกระบวนการที่ทำด้วยตนเอง",
                "ข้อกำหนดด้านระบบอัตโนมัติสำหรับความพร้อมใช้งานสูง"
            ],
            correctAnswers: ["ขาดการควบคุมเวอร์ชันในกระบวนการที่ทำด้วยตนเอง", "สอดคล้องกับหลักการออกแบบด้านความน่าเชื่อถือ"]
        },
        {
            module: "automation",
            questionText: "AWS CloudFormation คืออะไร?",
            options: [
                "แพ็กเกจของข้อมูลทั้งหมดที่จำเป็นในการเปิดใช้อินสแตนซ์ Amazon EC2",
                "เทมเพลตที่อธิบายโครงสร้างพื้นฐานของคุณ",
                "คำอธิบายแนวทางปฏิบัติที่ดีที่สุดสำหรับการออกแบบการใช้งาน AWS",
                "บริการของ AWS ที่คุณสามารถใช้เพื่อสร้าง, สร้างแบบจำลอง และจัดการทรัพยากร AWS"
            ],
            correctAnswers: ["บริการของ AWS ที่คุณสามารถใช้เพื่อสร้าง, สร้างแบบจำลอง และจัดการทรัพยากร AWS"]
        },
        {
            module: "automation",
            questionText: "AWS CloudFormation Designer คืออะไร?",
            options: [
                "ที่เก็บซอร์สโค้ดสำหรับเทมเพลต AWS CloudFormation",
                "เครื่องมือสำหรับทำให้การปรับใช้เป็นไปโดยอัตโนมัติ",
                "อินเทอร์เฟซการออกแบบกราฟิกสำหรับสร้างเทมเพลต AWS CloudFormation",
                "ชุดของเทมเพลตที่สามารถนำกลับมาใช้ใหม่ได้"
            ],
            correctAnswers: ["อินเทอร์เฟซการออกแบบกราฟิกสำหรับสร้างเทมเพลต AWS CloudFormation"]
        },
        {
            module: "automation",
            questionText: "ตัวเลือกใดเป็นวิธีที่ดีในการดูตัวอย่างการเปลี่ยนแปลงก่อนนำไปใช้จริงใน AWS CloudFormation?",
            options: [
                "สร้างชุดการเปลี่ยนแปลง (Change set)",
                "เรียกใช้ Update Stack",
                "เรียกใช้ Detect Drift",
                "ตรวจสอบเทมเพลตด้วยสายตา"
            ],
            correctAnswers: ["สร้างชุดการเปลี่ยนแปลง (Change set)"]
        },
        {
            module: "automation",
            questionText: "คุณต้องการตั้งค่าการใช้งาน Amazon FSx for Windows File Server ที่ปลอดภัยและเป็นไปตามแนวทางปฏิบัติที่ดีที่สุดของ AWS อย่างรวดเร็ว คุณควรใช้วิธีแก้ปัญหาใด?",
            options: [
                "AMI บน AWS Marketplace",
                "AWS CloudFormation Designer",
                "AWS Quick Start",
                "เทมเพลต AWS CloudFormation ที่คุณดาวน์โหลดจากอินเทอร์เน็ต"
            ],
            correctAnswers: ["AWS Quick Start"]
        },
        {
            module: "automation",
            questionText: "กลุ่มอินสแตนซ์ Amazon EC2 จำนวนมากต้องการการแพตช์แอปพลิเคชันตามกำหนดเวลาปกติ วิธีการใดมีประสิทธิภาพมากที่สุด?",
            options: [
                "สร้างงานที่กำหนดเวลาไว้ในแต่ละอินสแตนซ์เพื่อดาวน์โหลดแพตช์",
                "ใช้การแจ้งเตือนของ Amazon CloudWatch เพื่อเปิดอินสแตนซ์ใหม่เป็นประจำโดยใช้ AMI ที่แพตช์แล้ว",
                "อัปเดตสแต็ก AWS CloudFormation",
                "สร้างหน้าต่างการบำรุงรักษาใน AWS Systems Manager"
            ],
            correctAnswers: ["สร้างหน้าต่างการบำรุงรักษาใน AWS Systems Manager"]
        },
        {
            module: "automation",
            questionText: "AWS OpsWorks ทำหน้าที่อะไร? (เลือก 3 ข้อ)",
            options: [
                "ให้บริการอินสแตนซ์ Chef ที่มีการจัดการ",
                "ทำให้งานปฏิบัติการในทรัพยากร AWS เป็นไปโดยอัตโนมัติ",
                "ให้บริการคลัสเตอร์ Kubernetes ที่มีการจัดการ",
                "ทำให้การกำหนดค่าเซิร์ฟเวอร์, การปรับใช้ และการจัดการเป็นไปโดยอัตโนมัติ",
                "ให้บริการอินสแตนซ์ Puppet ที่มีการจัดการ",
                "ทำให้การปรับใช้แอปพลิเคชันแบบคอนเทนเนอร์ในวงกว้างเป็นไปโดยอัตโนมัติ"
            ],
            correctAnswers: ["ให้บริการอินสแตนซ์ Chef ที่มีการจัดการ", "ทำให้การกำหนดค่าเซิร์ฟเวอร์, การปรับใช้ และการจัดการเป็นไปโดยอัตโนมัติ", "ให้บริการอินสแตนซ์ Puppet ที่มีการจัดการ"]
        },
        {
            module: "automation",
            questionText: "AWS Elastic Beanstalk คืออะไร?",
            options: [
                "แพลตฟอร์มคลาวด์ที่ใช้งานง่ายซึ่งมีทุกสิ่งที่คุณต้องการในการสร้างแอปพลิเคชันหรือเว็บไซต์ และมีแผนบริการรายเดือนที่คุ้มค่า",
                "บริการที่ใช้งานง่ายสำหรับการปรับใช้และปรับขนาดเว็บแอปพลิเคชันและบริการที่พัฒนาด้วยภาษาและแพลตฟอร์มการพัฒนาเว็บทั่วไป",
                "เอนจิ้นการประมวลผลแบบไร้เซิร์ฟเวอร์สำหรับคอนเทนเนอร์ที่ทำงานได้ทั้งกับ Amazon ECS และ Amazon EKS",
                "ชุดเครื่องมือและบริการที่ช่วยให้นักพัฒนาเว็บส่วนหน้าและมือถือสามารถสร้างแอปพลิเคชันฟูลสแตกที่ปลอดภัย, ปรับขนาดได้ และขับเคลื่อนโดย AWS"
            ],
            correctAnswers: ["บริการที่ใช้งานง่ายสำหรับการปรับใช้และปรับขนาดเว็บแอปพลิเคชันและบริการที่พัฒนาด้วยภาษาและแพลตฟอร์มการพัฒนาเว็บทั่วไป"]
        },
        {
            module: "automation",
            questionText: "บริษัทแห่งหนึ่งต้องการปรับใช้เว็บไซต์อย่างง่ายใน AWS ซึ่งประกอบด้วย HTML, โค้ด PHP ฝั่งเซิร์ฟเวอร์ และโค้ด JavaScript ฝั่งไคลเอนต์ เว็บไซต์ต้องมีความพร้อมใช้งานสูงสำหรับผู้ชมทั่วโลก คุณสามารถสร้างอะไรที่จะเป็นวิธีที่ง่ายที่สุดในการทำให้ไซต์ออนไลน์ได้อย่างรวดเร็ว?",
            options: [
                "สภาพแวดล้อมที่มีการกระจายโหลดใน AWS Elastic Beanstalk",
                "บัคเก็ต Amazon S3 ที่มีการโฮสต์เว็บไซต์แบบคงที่",
                "สแต็ก AWS CloudFormation ที่ปรับใช้สถาปัตยกรรมที่มีความพร้อมใช้งานสูงใน VPC",
                "สแต็ก AWS OpsWorks ที่ปรับใช้สถาปัตยกรรมที่มีความพร้อมใช้งานสูงใน VPC"
            ],
            correctAnswers: ["สภาพแวดล้อมที่มีการกระจายโหลดใน AWS Elastic Beanstalk"]
        },
        {
            module: "automation",
            questionText: "อินสแตนซ์แบบ On-Demand หลายตัวใน Amazon EC2 ต้องเปิดใช้งานในเวลาสุ่มและทำงานในระยะเวลาจำกัด อินสแตนซ์เหล่านี้ต้องมีการกำหนดค่าแอปพลิเคชันและแพ็กเกจในขณะที่เปิดใช้งาน โซลูชันใดเป็นวิธีที่มีประสิทธิภาพที่สุดในการสร้างอินสแตนซ์เหล่านี้โดยอัตโนมัติ?",
            options: [
                "AMI",
                "AWS CloudFormation",
                "AWS OpsWorks",
                "AWS Elastic Beanstalk"
            ],
            correctAnswers: ["AWS OpsWorks"]
        },

        // ACF 8
        {
            module: "ACF 8",
            questionText: "คุณกำลังออกแบบเว็บแอปพลิเคชันอีคอมเมิร์ซที่จะขยายขนาดเพื่อรองรับผู้ใช้พร้อมกันหลายแสนคน เทคโนโลยีฐานข้อมูลใดที่เหมาะสมที่สุดในการเก็บสถานะเซสชัน (session state)?",
            options: [
                "Amazon Relational Database Service (Amazon RDS)",
                "Amazon DynamoDB",
                "Amazon Redshift",
                "Amazon Simple Storage Service (Amazon S3)"
            ],
            correctAnswers: ["Amazon DynamoDB"]
        },
        {
            module: "ACF 8",
            questionText: "Amazon RDS จะแพตช์ซอฟต์แวร์ฐานข้อมูลโดยอัตโนมัติและสำรองข้อมูลฐานข้อมูลของคุณ โดยจัดเก็บข้อมูลสำรองตามระยะเวลาที่ผู้ใช้กำหนด และเปิดใช้งานการกู้คืน ณ จุดเวลาใดเวลาหนึ่ง (point in time recovery)",
            options: ["จริง", "เท็จ"],
            correctAnswers: ["จริง"]
        },
        {
            module: "ACF 8",
            questionText: "คุณต้องค้นหารายการในตาราง Amazon DynamoDB โดยใช้แอตทริบิวต์อื่นที่ไม่ใช่ Primary Key ของรายการ",
            options: [
                "PutItem",
                "Scan",
                "Query",
                "GetItem"
            ],
            correctAnswers: ["Scan"]
        },
        {
            module: "ACF 8",
            questionText: "ใน Amazon DynamoDB การดำเนินการ Query ช่วยให้คุณทำอะไรได้บ้าง? (เลือกคำตอบที่ดีที่สุด)",
            options: [
                "คิวรีตารางโดยใช้ Partition Key และตัวกรอง Sort Key (เป็นทางเลือก)",
                "คิวรี Secondary Index ใดๆ ที่มีอยู่สำหรับตาราง",
                "ดึงข้อมูลรายการจากตารางหรือ Secondary Index ได้อย่างมีประสิทธิภาพ",
                "ทั้งหมดที่กล่าวมา"
            ],
            correctAnswers: ["ทั้งหมดที่กล่าวมา"]
        },
        {
            module: "ACF 8",
            questionText: "บริการคลาวด์ของ AWS ใดที่เหมาะสมที่สุดสำหรับการวิเคราะห์ข้อมูลของคุณโดยใช้ภาษา SQL มาตรฐานและเครื่องมือ Business Intelligence (BI) ที่มีอยู่?",
            options: [
                "Amazon Relational Database Service (Amazon RDS)",
                "Amazon Simple Storage Service Glacier",
                "Amazon DynamoDB",
                "Amazon Redshift"
            ],
            correctAnswers: ["Amazon Redshift"]
        },
        {
            module: "ACF 8",
            questionText: "ใน Amazon DynamoDB แอตทริบิวต์คืออะไร? (เลือกคำตอบที่ดีที่สุด)",
            options: [
                "องค์ประกอบข้อมูลพื้นฐาน",
                "คอลเลกชันของรายการ",
                "คอลเลกชันของแอตทริบิวต์"
            ],
            correctAnswers: ["องค์ประกอบข้อมูลพื้นฐาน"]
        },
        {
            module: "ACF 8",
            questionText: "หากคุณกำลังพัฒนาแอปพลิเคชันที่ต้องการฐานข้อมูลที่มีประสิทธิภาพรวดเร็วมาก, สามารถปรับขนาดได้รวดเร็ว, และมีความยืดหยุ่นในสคีมาของฐานข้อมูล, คุณควรพิจารณาบริการใด?",
            options: [
                "Amazon Relational Database Service",
                "Amazon ElastiCache",
                "Amazon DynamoDB",
                "Amazon Redshift"
            ],
            correctAnswers: ["Amazon DynamoDB"]
        },
        {
            module: "ACF 8",
            questionText: "กรณีการใช้งานใดต่อไปนี้เหมาะสมสำหรับการใช้ Amazon Relational Database Services (Amazon RDS)?",
            options: [
                "อัตราการอ่าน/เขียนข้อมูลจำนวนมหาศาล",
                "คำขอ Get หรือ Put แบบง่ายๆ",
                "ธุรกรรมที่ซับซ้อน",
                "ทั้งหมดที่กล่าวมา"
            ],
            correctAnswers: ["ธุรกรรมที่ซับซ้อน"]
        },
        {
            module: "ACF 8",
            questionText: "คุณควรพิจารณาอะไรเมื่อเลือกประเภทฐานข้อมูล?",
            options: [
                "ขนาดข้อมูล",
                "ระยะเวลาการเข้าถึงข้อมูล",
                "ความถี่ในการคิวรี",
                "ความพร้อมใช้งานสูง",
                "ทั้งหมดที่กล่าวมา"
            ],
            correctAnswers: ["ทั้งหมดที่กล่าวมา"]
        },
        {
            module: "ACF 8",
            questionText: "บริษัทแห่งหนึ่งมีแอปพลิเคชันซึ่งประกอบด้วยเลเยอร์ .NET ที่เชื่อมต่อกับฐานข้อมูล MySQL พวกเขาต้องการย้ายแอปพลิเคชันนี้ไปยัง AWS และใช้คุณสมบัติของ AWS เช่น ความพร้อมใช้งานสูง และการสำรองข้อมูลอัตโนมัติ ฐานข้อมูลใดต่อไปนี้จะเป็นฐานข้อมูลในอุดมคติสำหรับกรณีการใช้งานนี้? (เลือกคำตอบที่ดีที่สุด)",
            options: [
                "Amazon RDS",
                "Amazon Aurora",
                "Amazon DynamoDB",
                "Amazon Redshift"
            ],
            correctAnswers: ["Amazon Aurora"]
        }
    ];

    const quizContainer = document.getElementById('quiz-container');
    const scoreTracker = document.getElementById('score-tracker');
    let score = 0;

    function updateScore() {
        scoreTracker.textContent = `คะแนน: ${score} / ${quizData.length}`;
    }

    function provideFeedback(questionBlock, questionData, submitButton) {
        questionBlock.classList.add('answered');
        submitButton.disabled = true;

        const selectedInputs = questionBlock.querySelectorAll('input:checked');
        const selectedAnswers = Array.from(selectedInputs).map(input => input.value);
        const correctAnswers = questionData.correctAnswers;

        const isCorrect = selectedAnswers.length === correctAnswers.length &&
            selectedAnswers.every(answer => correctAnswers.includes(answer));

        if (isCorrect) {
            score++;
            questionBlock.classList.add('correct');
        } else {
            questionBlock.classList.add('incorrect');
        }

        const allLabels = questionBlock.querySelectorAll('label');
        allLabels.forEach(label => {
            const input = label.querySelector('input');
            input.disabled = true;

            const isCorrectChoice = correctAnswers.includes(input.value);
            const isSelected = input.checked;

            if (isCorrectChoice) {
                label.classList.add('correct-choice');
            }
            if (isSelected && !isCorrectChoice) {
                label.classList.add('incorrect-choice');
            }
        });

        updateScore();
    }

    function loadQuiz() {
        quizContainer.innerHTML = '';
        score = 0;

        quizData.forEach((q, index) => {
            const questionBlock = document.createElement('div');
            questionBlock.className = 'question-block';
            questionBlock.id = `q-${index}`;

            const questionText = document.createElement('p');
            questionText.className = 'question-text';
            questionText.innerHTML = `<b>ข้อที่ ${index + 1} (${q.module}):</b> ${q.questionText}`;
            questionBlock.appendChild(questionText);

            if (q.helpText) {
                const helpText = document.createElement('p');
                helpText.className = 'help-text';
                helpText.textContent = q.helpText;
                questionBlock.appendChild(helpText);
            }

            const optionsContainer = document.createElement('div');
            optionsContainer.className = 'options-container';

            const inputType = q.correctAnswers.length > 1 ? 'checkbox' : 'radio';

            q.options.forEach(option => {
                const label = document.createElement('label');
                const input = document.createElement('input');
                input.type = inputType;
                input.name = `question${index}`;
                input.value = option;
                label.appendChild(input);
                label.append(option);
                optionsContainer.appendChild(label);
            });

            questionBlock.appendChild(optionsContainer);

            const submitButton = document.createElement('button');
            submitButton.textContent = 'ยืนยันคำตอบ';
            submitButton.className = 'submit-btn-single';
            submitButton.addEventListener('click', () => provideFeedback(questionBlock, q, submitButton));

            questionBlock.appendChild(submitButton);
            quizContainer.appendChild(questionBlock);
        });

        updateScore();
    }

    loadQuiz();
});

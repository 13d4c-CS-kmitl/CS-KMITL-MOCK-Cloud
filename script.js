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
        helpText: "(มีหลายคำตอบ)",
        options: [
          "CloudFront ไม่ทำงานกับเนื้อหาสตรีมมิง",
          "แนวทางปฏิบัติที่ดีที่สุดคือการสร้างเซิร์ฟเวอร์ต้นทางแยกกันสำหรับแต่ละภูมิภาคที่คุณให้บริการเนื้อหาสตรีมมิง",
          "แนวทางปฏิบัติที่ดีที่สุดคือการสร้าง Distribution สำหรับแต่ละภูมิภาคที่คุณให้บริการเนื้อหาสตรีมมิง",
          "แนวทางปฏิบัติที่ดีที่สุดคือการสร้างเซกเมนต์วิดีโอและจัดเก็บไว้ใน Amazon S3 bucket จากนั้นใช้ CloudFront เพื่อแคชเซกเมนต์เหล่านั้น"
        ],
        correctAnswers: ["CloudFront ไม่ทำงานกับเนื้อหาสตรีมมิง", "แนวทางปฏิบัติที่ดีที่สุดคือการสร้างเซกเมนต์วิดีโอและจัดเก็บไว้ใน Amazon S3 bucket จากนั้นใช้ CloudFront เพื่อแคชเซกเมนต์เหล่านั้น"]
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
    
      // ACA 12
      {
        module: "ACA 12",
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
        module: "ACA 12",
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
        module: "ACA 12",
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
        module: "ACA 12",
        questionText: "เนื้อหาประเภทใดบนหน้าเว็บที่สามารถแคชโดยใช้ Edge Cache ได้?",
        helpText: "(เลือก 2 ข้อ)",
        options: [
          "ตะกร้าสินค้าที่เต็มไปด้วยสินค้าของผู้ใช้",
          "อ็อบเจกต์เว็บ เช่น ไฮเปอร์ลิงก์",
          "เนื้อหาที่สร้างขึ้นแบบไดนามิก เช่น ชื่อผู้ใช้",
          "ข้อมูลที่ผู้ใช้สร้างขึ้น เช่น คำค้นหาที่ผู้ใช้ป้อน",
          "ไฟล์วิดีโอ เช่น การสาธิตผลิตภัณฑ์"
        ],
        correctAnswers: ["อ็อบเจกต์เว็บ เช่น ไฮเปอร์ลิงก์", "ไฟล์วิดีโอ เช่น การสาธิตผลิตภัณฑ์"]
      },
      {
        module: "ACA 12",
        questionText: "Amazon CloudFront เปิดใช้งานอะไร?",
        options: [
          "การแคชแบบสองทิศทางระหว่างผู้ใช้และโฮสต์ต้นทาง",
          "การแคชเนื้อหาหลายระดับและระดับภูมิภาค",
          "การประมวลผลธุรกรรมด้วยฐานข้อมูลในหน่วยความจำ",
          "การสร้างค่า Time-to-live (TTL) โดยอัตโนมัติ"
        ],
        correctAnswers: ["การแคشเนื้อหาหลายระดับและระดับภูมิภาค"]
      },
      {
        module: "ACA 12",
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
        module: "ACA 12",
        questionText: "ข้อความใดอธิบายวิธีที่มีประสิทธิภาพในการส่งมอบเนื้อหาวิดีโอแบบออนดีมานด์?",
        options: [
          "ใช้ Amazon S3 เพื่อจัดเก็บและให้บริการเนื้อหา",
          "เปิดใช้งานอินสแตนซ์ Amazon EC2 เพื่อโฮสต์และให้บริการเนื้อหาวิดีโอของคุณ",
          "ใช้ Amazon S3 เพื่อจัดเก็บเนื้อหา จากนั้นใช้ Amazon CloudFront เพื่อส่งมอบเนื้อหา",
          "เปิดใช้งานอินสแตนซ์ Amazon EC2 เพื่อโฮสต์เนื้อหาวิดีโอของคุณ จากนั้นใช้ Amazon CloudFront เพื่อส่งมอบเนื้อหา"
        ],
        correctAnswers: ["ใช้ Amazon S3 เพื่อจัดเก็บเนื้อหา จากนั้นใช้ Amazon CloudFront เพื่อส่งมอบเนื้อหา"]
      },
      {
        module: "ACA 12",
        questionText: "Amazon CloudFront มีบทบาทอย่างไรในการป้องกันการโจมตีแบบ Distributed Denial of Service (DDoS)?",
        options: [
          "กำหนดเส้นทางทราฟฟิกผ่าน Edge Location",
          "ควบคุมทราฟฟิกโดยใช้ IP Address ต้นทางของคำขอ",
          "จำกัดทราฟฟิกตามภูมิศาสตร์เพื่อช่วยบล็อกการโจมตีที่มาจากประเทศที่เฉพาะเจาะจง",
          "ทำการตรวจสอบแพ็กเก็ตเชิงลึก (deep packet inspection) เพื่อตรวจจับการโจมตี"
        ],
        correctAnswers: ["กำหนดเส้นทางทราฟฟิกผ่าน Edge Location"]
      },
      {
        module: "ACA 12",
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
        module: "ACA 12",
        questionText: "ควรใช้กลยุทธ์การแคชประเภทใดเมื่อมีข้อมูลที่ต้องอัปเดตแบบเรียลไทม์?",
        options: [
          "Cache-control headers",
          "Lazy loading",
          "Write-through",
          "Time to live (TTL)"
        ],
        correctAnswers: ["Write-through"]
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
        submitButton.disabled = true; // ปิดปุ่มหลังจากกด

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
            input.disabled = true; // ปิดการใช้งานตัวเลือก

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
            
            // สร้างปุ่ม Submit สำหรับแต่ละข้อ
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
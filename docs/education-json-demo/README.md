# تجربة ملفات المدينة في قطاع التعليم

[افتح مختبر بيانات التعليم](https://madinati-city-learning-lab.wael2yasser3.chatgpt.site/education-v8.html). تستخدم هذه الأمثلة رسائل محاكاة V3 موجهة إلى وكيل بيانات التعليم ED1. نفّذنا 13 تجربة رفع من المتصفح على الموقع المنشور، وأكملنا في كل تجربة السؤال الأول والتدريب والاختبار المستقل.

## جرّب بنفسك

1. نزّل الحزمة وفكّ الضغط عنها.
2. افتح الموقع واختر القطاع من قائمة «مصدر النشاط».
3. استخدم حقل استيراد JSON واختر الملف من مجلد القطاع داخل `inputs/`. للنفايات والطاقة والمياه، اختر `both.json`، أو اختر الملفين المنفصلين معًا، أو ارفع `reading-1.json` ثم `reading-2.json`.
4. راجع القراءات ثم حلّ النشاط وافتح «دليل المعلّم على هذا الجهاز» لمراجعة الإجابات. عند تجربة طريقة أخرى اضغط «استخدم قراءات المرجع» أولًا. إذا ظهر النشاط مكتملًا من تجربة سابقة، اضغط «أعد النشاط».

بعد رفع مثال النفايات، افتح «ماذا لو تغيّرت القراءة الثانية؟» وجرّب 60 كغ. قارن النتيجة مع القراءتين الأصليتين، ثم راجع [لقطة المحاكاة](screenshots/waste-what-if.png) و[لقطة دليل المعلّم](screenshots/waste-teacher.png).

## الأمثلة والنتائج

| القطاع | ملفات JSON للرفع | النتيجة المتوقعة | لقطة النتيجة |
|---|---|---|---|
| النفايات | [القراءتان](inputs/waste/both.json) · [الأولى](inputs/waste/reading-1.json) · [الثانية](inputs/waste/reading-2.json) | من 40 إلى 55 كغ: زيادة 15 كغ (37.5%) | [الصورة](screenshots/waste-combined.png) |
| الطاقة | [القراءتان](inputs/energy/both.json) · [الأولى](inputs/energy/reading-1.json) · [الثانية](inputs/energy/reading-2.json) | من 100 إلى 120 kWh: زيادة 20 kWh (20%) | [الصورة](screenshots/energy-combined.png) |
| المياه | [القراءتان](inputs/water/both.json) · [الأولى](inputs/water/reading-1.json) · [الثانية](inputs/water/reading-2.json) | من 8 إلى 12 م³: زيادة 4 م³ (50%) | [الصورة](screenshots/water-combined.png) |
| الصحة | [القراءة](inputs/healthcare/reading.json) | 4 أسرّة متاحة، وبعد حجز سرير يتبقى 3 | [الصورة](screenshots/healthcare-single.png) |
| الطوارئ | [القراءة](inputs/emergency/reading.json) | مرجع الموافقة APR-DEMO-01، وقرار الرفض عند غياب الموافقة | [الصورة](screenshots/emergency-single.png) |
| الزراعة | [القراءة](inputs/agriculture/reading.json) | توقّع حصاد 30 كغ = 30,000 غرام | [الصورة](screenshots/agriculture-single.png) |
| المواصلات | [القراءة](inputs/transportation/reading.json) | 120 ثانية تأخير = دقيقتان | [الصورة](screenshots/transportation-single.png) |

[تصفّح تقرير التجارب المصوّر](RESULTS.md) أو [افتح سجل النتائج بصيغة JSON](results.json).

بعد إكمال نشاط الطاقة أنتجت صفحة التعليم [رسالة سياق الجدول الموجهة إلى الطاقة](outputs/education.facility.context.json). هذه عيّنة للمخرجات. اختُبر في هذه الحزمة استيراد الملفات في المتصفح؛ إثبات التبادل الشبكي مع فرق القطاعات يتطلب اختبارًا مشتركًا عبر مركز التكامل.

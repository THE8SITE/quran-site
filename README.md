# موقع القرآن الكريم

## الرفع على Netlify (موصى به)
1. ارفع هذا المجلد على مستودع GitHub (الفرع main).
2. في Netlify: Add new site > Import from Git، واختر المستودع.
3. من Site configuration > Identity: فعّل Identity، ثم فعّل Git Gateway من Services.
4. من Identity > Invite users: أضف بريدك، وافتح الرابط في الدعوة لتعيين كلمة المرور.
5. لوحة التحكم على: https://اسم-موقعك.netlify.app/admin/

## الرفع على GitHub Pages
الموقع يعمل مباشرة (Settings > Pages). لوحة /admin تحتاج Netlify، أو عدّل ملفين data/*.json يدويًا.

## التحكم في المحتوى
- القراء: أضف اسم القارئ ورابط المجلد الذي تبدأ منه ملفات 001.mp3 حتى 114.mp3.
- الفيديو: أضف رقم السورة ورابط MP4 مباشر أو رابط يوتيوب.
- نص القرآن يُحمّل من alquran.cloud (رواية حفص بالرسم العثماني) ويُخزَّن في المتصفح.

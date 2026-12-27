Saraswati TV — Remote D-Pad Fix Package
========================================

IMPORTANT: Ye package aapke existing Saraswati TV v16 app ko overwrite NAHI karta,
taaki aapka syllabus, teachers, aur photo safe rahein.

Step 1: Apne existing Saraswati-for-tv repo mein `dpad-fix.js` upload karein.
Step 2: Apne existing `index.html` mein bilkul neeche `</body>` se pehle ye 1 line add karein:

    <script src="dpad-fix.js"></script>

Step 3: GitHub par "Commit changes" dabayein, 1-2 minute wait karein, aur Fire TV par
Settings -> Applications -> Saraswati TV -> Clear cache karke app dobara kholein.

Isse kya fix hoga:
- Remote ke Down arrow se focus seedha "Start Saraswati TV" button par aayega.
- Focused button par bright white + blue highlight border dikhega.
- OK / Enter / DPAD_CENTER dabane se button reliably click hoga.
- Yellow "Start Saraswati TV" button ka text crisp aur dark dikhega.

Note: Is ZIP ke andar di gayi `index.html` sirf ek standalone D-Pad test/setup screen hai.
Ise apne full v16 `index.html` ke upar replace MAT karna — sirf `dpad-fix.js` ko apne
existing repo mein add karna hai.

const errors = {

    "0X80070005": {
        category: "windows",
        title: "الوصول مرفوض",
        meaning: "نظام Windows منع الوصول أو تنفيذ العملية.",
        solution: "جرّب تشغيل البرنامج كمسؤول وتأكد من الصلاحيات."
    },

    "0X80070002": {
        category: "windows",
        title: "الملف غير موجود",
        meaning: "تعذر على Windows العثور على الملف المطلوب.",
        solution: "تأكد من وجود الملف والمسار الصحيح."
    },

    "0X80070057": {
        category: "windows",
        title: "المعامل غير صحيح",
        meaning: "تم إدخال قيمة أو إعداد غير صحيح.",
        solution: "راجع الإعدادات والقيم التي أدخلتها."
    },

    "0X80070490": {
        category: "windows",
        title: "العنصر غير موجود",
        meaning: "تعذر على Windows العثور على عنصر مطلوب.",
        solution: "أعد تشغيل الجهاز وحاول مرة أخرى."
    },

    "0X80070570": {
        category: "windows",
        title: "الملف تالف",
        meaning: "قد يكون الملف أو البيانات تالفة.",
        solution: "حاول إعادة تنزيل الملف أو استخدام نسخة أخرى."
    },

    "WINDOWS SLOW": {
        category: "windows",
        title: "Windows بطيء",
        meaning: "نظام Windows يعمل ببطء.",
        solution: "أغلق البرامج غير الضرورية وأعد تشغيل الكمبيوتر."
    },

    "WINDOWS UPDATE": {
        category: "windows",
        title: "مشكلة في تحديث Windows",
        meaning: "تعذر تثبيت تحديث Windows.",
        solution: "تأكد من الإنترنت والمساحة المتوفرة."
    },

    "WINDOWS FREEZING": {
        category: "windows",
        title: "Windows يتجمد",
        meaning: "النظام يتوقف عن الاستجابة.",
        solution: "أعد تشغيل الكمبيوتر وتحقق من البرامج والتعريفات."
    },

    "WINDOWS CRASH": {
        category: "windows",
        title: "Windows يتوقف فجأة",
        meaning: "النظام يتوقف أو يغلق بشكل مفاجئ.",
        solution: "تحقق من تحديثات Windows والتعريفات."
    },

    "BLUE SCREEN": {
        category: "windows",
        title: "الشاشة الزرقاء",
        meaning: "حدث خطأ خطير أدى إلى توقف Windows.",
        solution: "تحقق من التعريفات والذاكرة والبرامج المثبتة حديثًا."
    },

    "NO INTERNET": {
        category: "internet",
        title: "لا يوجد إنترنت",
        meaning: "الكمبيوتر لا يستطيع الاتصال بالإنترنت.",
        solution: "تحقق من اتصال الشبكة وأعد تشغيل الراوتر."
    },

    "INTERNET SLOW": {
        category: "internet",
        title: "الإنترنت بطيء",
        meaning: "سرعة الإنترنت أقل من المعتاد.",
        solution: "أعد تشغيل الراوتر وتحقق من الأجهزة المتصلة."
    },

    "DNS ERROR": {
        category: "internet",
        title: "خطأ في DNS",
        meaning: "تعذر العثور على عنوان الموقع.",
        solution: "تحقق من اتصال الإنترنت وإعدادات DNS."
    },

    "IP ERROR": {
        category: "internet",
        title: "مشكلة في عنوان IP",
        meaning: "الجهاز لم يحصل على عنوان IP صحيح.",
        solution: "أعد تشغيل الراوتر والكمبيوتر."
    },

    "NETWORK NOT FOUND": {
        category: "internet",
        title: "الشبكة غير موجودة",
        meaning: "الجهاز لا يستطيع العثور على الشبكة.",
        solution: "تأكد من تشغيل الراوتر والشبكة."
    },

    "CONNECTION REFUSED": {
        category: "internet",
        title: "تم رفض الاتصال",
        meaning: "تعذر الاتصال بالخادم.",
        solution: "تحقق من الإنترنت وحاول مرة أخرى."
    },

    "CONNECTION RESET": {
        category: "internet",
        title: "تم قطع الاتصال",
        meaning: "انقطع الاتصال بالخادم.",
        solution: "أعد تحميل الصفحة وتحقق من الشبكة."
    },

    "NO NETWORK": {
        category: "internet",
        title: "لا توجد شبكة",
        meaning: "الجهاز لا يجد اتصالًا بالشبكة.",
        solution: "تحقق من Wi-Fi أو كابل الشبكة."
    },

    "ETHERNET ERROR": {
        category: "internet",
        title: "مشكلة في Ethernet",
        meaning: "اتصال كابل الشبكة لا يعمل بشكل صحيح.",
        solution: "تحقق من الكابل والمنفذ."
    },

    "NETWORK DISCONNECT": {
        category: "internet",
        title: "الشبكة تفصل",
        meaning: "الاتصال بالشبكة ينقطع باستمرار.",
        solution: "أعد تشغيل الراوتر وتحقق من الكابلات."
    },

    "WIFI NOT WORKING": {
        category: "wifi",
        title: "الواي فاي لا يعمل",
        meaning: "الجهاز لا يستطيع الاتصال بشبكة Wi-Fi.",
        solution: "أعد تشغيل Wi-Fi والراوتر."
    },

    "WIFI SLOW": {
        category: "wifi",
        title: "الواي فاي بطيء",
        meaning: "سرعة Wi-Fi منخفضة.",
        solution: "اقترب من الراوتر وتحقق من قوة الإشارة."
    },

    "WIFI DISCONNECT": {
        category: "wifi",
        title: "الواي فاي يفصل",
        meaning: "اتصال Wi-Fi ينقطع باستمرار.",
        solution: "أعد تشغيل الراوتر وتحقق من تعريف الشبكة."
    },

    "WIFI PASSWORD": {
        category: "wifi",
        title: "كلمة مرور Wi-Fi خاطئة",
        meaning: "تعذر الاتصال بسبب كلمة المرور.",
        solution: "تأكد من كتابة كلمة المرور بشكل صحيح."
    },

    "WIFI LIMITED": {
        category: "wifi",
        title: "اتصال Wi-Fi محدود",
        meaning: "الجهاز متصل بالشبكة لكن الإنترنت لا يعمل.",
        solution: "أعد تشغيل الراوتر وتحقق من إعدادات الشبكة."
    },

    "WIFI DRIVER": {
        category: "wifi",
        title: "مشكلة في تعريف Wi-Fi",
        meaning: "تعريف الشبكة قديم أو به مشكلة.",
        solution: "حدّث تعريف كرت الشبكة."
    },

    "WIFI SIGNAL WEAK": {
        category: "wifi",
        title: "إشارة Wi-Fi ضعيفة",
        meaning: "الجهاز بعيد عن الراوتر أو توجد عوائق.",
        solution: "اقترب من الراوتر."
    },

    "WIFI CANNOT CONNECT": {
        category: "wifi",
        title: "لا يمكن الاتصال بالواي فاي",
        meaning: "الجهاز يرفض الاتصال بالشبكة.",
        solution: "انسَ الشبكة ثم أعد الاتصال بها."
    },

    "WIFI DISABLED": {
        category: "wifi",
        title: "الواي فاي متوقف",
        meaning: "ميزة Wi-Fi غير مفعلة.",
        solution: "فعّل Wi-Fi من إعدادات الشبكة."
    },

    "WIFI NETWORK HIDDEN": {
        category: "wifi",
        title: "شبكة Wi-Fi مخفية",
        meaning: "الشبكة لا تظهر في قائمة الشبكات.",
        solution: "أضف الشبكة يدويًا."
    },

    "WIFI AUTHENTICATION": {
        category: "wifi",
        title: "فشل التحقق من Wi-Fi",
        meaning: "تعذر التحقق من بيانات الاتصال بالشبكة.",
        solution: "تحقق من اسم الشبكة وكلمة المرور."
    },

    "PRINTER NOT PRINTING": {
        category: "printer",
        title: "الطابعة لا تطبع",
        meaning: "الكمبيوتر لا يستطيع تنفيذ أمر الطباعة.",
        solution: "تأكد من تشغيل الطابعة ووجود الورق."
    },

    "PRINTER OFFLINE": {
        category: "printer",
        title: "الطابعة غير متصلة",
        meaning: "الكمبيوتر لا يستطيع التواصل مع الطابعة.",
        solution: "تأكد من تشغيل الطابعة واتصالها."
    },

    "PRINTER ERROR": {
        category: "printer",
        title: "خطأ في الطابعة",
        meaning: "الطابعة تواجه مشكلة في التشغيل.",
        solution: "أعد تشغيل الطابعة وتحقق من الشاشة."
    },

    "PRINTER DRIVER": {
        category: "printer",
        title: "مشكلة في تعريف الطابعة",
        meaning: "تعريف الطابعة قديم أو غير صحيح.",
        solution: "حدّث تعريف الطابعة."
    },

    "PAPER JAM": {
        category: "printer",
        title: "انحشار الورق",
        meaning: "يوجد ورق عالق داخل الطابعة.",
        solution: "أوقف الطابعة وأزل الورق العالق."
    },

    "NO INK": {
        category: "printer",
        title: "الحبر منخفض",
        meaning: "مستوى الحبر منخفض أو فارغ.",
        solution: "استبدل خرطوشة الحبر."
    },

    "PRINTER NOT DETECTED": {
        category: "printer",
        title: "الطابعة غير معروفة",
        meaning: "الكمبيوتر لا يتعرف على الطابعة.",
        solution: "تحقق من الكابل أو الشبكة وثبت التعريف."
    },

    "PRINT QUEUE": {
        category: "printer",
        title: "مشكلة في قائمة الطباعة",
        meaning: "هناك مستندات عالقة في قائمة الطباعة.",
        solution: "امسح قائمة الطباعة وأعد تشغيل الطابعة."
    },

    "PRINTER SLOW": {
        category: "printer",
        title: "الطباعة بطيئة",
        meaning: "الطابعة تستغرق وقتًا طويلًا للطباعة.",
        solution: "تحقق من إعدادات الطباعة والاتصال."
    },

    "PRINTER PAPER": {
        category: "printer",
        title: "مشكلة في الورق",
        meaning: "الطابعة لا تتعرف على الورق.",
        solution: "رتب الورق وتأكد من المقاس الصحيح."
    },

    "NO SOUND": {
        category: "sound",
        title: "لا يوجد صوت",
        meaning: "الكمبيوتر لا يصدر صوتًا.",
        solution: "تحقق من مستوى الصوت ومخرج الصوت."
    },

    "MIC NOT WORKING": {
        category: "sound",
        title: "الميكروفون لا يعمل",
        meaning: "الكمبيوتر لا يستقبل الصوت.",
        solution: "تحقق من الميكروفون والصلاحيات."
    },

    "HEADPHONES NOT WORKING": {
        category: "sound",
        title: "السماعات لا تعمل",
        meaning: "سماعات الرأس لا تصدر صوتًا.",
        solution: "تحقق من التوصيل ومخرج الصوت."
    },

    "NO AUDIO DEVICE": {
        category: "sound",
        title: "جهاز الصوت غير موجود",
        meaning: "Windows لا يتعرف على جهاز الصوت.",
        solution: "حدّث تعريف الصوت."
    },

    "AUDIO DRIVER": {
        category: "sound",
        title: "مشكلة في تعريف الصوت",
        meaning: "تعريف الصوت قديم أو به مشكلة.",
        solution: "حدّث تعريف كرت الصوت."
    },

    "MIC NOT DETECTED": {
        category: "sound",
        title: "الميكروفون غير معروف",
        meaning: "Windows لا يتعرف على الميكروفون.",
        solution: "تحقق من التوصيل والصلاحيات."
    },

    "SPEAKER NOT WORKING": {
        category: "sound",
        title: "السماعات الخارجية لا تعمل",
        meaning: "السماعات لا تصدر صوتًا.",
        solution: "تحقق من الكابل ومخرج الصوت."
    },

    "LOW SOUND": {
        category: "sound",
        title: "الصوت منخفض",
        meaning: "مستوى الصوت منخفض جدًا.",
        solution: "ارفع مستوى الصوت وتحقق من الإعدادات."
    },

    "AUDIO DISTORTED": {
        category: "sound",
        title: "الصوت مشوش",
        meaning: "الصوت يصدر بشكل غير واضح.",
        solution: "تحقق من السماعات وتحديث تعريف الصوت."
    },

    "AUDIO CUTTING": {
        category: "sound",
        title: "الصوت يتقطع",
        meaning: "الصوت ينقطع بشكل متكرر.",
        solution: "تحقق من الاتصال وتعريف الصوت."
    },

    "DISK FULL": {
        category: "storage",
        title: "القرص ممتلئ",
        meaning: "مساحة التخزين غير كافية.",
        solution: "احذف الملفات غير الضرورية."
    },

    "LOW STORAGE": {
        category: "storage",
        title: "مساحة التخزين منخفضة",
        meaning: "المساحة المتوفرة قليلة.",
        solution: "احذف الملفات المؤقتة وغير الضرورية."
    },

    "HARD DISK ERROR": {
        category: "storage",
        title: "خطأ في القرص",
        meaning: "قد توجد مشكلة في وحدة التخزين.",
        solution: "افحص القرص وخذ نسخة احتياطية."
    },

    "SSD NOT FOUND": {
        category: "storage",
        title: "SSD غير موجود",
        meaning: "النظام لا يتعرف على SSD.",
        solution: "تحقق من التوصيلات وإدارة الأقراص."
    },

    "HARD DRIVE NOT FOUND": {
        category: "storage",
        title: "الهاردسك غير موجود",
        meaning: "النظام لا يتعرف على القرص.",
        solution: "تحقق من الكابلات وإعدادات BIOS."
    },

    "FILE CORRUPTED": {
        category: "storage",
        title: "الملف تالف",
        meaning: "الملف يحتوي على بيانات تالفة.",
        solution: "حاول استخدام نسخة احتياطية."
    },

    "CANNOT DELETE FILE": {
        category: "storage",
        title: "لا يمكن حذف الملف",
        meaning: "الملف مستخدم أو لا توجد صلاحية لحذفه.",
        solution: "أغلق البرنامج الذي يستخدم الملف."
    },

    "CANNOT COPY FILE": {
        category: "storage",
        title: "لا يمكن نسخ الملف",
        meaning: "تعذر نسخ الملف.",
        solution: "تأكد من المساحة والصلاحيات."
    },

    "DISK SLOW": {
        category: "storage",
        title: "القرص بطيء",
        meaning: "سرعة التخزين منخفضة.",
        solution: "تحقق من حالة القرص والمساحة."
    },

    "FILE MISSING": {
        category: "storage",
        title: "الملف مفقود",
        meaning: "تعذر العثور على الملف.",
        solution: "ابحث عن الملف في النسخ الاحتياطية."
    },

    "RAM ERROR": {
        category: "hardware",
        title: "مشكلة في RAM",
        meaning: "قد توجد مشكلة في الذاكرة.",
        solution: "شغّل أداة تشخيص ذاكرة Windows."
    },

    "PC OVERHEATING": {
        category: "hardware",
        title: "ارتفاع حرارة الكمبيوتر",
        meaning: "درجة حرارة الجهاز مرتفعة.",
        solution: "نظف فتحات التهوية وتأكد من عمل المراوح."
    },

    "PC RESTARTING": {
        category: "hardware",
        title: "الكمبيوتر يعيد التشغيل",
        meaning: "الجهاز يعيد التشغيل فجأة.",
        solution: "تحقق من الحرارة ومصدر الطاقة."
    },

    "PC SHUTDOWN": {
        category: "hardware",
        title: "الكمبيوتر ينطفئ فجأة",
        meaning: "الجهاز يتوقف بدون تنبيه.",
        solution: "تحقق من الحرارة والطاقة."
    },

    "USB NOT WORKING": {
        category: "hardware",
        title: "USB لا يعمل",
        meaning: "الكمبيوتر لا يتعرف على USB.",
        solution: "جرّب منفذ USB آخر."
    },

    "USB DISCONNECT": {
        category: "hardware",
        title: "USB يفصل",
        meaning: "جهاز USB يتصل ويفصل باستمرار.",
        solution: "جرّب منفذًا آخر وتحقق من الكابل."
    },

    "BLUETOOTH ERROR": {
        category: "hardware",
        title: "البلوتوث لا يعمل",
        meaning: "Bluetooth لا يعمل بشكل صحيح.",
        solution: "فعّل Bluetooth وحدّث تعريفه."
    },

    "CAMERA ERROR": {
        category: "hardware",
        title: "الكاميرا لا تعمل",
        meaning: "الكمبيوتر لا يستطيع الوصول إلى الكاميرا.",
        solution: "تحقق من صلاحيات الكاميرا وتعريفها."
    },

    "KEYBOARD ERROR": {
        category: "hardware",
        title: "لوحة المفاتيح لا تعمل",
        meaning: "الكمبيوتر لا يستجيب للوحة المفاتيح.",
        solution: "أعد توصيل لوحة المفاتيح."
    },

    "MOUSE ERROR": {
        category: "hardware",
        title: "الماوس لا يعمل",
        meaning: "الكمبيوتر لا يستجيب للماوس.",
        solution: "أعد توصيل الماوس أو جرّب منفذًا آخر."
    },

    "BLACK SCREEN": {
        category: "display",
        title: "الشاشة سوداء",
        meaning: "الجهاز يعمل لكن لا تظهر الصورة.",
        solution: "تحقق من كابل الشاشة."
    },

    "NO DISPLAY": {
        category: "display",
        title: "لا توجد صورة",
        meaning: "لا تظهر صورة على الشاشة.",
        solution: "تحقق من الشاشة والكابلات."
    },

    "SCREEN FLICKER": {
        category: "display",
        title: "الشاشة تومض",
        meaning: "الصورة تظهر وتختفي.",
        solution: "حدّث تعريف كرت الشاشة."
    },

    "GPU ERROR": {
        category: "display",
        title: "مشكلة في كرت الشاشة",
        meaning: "قد توجد مشكلة في كرت الشاشة.",
        solution: "حدّث تعريف كرت الشاشة."
    },

    "SCREEN FREEZE": {
        category: "display",
        title: "الشاشة متجمدة",
        meaning: "الصورة لا تستجيب.",
        solution: "أعد تشغيل الجهاز وتحقق من التعريفات."
    },

    "SCREEN RESOLUTION": {
        category: "display",
        title: "مشكلة في دقة الشاشة",
        meaning: "دقة الشاشة غير مناسبة.",
        solution: "غيّر دقة الشاشة من إعدادات العرض."
    },

    "SCREEN DRIVER": {
        category: "display",
        title: "مشكلة في تعريف الشاشة",
        meaning: "تعريف كرت الشاشة قديم أو تالف.",
        solution: "حدّث تعريف كرت الشاشة."
    },

    "SECOND MONITOR": {
        category: "display",
        title: "الشاشة الثانية لا تعمل",
        meaning: "الجهاز لا يتعرف على الشاشة الثانية.",
        solution: "تحقق من الكابل وإعدادات العرض."
    },

    "HDMI NOT WORKING": {
        category: "display",
        title: "HDMI لا يعمل",
        meaning: "الاتصال عبر HDMI لا يعمل.",
        solution: "جرّب كابل HDMI أو منفذًا آخر."
    },

    "MONITOR NOT DETECTED": {
        category: "display",
        title: "الشاشة غير معروفة",
        meaning: "الكمبيوتر لا يتعرف على الشاشة.",
        solution: "تحقق من الكابل ومصدر الإدخال."
    },

    "APP NOT OPENING": {
        category: "software",
        title: "البرنامج لا يفتح",
        meaning: "البرنامج لا يبدأ.",
        solution: "أعد تشغيل الكمبيوتر أو أعد تثبيت البرنامج."
    },

    "APP CRASHING": {
        category: "software",
        title: "البرنامج يغلق فجأة",
        meaning: "البرنامج يتوقف أثناء الاستخدام.",
        solution: "حدّث البرنامج أو أعد تثبيته."
    },

    "INSTALL ERROR": {
        category: "software",
        title: "خطأ أثناء التثبيت",
        meaning: "تعذر تثبيت البرنامج.",
        solution: "تأكد من المساحة والصلاحيات."
    },

    "PROGRAM NOT RESPONDING": {
        category: "software",
        title: "البرنامج لا يستجيب",
        meaning: "البرنامج متوقف عن الاستجابة.",
        solution: "انتظر قليلًا أو أغلق البرنامج من إدارة المهام."
    },

    "PROGRAM SLOW": {
        category: "software",
        title: "البرنامج بطيء",
        meaning: "البرنامج يعمل ببطء.",
        solution: "أغلق البرامج الأخرى وحدّث البرنامج."
    },

    "MISSING DLL": {
        category: "software",
        title: "ملف DLL مفقود",
        meaning: "البرنامج يحتاج إلى ملف DLL غير موجود.",
        solution: "أعد تثبيت البرنامج أو مكوناته."
    },

    "SOFTWARE UPDATE": {
        category: "software",
        title: "مشكلة تحديث البرنامج",
        meaning: "تعذر تحديث البرنامج.",
        solution: "تحقق من الإنترنت والمساحة والصلاحيات."
    },

    "LICENSE ERROR": {
        category: "software",
        title: "مشكلة في ترخيص البرنامج",
        meaning: "البرنامج لا يتعرف على الترخيص.",
        solution: "تحقق من بيانات الترخيص واتصال الإنترنت."
    },

    "FILE TYPE ERROR": {
        category: "software",
        title: "نوع الملف غير مدعوم",
        meaning: "البرنامج لا يستطيع فتح نوع الملف.",
        solution: "استخدم برنامجًا يدعم نوع الملف."
    },

    "SOFTWARE CONFLICT": {
        category: "software",
        title: "تعارض بين البرامج",
        meaning: "قد يتعارض برنامجان أو أكثر.",
        solution: "أغلق البرامج غير الضرورية وحدّثها."
    },

    "BOOT ERROR": {
        category: "boot",
        title: "خطأ أثناء الإقلاع",
        meaning: "Windows لم يبدأ بشكل طبيعي.",
        solution: "جرّب إصلاح بدء التشغيل."
    },

    "BOOT LOOP": {
        category: "boot",
        title: "إعادة التشغيل المستمرة",
        meaning: "الجهاز يعيد التشغيل باستمرار.",
        solution: "جرّب الوضع الآمن أو إصلاح بدء التشغيل."
    },

    "BIOS ERROR": {
        category: "boot",
        title: "مشكلة في BIOS",
        meaning: "هناك مشكلة في BIOS أو إعداداته.",
        solution: "راجع إعدادات BIOS بحذر."
    },

    "NO BOOT DEVICE": {
        category: "boot",
        title: "لا يوجد جهاز إقلاع",
        meaning: "الجهاز لم يجد وحدة يمكن الإقلاع منها.",
        solution: "تحقق من القرص وإعدادات BIOS."
    },

    "BOOT DEVICE NOT FOUND": {
        category: "boot",
        title: "جهاز الإقلاع غير موجود",
        meaning: "تعذر العثور على قرص النظام.",
        solution: "تحقق من وحدة التخزين وإعدادات الإقلاع."
    },

    "STARTUP REPAIR": {
        category: "boot",
        title: "مشكلة في بدء التشغيل",
        meaning: "Windows يحتاج إلى إصلاح بدء التشغيل.",
        solution: "استخدم أداة إصلاح بدء التشغيل."
    },

    "BOOTMGR MISSING": {
        category: "boot",
        title: "ملف BOOTMGR مفقود",
        meaning: "ملف مهم لبدء تشغيل Windows غير موجود.",
        solution: "استخدم أدوات إصلاح بدء التشغيل."
    },

    "OPERATING SYSTEM NOT FOUND": {
        category: "boot",
        title: "نظام التشغيل غير موجود",
        meaning: "الجهاز لم يجد Windows.",
        solution: "تحقق من القرص وإعدادات الإقلاع."
    },

    "BIOS BATTERY": {
        category: "boot",
        title: "مشكلة بطارية BIOS",
        meaning: "قد تكون بطارية CMOS ضعيفة.",
        solution: "افحص بطارية اللوحة الأم عند الحاجة."
    },

    "BOOT CONFIGURATION": {
        category: "boot",
        title: "مشكلة في إعدادات الإقلاع",
        meaning: "إعدادات الإقلاع قد تكون غير صحيحة.",
        solution: "تحقق من إعدادات BIOS وأداة إصلاح Windows."
    }

};
function showResult(error) {
    const result = document.getElementById("result");

    if (!error) {
        result.innerHTML = `
            <h2>لم يتم العثور على المشكلة</h2>
            <p>جرّب كتابة وصف أبسط للمشكلة.</p>
        `;
        return;
    }

    result.innerHTML = `
        <h2>${error.title}</h2>
        <h3>المعنى</h3>
        <p>${error.meaning}</p>
        <h3>الحل</h3>
        <p>${error.solution}</p>
    `;
}

function findError() {
    const input = document.getElementById("errorInput").value.trim().toLowerCase();

    if (!input) {
        showResult(null);
        return;
    }

    // البحث برقم أو رمز الخطأ
    const code = input.toUpperCase();

    if (errors[code]) {
        showResult(errors[code]);
        return;
    }

    // الإنترنت
    if (
        input.includes("نت") ||
        input.includes("انترنت") ||
        input.includes("إنترنت")
    ) {
        showResult(errors["NO INTERNET"]);
        return;
    }

    // Wi-Fi
    if (
        input.includes("واي") ||
        input.includes("وايفاي") ||
        input.includes("wifi")
    ) {
        showResult(errors["WIFI NOT WORKING"]);
        return;
    }

    // الصوت
    if (
        input.includes("صوت") ||
        input.includes("اسمع") ||
        input.includes("أسمع") ||
        input.includes("سماعة")
    ) {
        showResult(errors["NO SOUND"]);
        return;
    }

    // الطابعة
    if (
        input.includes("طابعة") ||
        input.includes("طباع")
    ) {
        showResult(errors["PRINTER NOT PRINTING"]);
        return;
    }

    // الشاشة
    if (
        input.includes("شاشة") ||
        input.includes("شاشه")
    ) {
        showResult(errors["BLACK SCREEN"]);
        return;
    }

    // USB
    if (
        input.includes("usb") ||
        input.includes("يو اس بي")
    ) {
        showResult(errors["USB NOT WORKING"]);
        return;
    }

    // البحث داخل بيانات المشاكل
    for (const key in errors) {
        const error = errors[key];

        if (
            error.title.toLowerCase().includes(input) ||
            error.meaning.toLowerCase().includes(input) ||
            error.solution.toLowerCase().includes(input)
        ) {
            showResult(error);
            return;
        }
    }

    showResult(null);
}

function clearSearch() {
    document.getElementById("errorInput").value = "";
    document.getElementById("result").innerHTML = "";
}

function showCategory(category) {
    const result = document.getElementById("result");

    if (category === "all") {
        result.innerHTML = `
            <h2>جميع المشاكل</h2>
            <p>عدد المشاكل: ${Object.keys(errors).length}</p>
        `;
        return;
    }

    const categoryErrors = Object.values(errors).filter(
        error => error.category === category
    );

    if (categoryErrors.length === 0) {
        result.innerHTML = `
            <h2>لا توجد مشاكل في هذا القسم</h2>
        `;
        return;
    }

    let html = "<h2>مشاكل القسم</h2>";

    categoryErrors.forEach(error => {
        html += `
            <div class="error-item">
                <h3>${error.title}</h3>
                <p><strong>المعنى:</strong> ${error.meaning}</p>
                <p><strong>الحل:</strong> ${error.solution}</p>
            </div>
        `;
    });

    result.innerHTML = html;
}
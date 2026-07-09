async function analyzeFile() {
    const fileInput = document.getElementById('excelFile'); 
    if (!fileInput.files[0]) {
        alert("الرجاء اختيار ملف أولاً!");
        return;
    }

    const formData = new FormData();
    formData.append("file", fileInput.files[0]);

    try {
        const response = await fetch("http://127.0.0.1:8000/analyze", {
            method: "POST",
            body: formData
        });

        if (!response.ok) throw new Error("فشلت عملية التحليل من السيرفر");

        const data = await response.json();

        // ملاءمة الأرقام بالـ HTML الجديد
        document.getElementById('totalRows').innerText = data.total_rows !== undefined ? data.total_rows.toLocaleString() : "0";
        document.getElementById('totalColumns').innerText = data.total_columns !== undefined ? data.total_columns.toLocaleString() : "0";
        document.getElementById('duplicateRows').innerText = data.duplicate_rows !== undefined ? data.duplicate_rows.toLocaleString() : "0";
        document.getElementById('missingValues').innerText = data.missing_values !== undefined ? data.missing_values.toLocaleString() : "0";
        document.getElementById('untrimmedSpaces').innerText = data.untrimmed_spaces !== undefined ? data.untrimmed_spaces.toLocaleString() : "0";

        // إظهار كارت النتائج بشكل أنيق
        const resultsSection = document.getElementById('resultsSection');
        resultsSection.classList.remove('hidden');

        alert("🔍 تم تحليل الملف وتحديث تقرير البيانات بنجاح!");

    } catch (error) {
        console.error("خطأ أثناء التحليل:", error);
        alert("حدث خطأ أثناء محاولة الاتصال بالسيرفر للتحليل!");
    }
}

async function cleanFile() {
    const fileInput = document.getElementById('excelFile');
    if (!fileInput.files[0]) {
        alert("الرجاء اختيار ملف أولاً!");
        return;
    }

    const formData = new FormData();
    formData.append("file", fileInput.files[0]);

    try {
        const response = await fetch("http://127.0.0.1:8000/clean_file", {
            method: "POST",
            body: formData
        });

        if (!response.ok) throw new Error("فشلت عملية التنظيف من السيرفر");

        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `Cleaned_${fileInput.files[0].name}`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        window.URL.revokeObjectURL(url);
        
        alert("🎉 تم تنظيف كافة المشاكل وتحميل ملفك النظيف بنجاح!");

    } catch (error) {
        console.error("خطأ أثناء التنظيف:", error);
        alert("حدث خطأ أثناء محاولة الاتصال بالسيرفر للتنظيف!");
    }
}

document.getElementById('uploadBtn').addEventListener('click', analyzeFile);
document.getElementById('cleanDataBtn').addEventListener('click', cleanFile);
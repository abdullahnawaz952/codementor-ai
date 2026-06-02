// --- CONFIGURATION ---
const BACKEND_URL = "https://abdullahnawaz952-codementor-backend.hf.space";

// State management
let currentTab = "explain";

// DOM Elements
const codeInput = document.getElementById("codeInput");
const outputArea = document.getElementById("outputArea");
const actionBtn = document.getElementById("actionBtn");
const languageSelect = document.getElementById("languageSelect");
const toLanguageSelect = document.getElementById("toLanguageSelect");

// Tab Elements (Baaki code same rahega...)
// ... [Tab switching logic same rahega] ...

// Main Action Button Click Handler
if(actionBtn) {
    actionBtn.addEventListener("click", async () => {
        const code = codeInput.value;
        const fromLang = languageSelect?.value || "python";
        
        if (currentTab !== "rag" && !code.trim()) {
            alert("Pehle textarea mein apna code paste karein!");
            return;
        }

        const originalBtnText = actionBtn.innerText;
        actionBtn.disabled = true;

        // 1. EXPLAIN
        if (currentTab === "explain") {
            try {
                const formData = new FormData();
                formData.append("code", code);
                formData.append("language", fromLang);
                const response = await fetch(`${BACKEND_URL}/api/explain`, { method: "POST", body: formData });
                const data = await response.json();
                outputArea.innerText = data.explanation || data.detail;
            } catch (err) { outputArea.innerHTML = `<span class="text-red-400">Error: Connection failed.</span>`; }
        }

        // 2. FIX
        else if (currentTab === "fix") {
            try {
                const formData = new FormData();
                formData.append("code", code);
                formData.append("language", fromLang);
                const response = await fetch(`${BACKEND_URL}/api/fix`, { method: "POST", body: formData });
                const data = await response.json();
                outputArea.innerText = data.fixed_code || data.detail;
            } catch (err) { outputArea.innerHTML = `<span class="text-red-400">Error: Connection failed.</span>`; }
        }

        // 3. CONVERT
        else if (currentTab === "convert") {
            const toLang = toLanguageSelect?.value || "javascript";
            try {
                const formData = new FormData();
                formData.append("code", code);
                formData.append("from_lang", fromLang);
                formData.append("to_lang", toLang);
                const response = await fetch(`${BACKEND_URL}/api/convert`, { method: "POST", body: formData });
                const data = await response.json();
                outputArea.innerText = data.converted_code || data.detail;
            } catch (err) { outputArea.innerHTML = `<span class="text-red-400">Error: Connection failed.</span>`; }
        }

        // 4. REVIEW
        else if (currentTab === "review") {
            try {
                const formData = new FormData();
                formData.append("code", code);
                formData.append("language", fromLang);
                const response = await fetch(`${BACKEND_URL}/api/review`, { method: "POST", body: formData });
                const data = await response.json();
                // (Score/Review rendering logic same rahegi)
                outputArea.innerText = data.code_quality || "Review completed.";
            } catch (err) { outputArea.innerHTML = `<span class="text-red-400">Error: Review failed.</span>`; }
        }

        // 5. CHAT (Updated route from /api/rag/chat to /api/chat)
        else if (currentTab === "rag") {
            const ragInput = document.getElementById("ragInput")?.value;
            try {
                const formData = new FormData();
                formData.append("question", ragInput);
                const response = await fetch(`${BACKEND_URL}/api/chat`, { method: "POST", body: formData });
                const data = await response.json();
                outputArea.innerText = data.answer || data.detail;
            } catch (err) { outputArea.innerHTML = `<span class="text-red-400">Error: Chat failed.</span>`; }
        }
        
        actionBtn.disabled = false;
        actionBtn.innerText = originalBtnText;
    });
}

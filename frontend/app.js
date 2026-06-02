// State management hamare active feature tab ko track karne ke liye
let currentTab = "explain";

// DOM Elements
const codeInput = document.getElementById("codeInput");
const outputArea = document.getElementById("outputArea");
const actionBtn = document.getElementById("actionBtn");
const languageSelect = document.getElementById("languageSelect");
const toLanguageSelect = document.getElementById("toLanguageSelect");
const ragSection = document.getElementById("ragSection");

// Tab Elements
const tabExplain = document.getElementById("tabExplain");
const tabFix = document.getElementById("tabFix");
const tabConvert = document.getElementById("tabConvert");
const tabReview = document.getElementById("tabReview");
const tabRag = document.getElementById("tabRag");

// Tabs Badalne Ka Function
function switchTab(tabName) {
    currentTab = tabName;
    
    // Sab tabs ka active look remove karo
    [tabExplain, tabFix, tabConvert, tabReview, tabRag].forEach(tab => {
        if(tab) tab.classList.remove("bg-blue-600", "text-white");
    });

    // Converter dropdown aur RAG UI elements ko hide/show karne ka logic
    if (toLanguageSelect) toLanguageSelect.classList.add("hidden");
    if (ragSection) ragSection.classList.add("hidden");
    if (codeInput) codeInput.classList.remove("hidden");

    // Clicked tab ko highlight karo aur button text set karo
    if (tabName === "explain") {
        tabExplain.classList.add("bg-blue-600", "text-white");
        actionBtn.innerText = "Explain Code ✨";
    } else if (tabName === "fix") {
        tabFix.classList.add("bg-blue-600", "text-white");
        actionBtn.innerText = "Find Bugs 🪲";
    } else if (tabName === "convert") {
        tabConvert.classList.add("bg-blue-600", "text-white");
        if (toLanguageSelect) toLanguageSelect.classList.remove("hidden");
        actionBtn.innerText = "Convert Code 🔄";
    } else if (tabName === "review") {
        tabReview.classList.add("bg-blue-600", "text-white");
        actionBtn.innerText = "Review Code 📊";
    } else if (tabName === "rag") {
        tabRag.classList.add("bg-blue-600", "text-white");
        if (ragSection) ragSection.classList.remove("hidden");
        if (codeInput) codeInput.classList.add("hidden");
        actionBtn.innerText = "Ask Codebase 💬";
    }
}

// Event Listeners for Tab Switching
if(tabExplain) tabExplain.addEventListener("click", () => switchTab("explain"));
if(tabFix) tabFix.addEventListener("click", () => switchTab("fix"));
if(tabConvert) tabConvert.addEventListener("click", () => switchTab("convert"));
if(tabReview) tabReview.addEventListener("click", () => switchTab("review"));
if(tabRag) tabRag.addEventListener("click", () => switchTab("rag"));

// Main Action Button Click Handler (Routes Core Traffic)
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

        // --- 1. CODE EXPLAINER ---
        if (currentTab === "explain") {
            outputArea.innerHTML = `<span class="text-blue-400 animate-pulse">AI code samajh raha hai... Please wait...</span>`;
            actionBtn.innerText = "Explaining...";
            try {
                const formData = new FormData();
                formData.append("code", code);
                formData.append("language", fromLang);

                const response = await fetch("http://127.0.0.1:8000/api/explain", { method: "POST", body: formData });
                const data = await response.json();
                outputArea.innerText = data.explanation || data.detail;
            } catch (err) {
                outputArea.innerHTML = `<span class="text-red-400">Error: Backend active nahi hai.</span>`;
            } finally {
                actionBtn.disabled = false;
                actionBtn.innerText = originalBtnText;
            }
        }

        // --- 2. BUG FINDER ---
        else if (currentTab === "fix") {
            outputArea.innerHTML = `<span class="text-blue-400 animate-pulse">Bugs dhoonde ja rahe hain... Please wait...</span>`;
            actionBtn.innerText = "Analyzing...";
            try {
                const formData = new FormData();
                formData.append("code", code);
                formData.append("language", fromLang);

                const response = await fetch("http://127.0.0.1:8000/api/fix", { method: "POST", body: formData });
                const data = await response.json();
                outputArea.innerText = data.fixed_code || data.detail;
            } catch (err) {
                outputArea.innerHTML = `<span class="text-red-400">Error: Connection failed.</span>`;
            } finally {
                actionBtn.disabled = false;
                actionBtn.innerText = originalBtnText;
            }
        }

        // --- 3. CODE CONVERTER ---
        else if (currentTab === "convert") {
            const toLang = toLanguageSelect?.value || "javascript";
            outputArea.innerHTML = `<span class="text-blue-400 animate-pulse">Code convert ho raha hai... Please wait...</span>`;
            actionBtn.innerText = "Converting...";
            try {
                const formData = new FormData();
                formData.append("code", code);
                formData.append("from_lang", fromLang);
                formData.append("to_lang", toLang);

                const response = await fetch("http://127.0.0.1:8000/api/convert", { method: "POST", body: formData });
                const data = await response.json();
                outputArea.innerText = data.converted_code || data.detail;
            } catch (err) {
                outputArea.innerHTML = `<span class="text-red-400">Error: Connection failed.</span>`;
            } finally {
                actionBtn.disabled = false;
                actionBtn.innerText = originalBtnText;
            }
        }

        // --- 4. CODE REVIEWER (NEW BLUEPRINT FEATURE) ---
        else if (currentTab === "review") {
            outputArea.innerHTML = `<span class="text-blue-400 animate-pulse">Senior AI Engineer aapka code review kar raha hai... Please wait...</span>`;
            actionBtn.innerText = "Reviewing...";
            try {
                const formData = new FormData();
                formData.append("code", code);
                formData.append("language", fromLang);

                const response = await fetch("http://127.0.0.1:8000/api/review", { method: "POST", body: formData });
                if (!response.ok) throw new Error("Review error");
                const data = await response.json();
                
                // Progress Bar scoring colors check logic
                let barColor = "bg-red-500";
                if (data.score >= 80) barColor = "bg-green-500";
                else if (data.score >= 50) barColor = "bg-yellow-500";

                outputArea.innerHTML = `
                    <div class="space-y-4 p-2">
                        <div class="flex items-center justify-between border-b border-gray-700 pb-2">
                            <h3 class="text-xl font-bold text-white">Code Review Report</h3>
                            <div class="text-right">
                                <span class="text-2xl font-black text-white">${data.score}</span>
                                <span class="text-sm font-semibold text-gray-400">/100 (Grade: ${data.grade})</span>
                            </div>
                        </div>
                        <div class="w-full bg-gray-700 h-3 rounded-full overflow-hidden">
                            <div class="${barColor} h-full transition-all duration-500" style="width: ${data.score}%"></div>
                        </div>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 mt-4 text-sm text-gray-300">
                            <div class="bg-gray-800 p-3 rounded border-l-4 border-blue-400">
                                <strong class="text-blue-400 block mb-1">💡 Code Quality & Structure:</strong>
                                <p>${data.code_quality}</p>
                            </div>
                            <div class="bg-gray-800 p-3 rounded border-l-4 border-red-400">
                                <strong class="text-red-400 block mb-1">🛡️ Security Auditing:</strong>
                                <p>${data.security}</p>
                            </div>
                            <div class="bg-gray-800 p-3 rounded border-l-4 border-yellow-400">
                                <strong class="text-yellow-400 block mb-1">⚡ Performance & Efficiency:</strong>
                                <p>${data.performance}</p>
                            </div>
                            <div class="bg-gray-800 p-3 rounded border-l-4 border-green-400">
                                <strong class="text-green-400 block mb-1">📐 Best Practices (DRY/SOLID):</strong>
                                <p>${data.best_practices}</p>
                            </div>
                        </div>
                    </div>
                `;
            } catch (err) {
                outputArea.innerHTML = `<span class="text-red-400">Error: Code review generate nahi ho saka.</span>`;
            } finally {
                actionBtn.disabled = false;
                actionBtn.innerText = originalBtnText;
            }
        }

        // --- 5. CHAT WITH CODEBASE (RAG CHAT) ---
        else if (currentTab === "rag") {
            const ragInput = document.getElementById("ragInput")?.value;
            if (!ragInput || !ragInput.trim()) {
                alert("Pehle codebase se poochne ke liye sawal likhein!");
                actionBtn.disabled = false;
                return;
            }
            outputArea.innerHTML = `<span class="text-blue-400 animate-pulse">Codebase se match dhoonda ja raha hai... Please wait...</span>`;
            actionBtn.innerText = "Searching...";
            try {
                const formData = new FormData();
                formData.append("question", ragInput);

                const response = await fetch("http://127.0.0.1:8000/api/rag/chat", { method: "POST", body: formData });
                const data = await response.json();
                outputArea.innerText = data.answer || data.detail;
            } catch (err) {
                outputArea.innerHTML = `<span class="text-red-400">Error: Chat pipeline trigger nahi ho saki.</span>`;
            } finally {
                actionBtn.disabled = false;
                actionBtn.innerText = originalBtnText;
            }
        }
    });
}

// --- RAG FILE UPLOAD SUBMISSION SYSTEM ---
const uploadBtn = document.getElementById("uploadBtn");
const fileInput = document.getElementById("fileInput");
const uploadStatus = document.getElementById("uploadStatus");

if (uploadBtn && fileInput) {
    uploadBtn.addEventListener("click", async () => {
        const files = fileInput.files;
        if (files.length === 0) {
            alert("Pehle upload karne ke liye files select karein!");
            return;
        }

        uploadStatus.innerHTML = `<span class="text-yellow-400 animate-pulse">Files vector database mein process ho rahi hain...</span>`;
        uploadBtn.disabled = true;

        const formData = new FormData();
        for (let i = 0; i < files.length; i++) {
            formData.append("files", files[i]);
        }

        try {
            const response = await fetch("http://127.0.0.1:8000/api/rag/upload", {
                method: "POST",
                body: formData
            });
            const data = await response.json();
            if (response.ok) {
                uploadStatus.innerHTML = `<span class="text-green-400 font-semibold">${data.message}</span>`;
            } else {
                uploadStatus.innerHTML = `<span class="text-red-400">Upload Failed: ${data.detail}</span>`;
            }
        } catch (err) {
            uploadStatus.innerHTML = `<span class="text-red-400">Network Error: Server se rabta nahi ho saka.</span>`;
        } finally {
            uploadBtn.disabled = false;
        }
    });
}
const BACKEND_URL = "https://abdullahnawaz952-codementor-backend.hf.space";

document.getElementById("actionBtn").addEventListener("click", async () => {
    const code = document.getElementById("codeInput").value;
    const actionBtn = document.getElementById("actionBtn");
    const outputArea = document.getElementById("outputArea");

    if (!code.trim()) return alert("Pehle code paste karein!");

    actionBtn.innerText = "Processing...";
    actionBtn.disabled = true;

    try {
        // currentTab variable aapke code mein pehle se hoga
        const response = await fetch(`${BACKEND_URL}/api/${currentTab}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ code: code })
        });

        const data = await response.json();
        
        // Response show karna
        outputArea.innerText = data.explanation || data.fixed_code || data.review || data.answer || data.converted_code;

    } catch (err) {
        outputArea.innerText = "Error: Backend unreachable.";
    } finally {
        actionBtn.innerText = "Execute ✨";
        actionBtn.disabled = false;
    }
});

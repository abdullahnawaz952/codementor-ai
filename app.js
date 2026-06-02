const BACKEND_URL = "https://abdullahnawaz952-codementor-backend.hf.space";

// Main Action Button Click Handler
if(actionBtn) {
    actionBtn.addEventListener("click", async () => {
        const code = codeInput.value;
        if (!code.trim() && currentTab !== "rag") {
            alert("Pehle code paste karein!");
            return;
        }

        actionBtn.disabled = true;
        const originalBtnText = actionBtn.innerText;
        actionBtn.innerText = "Processing...";

        // JSON format mein data tayyar karna
        let endpoint = "";
        let bodyData = { code: code };

        if (currentTab === "explain") endpoint = "/api/explain";
        else if (currentTab === "fix") endpoint = "/api/fix";
        else if (currentTab === "review") endpoint = "/api/review";
        else if (currentTab === "convert") endpoint = "/api/convert";
        else if (currentTab === "rag") {
            endpoint = "/api/chat";
            bodyData = { code: document.getElementById("ragInput")?.value || "" };
        }

        try {
            const response = await fetch(`${BACKEND_URL}${endpoint}`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(bodyData)
            });

            const data = await response.json();
            
            // Result update logic
            if (currentTab === "explain") outputArea.innerText = data.explanation;
            else if (currentTab === "fix") outputArea.innerText = data.fixed_code;
            else if (currentTab === "review") outputArea.innerText = data.review;
            else if (currentTab === "convert") outputArea.innerText = data.converted_code;
            else if (currentTab === "rag") outputArea.innerText = data.answer;

        } catch (err) {
            outputArea.innerText = "Error: Backend se connection nahi ho saka.";
        } finally {
            actionBtn.disabled = false;
            actionBtn.innerText = originalBtnText;
        }
    });
}

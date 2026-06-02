// 1. Aapke Hugging Face Backend ka Live URL
const BACKEND_URL = "https://abdullahnawaz952-codementor-backend.hf.space";

// 2. HTML Elements ko select karna (Sahi IDs ke sath)
const codeTextArea = document.getElementById("codeInput");
const outputArea = document.getElementById("outputArea");
const actionBtn = document.getElementById("actionBtn");

// 3. Main Function jo Backend se data layega
async function handleExplainCode() {
    const userCode = codeTextArea.value;

    // Validation: Agar user ne kuch likha hi nahi
    if (!userCode.trim()) {
        alert("Pehle kuch code to likhein Abdullah bhai!");
        return;
    }

    // Loading State
    outputArea.innerHTML = '<span class="text-teal-400 font-semibold italic animate-pulse">CodeMentor AI soch raha hai... ⏳</span>';
    actionBtn.disabled = true;
    actionBtn.innerText = "Processing... ⚡";

    try {
        // Live Hugging Face Backend ko Request bhejna
        const response = await fetch(`${BACKEND_URL}/api/explain`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                code: userCode  // Yeh automatic sahi backend format banata hai
            })
        });

        if (!response.ok) {
            throw new Error("Backend se sahi response nahi mila");
        }

        const data = await response.json();
        
        // FastAPI se jo response aaye (chahe string ho ya data.explanation object)
        const finalResponse = data.explanation || data;

        // marked.parse() ka use kar ke response ko khoobsurat Markdown (code blocks) mein convert karna
        outputArea.innerHTML = marked.parse(finalResponse);

    } catch (error) {
        console.error("Error:", error);
        outputArea.innerHTML = '<span class="text-red-500 font-bold">Error: Backend se rabta nahi ho saka! ❌</span>';
    } finally {
        // Button ko wapas normal karna
        actionBtn.disabled = false;
        actionBtn.innerText = "Explain Code ✨";
    }
}

// 4. Button ke Click Event par is function ko bind karna
actionBtn.addEventListener("click", handleExplainCode);
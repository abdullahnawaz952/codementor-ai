const BACKEND_URL = "https://abdullahnawaz952-codementor-backend.hf.space";

    document.getElementById("actionBtn").addEventListener("click", async () => {
        console.log("Button clicked!"); // Check console
        try {
            const response = await fetch(`${BACKEND_URL}/`);
            const data = await response.json();
            alert("Connection successful: " + data.status);
        } catch (err) {
            alert("Error: Backend se connection nahi hua.");
        }
    });

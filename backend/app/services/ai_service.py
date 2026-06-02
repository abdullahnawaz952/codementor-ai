import os
from groq import Groq
from dotenv import load_dotenv

# .env file se keys load karne ke liye
load_dotenv()

# Groq client ko initialize kiya
client = Groq(api_key=os.environ.get("GROQ_API_KEY"))

def get_code_explanation(code_content: str):
    try:
        # AI ko instruct karne ke liye system prompt
        system_prompt = (
            "You are an expert programming mentor. Your job is to explain the provided code "
            "line-by-line. Make it developer-friendly, clear, and easy to understand. "
            "Respond in Roman Urdu/Hindi mixed with English technical terms so it feels natural "
            "to a developer from Pakistan/India."
        )
        
       # Groq API call (Naya upgraded model use kar rahe hain)
        completion = client.chat.completions.create(
            model="llama-3.1-8b-instant",  # <-- Purane model ko mita kar yeh likhein
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": f"Please explain this code:\n\n{code_content}"}
            ],
            temperature=0.3,
        )
        return completion.choices[0].message.content
    except Exception as e:
        return f"AI Service Error: {str(e)}"
def find_and_fix_bugs(code_content: str):
    try:
        # AI ko Bug Finder banane ke liye system prompt
        system_prompt = (
            "You are an expert code debugger. Your job is to analyze the provided code, "
            "identify any syntax errors, logical bugs, or bad practices, and fix them. "
            "Provide the response in two clear parts:\n"
            "1. 'Fixed Code': Inside a proper markdown code block.\n"
            "2. 'Explanation': A line-by-line breakdown of what was wrong and how you fixed it, "
            "written in Roman Urdu/Hindi mixed with English technical terms."
        )
        
        completion = client.chat.completions.create(
            model="llama-3.1-8b-instant",
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": f"Find and fix bugs in this code:\n\n{code_content}"}
            ],
            temperature=0.2, # Low temperature taake accurate debugging ho
        )
        return completion.choices[0].message.content
    except Exception as e:
        return f"AI Service Error: {str(e)}"
def convert_code_language(code_content: str, source_lang: str, target_lang: str):
    try:
        # AI ko Polyglot Programmer banane ke liye system prompt
        system_prompt = (
            f"You are an expert polyglot software engineer. Your job is to convert the provided code "
            f"from {source_lang} to {target_lang}. Make sure the logic remains exactly the same and "
            f"follows the best practices of the target language.\n"
            f"Provide the response in two clear parts:\n"
            f"1. 'Converted Code': Inside a proper markdown code block for {target_lang}.\n"
            f"2. 'Key Differences': A short explanation of syntax or feature changes between the two languages, "
            f"written in Roman Urdu/Hindi mixed with English technical terms."
        )
        
        completion = client.chat.completions.create(
            model="llama-3.1-8b-instant",
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": f"Convert this code:\n\n{code_content}"}
            ],
            temperature=0.1, # Bohot low temperature taake translation accurate ho
        )
        return completion.choices[0].message.content
    except Exception as e:
        return f"AI Service Error: {str(e)}"
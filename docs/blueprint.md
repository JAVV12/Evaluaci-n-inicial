# **App Name**: Coaching Compass

## Core Features:

- Dynamic Coaching Questionnaire: Present the multi-section questionnaire (8 sections with detailed fields) with various input types (text, number, checkbox, radio, select) and enforce HTML5 validation.
- Response Collection & Formatting: Capture user inputs, dynamically format multiple-choice answers (like checkboxes) into a structured JSON payload ready for backend submission, as per specified format.
- API Submission & Confirmation: Securely transmit the structured questionnaire data to the backend API using 'fetch' POST to '/api/respuestas' and display a clear confirmation message upon successful submission.
- Data Ingestion API: A dedicated Java Spring Boot REST endpoint (`POST /api/respuestas`) to receive, validate, and process incoming questionnaire data from the frontend, ensuring secure and scalable handling.
- Google Sheets Archiver: Integrate with the Google Sheets API (OAuth 2.0 with service accounts) to securely store each complete submission as a new row, automatically adding a timestamp and properly mapping all questionnaire fields, including converting arrays to comma-separated strings.
- AI-Powered Profile Insights Tool: Utilize a generative AI tool to analyze qualitative responses from the questionnaire's open-ended text fields, generating an initial diagnostic summary or highlighting key coaching themes and areas for development, which can then be saved.
- Robust Error Handling & Security: Implement comprehensive error handling for API interactions and Google Sheets operations, ensuring data integrity. Incorporate clean architecture, secure OAuth 2.0 authentication, and good security practices suitable for production.

## Style Guidelines:

- Light color scheme, professional and clear. Primary color: #2277DB (HSL: 210, 70%, 45%), a balanced blue evoking clarity and trust. Background color: #EEF3F7 (HSL: 210, 20%, 96%), a soft, desaturated blue providing a clean canvas. Accent color: #16D0DA (HSL: 180, 80%, 55%), a vibrant cyan for calls to action and emphasis.
- Headline and body font: 'Inter' (sans-serif), chosen for its exceptional readability, modern appearance, and versatility across different text sizes and content types, aligning with a professional diagnostic tool.
- Use clean, contemporary outline or filled vector icons that are functionally illustrative, such as for navigation between sections, form validation states, or field adornments, maintaining a professional aesthetic.
- Adopt a clean, structured, and responsive layout. Each questionnaire section should be visually separated using cards or distinct content blocks, with generous white space to enhance readability and reduce cognitive load. Optimal line length for all text inputs.
- Incorporate subtle, functional animations such as smooth transitions between questionnaire sections, clear feedback animations upon user interaction (e.g., input focus, validation messages), and a simple loading state indicator during form submission.
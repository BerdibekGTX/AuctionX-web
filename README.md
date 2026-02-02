# Loupe AI - Clarify Your Vision

Loupe AI helps content creators turn vague ideas (sketches or images) into clear, structured AI instructions (prompts) for image or video generation tools.

## Features
- **Image Upload:** Upload a sketch or an inspiration image.
- **Contextual Input:** Add a short description to guide the AI.
- **AI Clarification:** Get a high-quality prompt, recommended model, and the reasoning behind it.
- **Mock Mode:** Works out of the box for demos even without an OpenAI API key.

## Tech Stack
- **Frontend:** Next.js 15 (App Router), Tailwind CSS 4, Lucide React.
- **Backend:** Next.js API Routes, OpenAI Vision (GPT-4o).

## How to Run Locally

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Set up Environment Variables (Optional):**
   Create a `.env.local` file in the root directory and add your OpenAI API key:
   ```env
   OPENAI_API_KEY=your_api_key_here
   ```
   *Note: If no key is provided, the app will run in Mock Mode for demonstration purposes.*

3. **Run the Development Server:**
   ```bash
   npm run dev
   ```

4. **Open in Browser:**
   Navigate to [http://localhost:3000](http://localhost:3000).

## MVP Scope
- No authentication
- No database
- Text-only output
- Focus on demo quality and "wow" factor

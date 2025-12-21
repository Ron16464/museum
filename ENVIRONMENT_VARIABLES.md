# Required Environment Variables

To successfully deploy the Museum CMS, ensure the following environment variables are configured in your deployment panel:

### Supabase Connectivity
- `NEXT_PUBLIC_SUPABASE_URL`: The URL of your Supabase instance (e.g., `https://xyz.supabase.co`).
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: The public anonymous key for Supabase API access.
- `SUPABASE_SERVICE_ROLE_KEY`: The secret service role key (used for administrative tasks like user provisioning).

### AI Service Providers
- `GEMINI_API_KEY`: API key for Google Gemini (used for image analysis and metadata extraction).
- `OPENAI_API_KEY`: API key for OpenAI (used for GPT-4o mini models).
- `ANTHROPIC_API_KEY`: API key for Anthropic (used for Claude 3.5 Sonnet).

### Other Options
- `PORT`: The port the application will run on (default: `3000`).
- `HOSTNAME`: The hostname the server will bind to (default: `0.0.0.0`).

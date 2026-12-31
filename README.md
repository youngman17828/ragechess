# Rage Chess: put it online

1. supabase.com: create a free project. Copy the Project URL and anon public key into the createClient line in index.html.
2. Upload this folder to a new GitHub repository.
3. vercel.com: Add New > Project, import the repository, Deploy.
4. Voice: in Cloudflare, create a Realtime TURN key. In Vercel > Settings > Environment Variables add TURN_KEY_ID and TURN_API_TOKEN, then redeploy.

Test with two browser windows (one private). Use headphones to avoid echo.

## Openings page
For win rates, create a token at lichess.org/account/oauth/token (no scopes), add it in Vercel as LICHESS_TOKEN, and redeploy.

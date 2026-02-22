# How to Set Up Supabase for The Culinary Canvas

Supabase is a free, powerful backend that will provide our database (PostgreSQL) and user authentication. Follow these simple steps to set it up:

## Step 1: Create a Project
1. Go to **[supabase.com](https://supabase.com)** and click "Start your project" (you can sign in with GitHub or email).
2. Click **New Project** and select an Organization (you may need to create a default one).
3. Fill out the project form:
   - **Name**: `The Culinary Canvas`
   - **Database Password**: Choose a strong password and save it somewhere safe.
   - **Region**: Choose the region closest to you.
   - **Pricing Plan**: Select the **Free** tier.
4. Click **Create New Project**. It will take a minute or two for Supabase to provision your database.

## Step 2: Get Your Credentials
Once your project finishes setting up:
1. On the left-hand sidebar, click the **Settings** gear icon ⚙️ at the very bottom.
2. Under "Configuration", click **API**.
3. You will see two important things here under "Project URL" and "Project API Keys":
   - **Project URL**: (Looks like `https://xxxxxxxxxxxxxxx.supabase.co`)
   - **anon / public key**: (A very long string of characters)
4. **Copy both of these and reply to me with them!** I need these to wire up the frontend.

## Step 3: Run the SQL Schema
Now we need to instantly create our database tables (Dishes, Orders, Users, etc):
1. On the left-hand sidebar in Supabase, click the `</>` icon (it says **SQL Editor**).
2. Click **New Query**.
3. In VS Code (or your editor), open the file I created for you at:
   `c:\Users\new\OneDrive\Desktop\eatry booking website\supabase_schema.sql`
4. Copy **ALL** the text inside that `.sql` file.
5. Paste it into the empty Supabase SQL Editor you just opened.
6. Click the green **Run** button at the bottom right.

*(If you see "Success, no rows returned", your database is fully set up!)*

---

After you finish those three steps, just paste your **Project URL** and **API Key** in the chat and I will take over from there to connect everything!

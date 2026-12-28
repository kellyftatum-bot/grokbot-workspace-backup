# Alexa console steps (Kelly)

Sign in at https://developer.amazon.com/alexa/console/ask with the **same Amazon account your Echo uses**. Nothing here costs money; the skill stays private (never submit it for certification).

1. **Create Skill**. Name: `Hey Piper`. Choose **Custom** model, then **Provision your own** hosting. Primary language: **English (US)**. Template: **Start from Scratch**. Click **Create skill**.
2. **Copy the Skill ID** (`amzn1.ask.skill.…`) from the skill list (or Build > Endpoint) and send it to Jake. Jake sets it on the Worker; until then the Worker rejects every request.
3. **Build > Invocations > Skill Invocation Name**: `hey piper`. Click **Save**. (No "ask/open/the/for/to" words. If you pick another name, change `invocationName` in interaction-model.json too.)
4. **Build > Interaction Model > JSON Editor**. Select all, delete, paste the full contents of `interaction-model.json`. Click **Save**, then **Build skill** and wait for "Build Successful".
5. **Build > Endpoint**. Choose **HTTPS**. Default Region: paste the Worker address Jake gives you, ending in `/alexa` (e.g. `https://alexa-relay.<subdomain>.workers.dev/alexa`). SSL certificate type: **"My development endpoint is a sub-domain of a domain that has a wildcard certificate from a certificate authority"**. Fill in **every region** (North America, Europe, Far East) with the same URL and SSL option. Click **Save**.
6. **Test** tab: change "Skill testing is enabled in" from **Off** to **Development**. Language dropdown: **English (US)**.
7. Type or say in the simulator:
   - `open hey piper` → "Hi. What should I ask Piper?"
   - `ask hey piper what's on my calendar tomorrow` → "On it, I've woken Piper." and the answer appears in Piper's chat.
   - `ask hey piper tell my bot do I have new emails`
   - `ask hey piper help`
8. Then on the Echo: "Alexa, open hey piper", and "Alexa, ask hey piper what's on my calendar tomorrow."

**Echo language must match a built locale.** If the Echo (Alexa app > Devices > your Echo > Language) is not English (United States), Alexa never sends the request to the skill. Either set the Echo to English (US), or add that language under Build > Language settings, paste the same JSON into it, Save and Build.

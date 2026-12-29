# Pull the plug: the Busbar track

Part of New Year's Hack 2027 by Studio1: {page}

**The goal.** Switch off your app's main AI model and show that the app still works. Busbar stands between your app and the AI providers. When the main model fails, it sends the same request to your backup.

**You're done when** the backup answers every request and your user sees no error.

## If you are a coding agent

- Do the parts below in order, in the project that is open. Check each one before you start the next.
- Ask which two providers and models to use. Never ask for a key in the chat: the user sets it as an environment variable.
- Never print, save or commit a key.
- Change only what the app needs to reach its AI models through Busbar, then say what you changed.

## 1. Get ready

- An app that already uses an AI model
- API keys from two different AI providers. `gemini`, `groq`, `openrouter`, `mistral`, `openai` and `anthropic` are all on Busbar's list.

## 2. Install Busbar

**Mac and Linux**, in the folder of your project:

```sh
curl -fsSL https://getbusbar.com/install.sh | sh
```

This puts two files there: `busbar` and `providers.yaml`, the list of providers.

**Windows:** download the Windows file from https://github.com/GetBusbar/busbar/releases/latest and the list from https://getbusbar.com/providers.yaml into the same folder.

**Docker:** nothing to install. Use the Docker command in part 4.

## 3. Write the settings file

Save this as `config.yaml` next to `providers.yaml`, with your own providers and models. The builder at https://getbusbar.com/build writes the same kind of file for you.

```yaml
providers:
  gemini: { api_key: { env: GEMINI_KEY } } # the name of the variable, never the key itself
  groq: { api_key: { env: GROQ_KEY } }

models:
  main: { provider: gemini, upstream_model: YOUR-MAIN-MODEL }
  backup: { provider: groq, upstream_model: YOUR-BACKUP-MODEL }

pools:
  app: # the name your app will ask for
    members:
      - { model: main, weight: 9 } # answers most requests
      - { model: backup, weight: 1 } # takes over when the main model fails
```

## 4. Start Busbar

**Mac and Linux:**

```sh
export GEMINI_KEY="your key"
export GROQ_KEY="your key"
export BUSBAR_CONFIG=./config.yaml
./busbar --validate # checks the settings file
./busbar            # runs on port 8080
```

**Windows**, in PowerShell:

```powershell
$env:GEMINI_KEY = "your key"
$env:GROQ_KEY = "your key"
$env:BUSBAR_CONFIG = ".\config.yaml"
.\busbar.exe --validate
.\busbar.exe
```

**Docker**, with both keys already set:

```sh
docker run --rm -p 8080:8080 -e GEMINI_KEY -e GROQ_KEY -v "$PWD/config.yaml:/etc/busbar/config.yaml:ro" getbusbar/busbar
```

These settings have no login, so use them on your own computer only. Before you put Busbar online, turn on its own keys: https://getbusbar.com/docs/getting-started/

## 5. Connect your app

Keep the SDK you use. Change its address and the name of the model:

| SDK | Address | Model |
| --- | --- | --- |
| OpenAI | `http://localhost:8080/v1` | `app` |
| Anthropic | `http://localhost:8080` | `app` |
| Gemini | `http://localhost:8080` | `app` |

The key in your app can now be any text, such as `unused`. The real keys stay with Busbar.

```python
client = OpenAI(api_key="unused", base_url="http://localhost:8080/v1")
client.chat.completions.create(model="app", messages=[{"role": "user", "content": "Hello"}])
```

## 6. Pull the plug

1. Use your app and check that the main model answers.
2. Open http://localhost:8080/stats and save it as `stats-before.json`.
3. Switch the main model off. In `config.yaml`, give its provider an address where nothing answers, then stop Busbar and start it again:

   ```yaml
   providers:
     gemini: { api_key: { env: GEMINI_KEY }, base_url: "http://127.0.0.1:9" }
   ```

4. Use your app again, a few times. The backup must answer every request, and your app must show no error.
5. Open the stats again and save them as `stats-after.json`. The errors (`err`) have gone up for the main model, and the answers (`ok`) for the backup.
6. Take the `base_url` out and start Busbar again. The main model is back.

Two ways that don't work:

- **A wrong API key as the off switch.** Your user would see that error.
- **Cutting the model off halfway through an answer.** Busbar can only switch before the answer starts.

## 7. Hand in

- Your `config.yaml`, with no keys in it
- `stats-before.json` and `stats-after.json`
- Your demo video: main model on, main model off, app still working
- What you changed in your app, in your own words

## Play fair

- The switch has to be real. No answers written in advance.
- Switch off your own setup. Never flood a provider to make it fail.
- Keep keys out of your repo, config and video.
- Only work done from 16 to 31 January 2027 is scored.

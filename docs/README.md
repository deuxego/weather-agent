# How it works

| Part | File | What it does |
| --- | --- | --- |
| Agent | [`src/mastra/agents/index.ts`](../src/mastra/agents/index.ts) | Reads your question, decides when to call the tool, and answers in words |
| Tool | [`src/mastra/tools/index.ts`](../src/mastra/tools/index.ts) | Describes the weather call for the agent: a place goes in, seven values come out |
| Weather | [`src/mastra/weather.ts`](../src/mastra/weather.ts) | Finds the place, reads its weather and turns the code into words. No AI here |
| Workflow | [`src/mastra/workflows/index.ts`](../src/mastra/workflows/index.ts) | Two steps: reads the forecast for a city, then a second agent suggests activities |

## From a question to an answer

1. You ask about the weather in a city.
2. The model asks for the tool `get-weather` with the name of the city.
3. The tool asks Open-Meteo where the city is, and then for the weather there.
4. The model writes the answer from these values.

## What the tool returns

| Field | Meaning |
| --- | --- |
| `temperature`, `feelsLike` | Degrees Celsius |
| `humidity` | Percent |
| `windSpeed`, `windGust` | Kilometres per hour |
| `conditions` | The weather in words, for example "Partly cloudy" |
| `location` | The name of the place that was found |

## When something goes wrong

- **Unknown place:** the tool says `Location '...' not found`, and the agent can ask again.
- **Open-Meteo doesn't answer:** the error names the service and its status, for example `api.open-meteo.com answered 503`.
- **Unknown weather code:** the condition is "Unknown".

The tests in [`tests/weather.test.ts`](../tests/weather.test.ts) cover all three.

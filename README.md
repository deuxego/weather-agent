# Weather agent

[![Check](https://github.com/vladyslav-prytula/weather-agent/actions/workflows/check.yml/badge.svg)](https://github.com/vladyslav-prytula/weather-agent/actions/workflows/check.yml) [![License: Apache-2.0](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)

A learning project from August 2025, made from the [Mastra](https://mastra.ai/) template. It is finished.

You ask an AI agent about the weather in a city. The agent calls a tool that reads the current weather from [Open-Meteo](https://open-meteo.com/), and answers in words. A second part suggests what to do that day.

![Mastra Studio: the weather tool answers for Bratislava, 4.2 degrees and partly cloudy](docs/studio.png)

**Status:** finished. In December 2026 it moved to the current Mastra version and got tests. New features are not planned.

## Installation

You need Node.js 22.13 or later and pnpm.

```sh
git clone https://github.com/vladyslav-prytula/weather-agent.git
cd weather-agent
pnpm install
cp .env.example .env
```

Put your [OpenAI API key](https://platform.openai.com/api-keys) into `.env` as `OPENAI_API_KEY`. The weather itself needs no key.

## Usage

Start Mastra Studio and open the address it prints, usually `http://localhost:4111`:

```sh
pnpm dev
```

Choose the Weather Agent and ask, for example, "What is the weather in Bratislava?". Under Tools you can call the weather tool alone, without a key, as in the picture above. The same in the terminal:

```sh
node --input-type=module -e "
import { getWeather } from './src/mastra/weather.ts'
console.log(await getWeather('Bratislava'))"
```

The answer on 26 December 2026:

```js
{
  temperature: 4.2,
  feelsLike: 2,
  humidity: 90,
  windSpeed: 3.4,
  windGust: 7.2,
  conditions: 'Partly cloudy',
  location: 'Bratislava'
}
```

This needs Node.js 22.18 or later. More in [examples/question.md](examples/question.md), and how the parts work together in [docs/README.md](docs/README.md).

## Tests

```sh
pnpm check
```

The tests answer in place of Open-Meteo, so they need no network and no key.

## Contributing

Fixes for real mistakes are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[Apache-2.0](LICENSE), like the Mastra template it comes from. [NOTICE](NOTICE) names the origin and what I changed. Maintained by [Vladyslav Prytula](https://vladyslav-prytula.github.io/).

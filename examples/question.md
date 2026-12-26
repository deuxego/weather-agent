# A question and its answer

Ask the Weather Agent in Mastra Studio:

> What is the weather in Bratislava?

The agent calls the tool `get-weather` with this input:

```json
{ "location": "Bratislava" }
```

The tool answered this on 26 December 2026:

```json
{
  "temperature": 4.2,
  "feelsLike": 1.9,
  "humidity": 90,
  "windSpeed": 3.9,
  "windGust": 7.2,
  "conditions": "Partly cloudy",
  "location": "Bratislava"
}
```

From these values the model writes its answer. The words differ each time, so none is saved here.

More questions to try:

- "Do I need a jacket in Vienna?"
- "Is it windy in Kyiv?"
- "What is the weather?" The agent should ask you for the place.

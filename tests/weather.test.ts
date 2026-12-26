// These tests answer in place of Open-Meteo, so they need no network and no API key.
import assert from 'node:assert/strict';
import { afterEach, test } from 'node:test';
import * as fc from 'fast-check';
import { getWeather, getWeatherCondition, weatherCodes } from '../src/mastra/weather.ts';

const realFetch = globalThis.fetch;
afterEach(() => {
  globalThis.fetch = realFetch;
});

const place = { latitude: 48.15, longitude: 17.11, name: 'Bratislava' };
const current = {
  time: '2025-08-11T12:00',
  temperature_2m: 27.4,
  apparent_temperature: 28.1,
  relative_humidity_2m: 48,
  wind_speed_10m: 9.7,
  wind_gusts_10m: 21.2,
  weather_code: 2,
};

/** Answers each request in turn and remembers the addresses. */
function answerWith(...answers: { body: unknown; status?: number }[]) {
  const asked: string[] = [];
  globalThis.fetch = (async (url: string) => {
    asked.push(String(url));
    const { body, status = 200 } = answers[asked.length - 1];
    return new Response(JSON.stringify(body), { status });
  }) as typeof fetch;
  return asked;
}

test('says the weather of a place in words', async () => {
  const asked = answerWith({ body: { results: [place] } }, { body: { current } });
  assert.deepEqual(await getWeather('Bratislava'), {
    temperature: 27.4,
    feelsLike: 28.1,
    humidity: 48,
    windSpeed: 9.7,
    windGust: 21.2,
    conditions: 'Partly cloudy',
    location: 'Bratislava',
  });
  assert.match(asked[1], /latitude=48\.15&longitude=17\.11/);
});

test('says so when it cannot find the place', async () => {
  answerWith({ body: {} });
  await assert.rejects(getWeather('Nowhere at all'), /Location 'Nowhere at all' not found/);
});

test('says which service failed', async () => {
  answerWith({ body: { results: [place] } }, { body: {}, status: 503 });
  await assert.rejects(getWeather('Bratislava'), /api\.open-meteo\.com answered 503/);
});

test('any place name reaches the service unchanged', async () => {
  await fc.assert(
    fc.asyncProperty(fc.string({ unit: 'grapheme', minLength: 1 }), async (name) => {
      const asked = answerWith({ body: { results: [] } });
      await assert.rejects(getWeather(name));
      const url = new URL(asked[0]);
      assert.equal(url.searchParams.get('name'), name);
      assert.equal(url.searchParams.get('count'), '1');
    }),
  );
});

test('any number gives a text, and only known codes give a known one', () => {
  fc.assert(
    fc.property(fc.oneof(fc.integer({ min: -5, max: 120 }), fc.double()), (code) => {
      const known = Object.keys(weatherCodes).includes(String(code));
      assert.equal(getWeatherCondition(code), known ? weatherCodes[code] : 'Unknown');
    }),
  );
});

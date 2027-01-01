import { expect, it } from 'vitest'
import { parseRoute, toHash, withMethod } from './route.ts'

it('keeps addresses stable when read and written again', () => {
  for (const hash of [
    '#/1448',
    '#/1448/9?limit=5.5',
    '#/1448/all',
    '#/1448/calendar?limit=5',
    '#/ephemeris/1448/wall',
    '#/ephemeris/1300/13?place=medan&alt=2&elong=0',
    '#/ephemeris/1448/9/cities',
    '#/ephemeris/1448/13/cities?place=medan&alt=2',
    '#/ephemeris/1448/9/world',
    '#/ephemeris/1448/13/world?place=medan&alt=2&rule=yallop&evening=1',
  ])
    expect(toHash(parseRoute(hash))).toBe(hash)
})

it('falls back to safe values', () => {
  expect(toHash(parseRoute('#/nothing'))).toBe('#/1448')
  expect(toHash(parseRoute('#/1300/99?limit=-1'))).toBe('#/1448')
  expect(toHash(parseRoute('#/ephemeris/99999?place=nowhere&alt=x'))).toBe('#/ephemeris/1448')
})

it('shows all cities only for Ephemeris months', () => {
  expect(toHash(parseRoute('#/1448/9/cities'))).toBe('#/1448/9')
  expect(toHash(parseRoute('#/ephemeris/1448/calendar/cities'))).toBe('#/ephemeris/1448/calendar')
  expect(toHash(parseRoute('#/ephemeris/1448/9/other'))).toBe('#/ephemeris/1448/9')
  const cities = parseRoute('#/ephemeris/1448/9/cities')
  expect(toHash(withMethod(cities, 'classical'))).toBe('#/1448/9')
  expect(toHash({ ...cities, page: undefined })).toBe('#/ephemeris/1448')
})

it('keeps the world map inside the page with all cities', () => {
  expect(toHash(parseRoute('#/1448/9/world?rule=yallop'))).toBe('#/1448/9')
  expect(toHash(parseRoute('#/ephemeris/1448/world'))).toBe('#/ephemeris/1448')
  expect(toHash(parseRoute('#/ephemeris/1448/9/world?rule=odeh&evening=3'))).toBe('#/ephemeris/1448/9/world')
  expect(toHash(parseRoute('#/ephemeris/1448/9/cities?rule=yallop&evening=1'))).toBe('#/ephemeris/1448/9/cities')
  const world = parseRoute('#/ephemeris/1448/9/world?rule=yallop&evening=1')
  expect(toHash({ ...world, world: false })).toBe('#/ephemeris/1448/9/cities')
  expect(toHash({ ...world, cities: false })).toBe('#/ephemeris/1448/9')
  expect(toHash(withMethod(world, 'classical'))).toBe('#/1448/9')
})

it('opens the landing page for an empty address', () => {
  for (const hash of ['', '#', '#/']) {
    expect(parseRoute(hash)).toMatchObject({ page: 'home', method: 'ephemeris' })
    expect(toHash(parseRoute(hash))).toBe('#/')
  }
})

it('moves to a covered year when the method changes', () => {
  const far = parseRoute('#/ephemeris/1550/3')
  expect(toHash(withMethod(far, 'classical'))).toBe('#/1480/3')
})

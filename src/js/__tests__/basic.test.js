import healthSort from '../app';

test('should health', () => {
const heroes = [
    { name: 'мечник', health: 10 },
    { name: 'маг', health: 100 },
    { name: 'лучник', health: 80 },
  ]; 
 
  const expected = [
  {name: 'маг', health: 100},
  {name: 'лучник', health: 80},
  {name: 'мечник', health: 10},
];

  expect(healthSort(heroes)).not.toBe(expected);
  expect(healthSort(heroes)).toEqual(expected);
});
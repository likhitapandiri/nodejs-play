import express from "express";
//Key–Value store (like objects but more powerful).
//Keys can be any type: strings, numbers, booleans, objects, functions.
//Keeps insertion order → iteration is predictable.
//Faster for frequent lookups/updates than objects in many cases.

const mapRouter = express.Router();
let cities = new Map();

mapRouter.get('/',getCityPopulation);
mapRouter.get('/all',getAllCities);
mapRouter.post('/',saveCity);
mapRouter.delete('/',deleteCity);
mapRouter.delete('/all',clearAllCities);


function getCityPopulation(req, res) {
  const { city } = req.query.city;
  //Check if a key exists.
  if (!cities.has(city)) {
    return res.status(400).json("city not found");
  }
  //Get value by key
  res.status(200).json({ city, population: cities.get(city) });
}

function saveCity(req, res) {
  const { city, population } = req.body;
  //Add or update a key-value pair.
  cities.set(city, population);
  res.status(200).json("city added");
}

function getAllCities(req, res) {
  const allCities = [...cities.entries()].map(([city, population]) => ({
    city,
    population,
  }));

  res.status(200).json({ count: cities.size, cities: allCities });
}

function deleteCity(req, res) {
  const { city } = req.body;
  if (!cities.has(city)) {
    return res.status(400).json("city not found to delete");
  }
  //Remove a key-value pair.
  cities.delete(city);
  return res.status(200).json("city got deleted");
}

function clearAllCities(req, res) {
  //Remove everything.
  cities.clear();
  return res.status(200).json("cities map cleared");
}

export default mapRouter;

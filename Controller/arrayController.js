import express from "express";
//Ordered list of items (can be numbers, strings, objects, anything).
//Allows duplicates.
//Use when: You need ordered data and often use indexing, loops, or filters.
const arrayRouter = express.Router();
let cities = [];

arrayRouter.get("/", getCities);
arrayRouter.post("/", saveCities);
arrayRouter.delete("/", deleteCity);
arrayRouter.get("/topn", getTopnCities);
arrayRouter.get("/asc", sortCitiesAsc);
arrayRouter.get("/desc", sortCitiesDesc);

function getCities(req, res) {
  // map() → make a new array by transforming each element (use when you want to change all items)
  const citiesInUpperCase = cities.map((c) => c.toUpperCase());
  res.status(200).json(citiesInUpperCase);
}

function sortCitiesAsc(req, res) {
  // sort() → sort items in ascending (use when you need ordering A-Z / smallest-biggest)
  const citiesAsc = cities.sort();
  res.status(200).json(citiesAsc);
}

function sortCitiesDesc(req, res) {
  // reverse() → reverse array order (use after sorting for Z-A)
  const citiesInDesc = cities.reverse();
  res.status(200).json(citiesInDesc);
}

function getTopnCities(req, res) {
  const value = parseInt(req.query.value, 10);
  // slice() → take part of array without changing original (use for top N or sublist)
  const topCities = cities.slice(0, value);
  res.status(200).json(topCities);
}

function saveCities(req, res) {
  const { city } = req.body;
  // includes() → check if value exists in array (use for duplicate prevention)
  if (cities.includes(city)) {
    return res.status(400).json("City already in favs");
  }
  // push() → add new value at end (use when inserting new item)
  cities.push(city);
  res.status(200).json("City added to favourites");
}

function deleteCity(req, res) {
  const { city } = req.body;
  // indexOf() → find index of exact match (use for primitive values)
  // findIndex() → find index with condition (use for custom search or objects).lets you pass a callback with any condition.
  const index0 = cities.indexOf(city);
  const index1 = cities.findIndex((c) => c.startsWith("D"));
  const index = cities.findIndex((c) => c === city);

  if (index == -1) {
    return res.status(404).json("city not found in favs");
  }
  // splice() → remove or replace items in array (use for deletion or update)
  const deleted = cities.splice(index, 1);
  res.status(200).json(deleted);
}

export default arrayRouter;
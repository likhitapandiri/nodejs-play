import express from 'express';
//Set automatically avoids duplicates (so no need for includes like arrays).
//To return JSON, always convert Set → Array ([...set]) because JSON doesn’t support Set directly.
//Perfect to use, when you only care about uniqueness, not order.
const setRouter = express.Router();
let cities= new Set();

setRouter.get('/',getCities);
setRouter.post('/',saveCity);
setRouter.delete('/',deleteCity);
setRouter.delete('/all',clearAllCities);

function getCities(req,res){
    //convert set to array so can be sent in json format 
    res.status(200).json({count: cities.size , cities :[...cities]});
}

function saveCity(req,res){
   const {city} = req.body;
   //Check if already exists.
   if(cities.has(city)){
    return res.status(200).json("city already to favs");
   }
   cities.add(city);
   res.status(200).json("city added to favs");
}

function deleteCity(req,res) {
   const {city} = req.body;
   if(!cities.has(city)){
    return res.status(200).json("City not found in favs");
   }
   //remove the given value
   cities.delete(city);
   res.status(200).json("city removed from favs");
}

function clearAllCities(req,res){
    //Remove everything.
    cities.clear();
    res.status(200).json("removed all cities from favs");
}

export default setRouter;
import express from "express";

export const objectRouter = express.Router();
let details = {};

objectRouter.get("/", getDetailsForMobile);
objectRouter.post("/", saveOrUpdateDetails);
objectRouter.delete("/", deleteDetails);
objectRouter.get("/all", getAllDetails);
objectRouter.delete("/all", clearAllDetails);
function getDetailsForMobile(req, res) {
  const mobile = req.query.mobile;
  if (!mobile || !(mobile in details)) {
    return res.status(400).json("data with given mobile NUmber not found");
  }
  return res.status(200).json(details[mobile]);
}

function getAllDetails(req, res) {
  return res.status(200).json({ count: Object.keys(details).length, details: details });
}

function saveOrUpdateDetails(req, res) {
  const { mobile, name, age, place } = req.body;
  details[mobile] = { name, age, hobby }; //create or update

  res.status(200).json("added in details");
}

function deleteDetails(req, res) {
  const mobile = req.query.mobile;
  if (!mobile || !(mobile in details)) {
    return res.status(400).json("mobile not found in details");
  }

  delete details[mobile];
  res.status(200).json("deleted succesfully");
}

function clearAllDetails(req, res) {
  details = {};
  res.status(200).json("cleared details {} succesfully");
}

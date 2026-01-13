import express from 'express'
// import bodyParser from "body-parser";

const router = express.Router();

// router.use(bodyParser.json());

router.get("/", (req, res) => {
  const bird = ["Parrot", "Crow"];
  res.json(bird);
});

router.post("/", (req, res) => {
  console.log(req.body);
  res.json("Bird created");
});

export default router;

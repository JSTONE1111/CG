import express from "express";
import commonGood from "./commonGood";

const router = express();

router.use(commonGood);

router.get('/health', (request, response) => {
  response.sendStatus(200);
});

export default router;

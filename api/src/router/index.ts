import express from "express";
import commonGood from "./commonGood";

const router = express();

router.use(commonGood);

export default router;

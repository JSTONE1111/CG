import express from "express";
import multipleExecCG from "./multipleExecCG";
import singleExecCG from "./singleExecCG";
import user from "./user";

const router = express();

router.use(user);
router.use(singleExecCG);
router.use(multipleExecCG);

export default router;

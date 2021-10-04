import express from "express";
import singleExecCG from "./singleExecCG";
import user from "./user";

const router = express();

router.use(user);
router.use(singleExecCG);

export default router;


/**
 * 
 * Expose Database endpoints to client for updating CG
 * Expose Database endpoints to client for updating Comment
 */

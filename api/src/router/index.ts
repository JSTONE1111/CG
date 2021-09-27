import express from "express";
import commonGood from "./commonGood";
import user from "./user";

const router = express();

router.use(user);
router.use(commonGood);

export default router;


/**
 * 
 * Expose Database endpoints to client for updating CG
 * Expose Database endpoints to client for updating Comment
 */

import express from "express";
import * as controller from "./controller";
import * as validators from "./validators";

const user = express();

/** Users API */
// user.get("/cg/list", controller.getAllCG);
user.get("/cg/:address", controller.getCG);
user.post("/users/:id/cg/addComment", validators.addComment, controller.create);
user.post("/:id/cg/addComment", validators.addComment, controller.create);
user.post("/users/:id/cg/addComment", validators.addComment, controller.create);
user.post("/users/:id/cg/addComment", validators.addComment, controller.create);

export default user;

import express from "express";
import * as controller from "./controller";
import * as validators from "./validators";

const user = express();

/** Users API */
user.post("/users/cg/list", controller.create);
user.post("/users/:id/cg/addComment", validators.addComment, controller.create);

export default user;

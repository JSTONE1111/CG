import express from "express";
import * as controller from "./controller";
import * as validators from "./validators";

const user = express();

user.post("/users/:id/deposit", validators.deposit, controller.deposit);
user.post("/users/:id/transfer", validators.deposit, controller.transferTo);

export default user;

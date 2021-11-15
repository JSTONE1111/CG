import cors from "cors";
import express, { Express } from "express";
import morgan from "morgan";
import router from "./router";

export const getApp = (): Express => {
  const app = express();
  app.use(
    morgan(":method :url :status :res[content-length] - :response-time ms")
  );
  app.use(express.json({ type: "application/json" }));
  app.use(cors());
  app.set("x-powered-by", false);
  app.use(router);
  app.get('/health', (request, response) => {
    response.sendStatus(200);
  });

  return app;
};

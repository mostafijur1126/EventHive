import app from "./app.js";
import config from "./config/env.js";

const startServer = () => {
  try {
    app.listen(config.port, () => {
      console.log(`Example app listening on port ${config.port}`);
    });
  } catch (error) {
    console.log("Faild to connect server", error);
  }
};

startServer();

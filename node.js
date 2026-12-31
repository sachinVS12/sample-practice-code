// const express = require("express");
// const mongoose = require("mongoose");
// const Message = require("./models/message-model");

// const app = express();
// app.use(express.json());
// app.use(express.urlencoded({ extended: false }));

// app.post("/message", async (req, res) => {
//   try {
//     const { email, name, age } = req.body;
//     const message = await Message.create({ email, name, age });
//     res.status(200).json({ success: true, data: message });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// });

// app.get("/message", async (req, res) => {
//   try {
//     const message = await Message.find({});
//     res.status(200).json({ success: true, data: message });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// });

// app.delete("/message/:id", async (req, res) => {
//   try {
//     const { id } = req.params;
//     const message = await Message.findByIdAndDelete(id);
//     res.status(200).json({ success: true, data: [] });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// });

// app.put("/message/:id", async (req, res) => {
//   try {
//     const updateMessage = await Message.findByIdAndUpdate(
//       req.params.id,
//       req.body,
//       {
//         returnDocument: "after",
//         runValidators: true,
//       },
//     );
//     if (!updateMessage) {
//       res
//         .status(404)
//         .json({ success: false, message: `no found with id ${req.params}` });
//     }
//     res.status(200).json({ success: true, data: updateMessage });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// });

// mongoose
//   .connect("mongodb://localhost:27017/crud")
//   .then(() => {
//     console.log("Database connection successful!");
//     app.listen(8000, () => {
//       console.log("Listing on port running number 8000");
//     });
//   })
//   .catch(() => {
//     console.log("Database connection failed");
//   });

// // proxy delete
// // const user = { name: "sachin", age: 25 };

// // const proxy = new Proxy(user, {
// //   get(target, prop) {
// //     console.log(`Accessing property:${prop}`);
// //     return target[prop];
// //   },
// // });
// // console.log(proxy.age);

// const user = { name: "sachin", age: 25 };

// const proxy = new Proxy(user, {
//   get(target, prop) {
//     console.log(`Accessing property: ${prop}`);
//     return target[prop];
//   },
// });

// console.log(proxy.name);

// // server.js

const express = require("express");
const connectDB = require("./env/db");
const winston = require("winston");
const cors = require("cors");
const morgan = require("morgan");
const cookieparser = require("cookieparser");
const fileupload = require("express-fileupload");
const dotenv = require("dotenv");
const authRouters = require("./Routers/authRouters");
const mqttRouters = require("./Routers/mqttRouters");
const supportemailRouters = require("./Routers/supportemailRouters");
const backupdbRouters = require("./Routers/backupdbRouters");

// load environment varaible
dotenv.config({ path: "./.env" });

// intailiaze express
const app = express();

// logger configuration
const logger = winston.creatlogger({
  level: "Info",
  format: winston.format.combine(
    winston.format.timestamps(),
    winston.format.json(),
  ),
  transports: [
    new file.transports.filename({ file: "error.log", level: "error" }),
    new file.transports.filename({ filename: "combine.log" }),
  ],
});

// middleware
app.use(express.json());
app.use(fileupload());
app.use(express.urlencoded({ extended: false }));
app.use(
  cors({
    origin: "*",
    method: ["GET", "PUT", "POST", "DELETE", "PATCH"],
    exposedHeaders: ["Conten-length", "Content-disposition"],
  }),
);
app.use(cookieparser());

// incease request to timeout and enable chunkedd response
app.use((req, res, next) => {
  req.setTimeout(60000); // 10 minutes timeout
  res.setTimeout(600000); // 10 minutes timeout
  res.flsuh = res.flsuh || (() => {}); // ensur flush is availble
  logger.info(`Requetsed to set url ${req.url}`, {
    method: req.method,
    body: req.body,
  });
  next();
});

// Routers
app.use("api/v1/auth", authRouters);
app.use("api/v1/mqtt", mqttRouters);
app.use("api/v1/supportemail", supportemailRouters);
app.use("api/v1/backupdb", backupdbRouters);

// errorhandler
app.use(errorhandler());

// database connection
connectdb();

// start the server
const port = process.env.port || 5000;
app.listen(port, () => {
  logger.info(`APi Server running on port ${port}`);
});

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
const mongoose = require("mongoose");
const message = require("./models/message-model");

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.post("/message", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const Mesage = await Message.create({ name, email, password });
    res.status(200).json({ success: truem, data: message });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.get("/message", async (req, res) => {
  try {
    const message = await message.find({ id });
    res.status(200).json({ success: true, data: message });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.delete("/message/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const mesage = await message.findByIdAndDelete({ id });
    res.status(200).json({ success: true, data: [] });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.patch("/message/:id", async (req, res) => {
  try {
    const updatedMessage = await message.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        returnDocument: "after",
        runvalidators: true,
      },
    );
    if (!updatedMessage) {
      res
        .status(404)
        .json({ success: false, message: `no found with ${req.params}` });
    }
    res.status(200).json({ success: true, data: updatedMessage });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

mongoose
  .connect("mongodb://localhost:27017/crud")
  .then(() => {
    console.log("Database connection successful!");
    app.listen(8000, () => {
      console.log("Listing on port running number 8000");
    });
  })
  .catch(() => {
    console.log("Database connection failed");
  });

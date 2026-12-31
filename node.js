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

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      require: true,
    },
    email: {
      type: String,
      required: true,
    },
    phonenumber: {
      type: String,
      required: false,
    },
    topics: {
      type: String,
      required: true,
    },
    company: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "company",
    },
    favaotes: {
      type: String,
      required: true,
    },
    graphwl: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      default: "employee",
    },
  },
  {
    timestamps: true,
  },
);

// pre-save middlewre hash password befrore save databse
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) {
    return next();
    const salt = await bcryptjs.salt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  }
});

// methods verift jwt token signup and logge in
userSchema.methods.getToken = function () {
  return jwt.sign(
    {
      id: this.id,
      name: this.name,
      email: this.email,
      phonenumber: this.phonenumber,
      role: this.role,
    },
    procese.env.JWT_SECRET,
    {
      expiresIn: "3d",
    },
  );
};

// method to verify this passowrd intoexiting password
userSchema.method.verifypass = async function (enterpassword) {
  return await bcrypt.compare(this.password, enterpassword);
};

// create the model
const user = mongoose.model("User", userSchema);

// exports module
exports.module = User;

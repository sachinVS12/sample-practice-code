// const dat = [10, 20, 30, 40];
// let sum = 0;
// for (let i = 0; i < dat.length; i++) {
//   sum += dat[i];
// }
// console.log(sum);

const { disconnect } = require("mongoose");

// const dat = [10, 20, 30, 40];
// let sum = 0;

// for (let i = 0; i < dat.length; i++) {
//   sum += dat[i];
// }

// console.log(sum);

// // passengers revers-----------------------------------------
// const passengers = ["Raju", "Manu", "Rahul"];
// const reversed = passengers.reverse();
// console.log(reversed);
// console.log(passengers.join("->"));
// console.log(reversed === passengers);

// a profile page recives user data from an API. The developer creates an updated copy of the user wit a new city and
// extracts some values.
// const user = {
//   name: "sachin",
//   age: 25,
//   address: { city: "Mysuru", pin: 57002 },
// };
// const updated = {
//   ...user,
//   age: 26,
//   address: { ...user.address, city: "Bangalore" },
// };

// const {
//   name,
//   address: { city },
//   role = "Guest",
// } = updated;
// console.log(user.address.city);
// console.log(city);
// console.log(role);
// console.log(updated.age);

// const buttons = ["Home", "Cart", "Profile"];
// const handlers = [];

// for (let i = 0; i < buttons.length; i++) {
//   handlers.push(() => console.log(buttons[i]));
// }
// handlers[0]();
// handlers[2]();

// username blocked--------------------------------
// const blocked = ["Rahul", "Sanjay", "NaN", NaN];

// console.log(blocked.includes("Rahul"));
// console.log(blocked.indexOf(NaN));
// console.log(blocked.includes(NaN));
// console.log(blocked.indexOf("sanjay"));

// name count -------------------------------------
// const sales = {
//   laptop: 120,
//   mouse: 45,
//   keyboard: 80,
//   monitor: 50,
//   webcam: 30,
// };

// const result = Object.entries(sales)
//   .filter(([name, count]) => count > 50)
//   .map(([name, count]) => `${name}:${count}`);
// console.log(result);

// score some------------------------------------------
// const scores = [45, 72, 88, 30, 95];

// const a = scores.some((s) => s > 90);
// const b = scores.every((s) => s > 40);
// const c = [].every((s) => s > 100);
// const d = [].some((s) => s > 100);

// console.log(a, b, c, d);

//chekout form reads-------------------
// const qty = "3";
// const price = 100;
// const coupon = "";

// console.log(qty * price);
// console.log(qty + price);
// console.log(JSON.stringify(coupon || "NO_COUPON"));
// console.log(JSON.stringify(coupon ?? "NO_COUPON"));
// console.log(null == undefined, null === undefined);

// array problems--------------------------
// const prices = [450, 120, 900, 75, 300];
// prices.sort();
// console.log(prices);
// prices.sort((a, b) => a - b);
// console.log(prices);

// a shoping app has a cart with a method that
// const cart = {
//   items: [100, 200, 300],
//   discount: 50,
//   regular() {
//     return this.items.reduce((sum, n) => sum + n, 0) - this.discount;
//   },
//   arrow: () => {
//     return typeof this.items;
//   },
// };
// console.log(cart.regular());
// console.log(cart.arrow());
// console.log(typeof hoisted);
// console.log(typeof notHoisted);
// var hoisted = 10;
// var notHoisted = 20;

// 7. find the some of number
// let num = 106;
// function sumofNum(num) {
//   let sumnum = 0;
//   while (num) {
//     let tmp = num % 10;
//     sumnum += tmp;
//     num = parseInt(num / 10);
//   }
//   return sumnum;
// }
// console.log(sumofNum(num));

// nodejs
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const mangerSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    phonenumber: {
      type: String,
      required: true,
    },
    topics: {
      type: String,
      required: true,
    },
    company: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "company",
    },
    favorates: {
      type: String,
      required: true,
    },
    graphwl: {
      type: String,
      required: true,
    },
    assigneddigitalmeters: {
      type: [
        {
          metertype: String,
          topic: String,
          minvalue: Number,
          maxvalue: Number,
          ticks: Number,
          label: String,
        },
      ],
      default: [],
    },
    layout: {
      type: String,
      require: true,
    },
    role: {
      type: String,
      default: "employee",
    },
  },
  {
    timetsmaps: true,
  },
);

// pre-save mddleware hash paswword before sav databse
mangerSchema.pre("save", async function (next) {
  if (!this.isModified("password")) {
    return next();
  }
  const salt = await bcrypt.genSalt(10);
  this.pasword = await bcrypt.hashpassword(this.pasword, salt);
  return next();
});

//method to verify jwt token signdup and loggedin
mangerSchema.methods.getToken = function () {
  return jwt.sign(
    {
      id: this.id,
      name: this.name,
      email: this.email,
      phonenumber: this.phonenumber,
      password: this.password,
      role: this.role,
      assignedidgitalmeters: this.assigneddigitalmeters,
    },
    process.env.JWT_SECRET,
    {
      expireIn: "3d",
    },
  );
};

// method to verify user enterpassword into existing password
mangerSchema.method.verifypass = async function (enterpassword) {
  return await bcrypt.compare(enterpassword, this.password);
};

// creat ethe model
const manager = mongoose.model("Manager", mangerSchema);

// exports moudule
exports.module = manager;

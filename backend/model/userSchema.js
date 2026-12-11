const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [EMAIL_REGEX, "Please enter a valid email address"],
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      select: false,
      validate: [
        {
          validator: function (value) {
            if (this.isModified && !this.isModified("password")) return true;
            return typeof value === "string" && value.length >= 8;
          },
          message: "Password must be at least 8 characters long",
        },
        {
          validator: function (value) {
            if (this.isModified && !this.isModified("password")) return true;
            return /[A-Z]/.test(value);
          },
          message: "Password must contain at least one uppercase letter",
        },
        {
          validator: function (value) {
            if (this.isModified && !this.isModified("password")) return true;
            return /[a-z]/.test(value);
          },
          message: "Password must contain at least one lowercase letter",
        },
        {
          validator: function (value) {
            if (this.isModified && !this.isModified("password")) return true;
            return /[^A-Za-z0-9]/.test(value);
          },
          message: "Password must contain at least one special character",
        },
      ],
    },
    age: {
      type: Number,
      required: [true, "Age is required"],
      min: [18, "Age must be 18 or above"],
    },
    role: {
      type: String,
      enum: {
        values: ["USER", "ADMIN"],
        message: "Role must be either USER or ADMIN",
      },
      default: "USER",
    },
  },
  {
    collection: "users",
    timestamps: true,
    versionKey: false,
    toJSON: {
      transform: (_doc, ret) => {
        delete ret.password;
        return ret;
      },
    },
    toObject: {
      transform: (_doc, ret) => {
        delete ret.password;
        return ret;
      },
    },
  }
);

userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

const User = mongoose.model("User", userSchema);

module.exports = User;

const mongoose = require("mongoose");
const User = require("../model/userSchema");

const UPDATABLE_FIELDS = ["name", "email", "password", "age", "role"];

/**
 * Create an Error object attached with an HTTP status code.
 */
const createHttpError = (message, statusCode) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

/**
 * Validate that the provided ID is a valid MongoDB ObjectId.
 */
const assertValidObjectId = (id) => {
  if (!mongoose.isValidObjectId(id)) {
    throw createHttpError("Invalid user ID", 400);
  }
};

/**
 * Create and save a new user, returning the user object without password.
 */
const addUser = async (userData) => {
  const user = new User(userData || {});
  const savedUser = await user.save();
  return savedUser.toJSON();
};

/**
 * Fetch all users without passwords.
 */
const getAllUsers = async () => {
  return await User.find().select("-password");
};

/**
 * Fetch a single user by ID without password.
 */
const getAUser = async (id) => {
  assertValidObjectId(id);
  const user = await User.findById(id).select("-password");
  if (!user) {
    throw createHttpError("User not found", 404);
  }
  return user;
};

/**
 * Update specified fields on an existing user and save to trigger all validators.
 */
const updateUser = async (id, updateData) => {
  assertValidObjectId(id);

  if (!updateData || typeof updateData !== "object" || Array.isArray(updateData) || Object.keys(updateData).length === 0) {
    throw createHttpError("Request body cannot be empty", 400);
  }

  const user = await User.findById(id).select("+password");
  if (!user) {
    throw createHttpError("User not found", 404);
  }

  for (const field of UPDATABLE_FIELDS) {
    if (Object.prototype.hasOwnProperty.call(updateData, field)) {
      user[field] = updateData[field];
    }
  }

  const updatedUser = await user.save();
  return updatedUser.toJSON();
};

/**
 * Delete a user by ID.
 */
const deleteUser = async (id) => {
  assertValidObjectId(id);
  const deletedUser = await User.findByIdAndDelete(id);
  if (!deletedUser) {
    throw createHttpError("User not found", 404);
  }
  return deletedUser;
};

module.exports = {
  addUser,
  getAllUsers,
  getAUser,
  updateUser,
  deleteUser,
};

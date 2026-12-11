const userServices = require("../service/userServices");

/**
 * Handle POST /api/users - Create a new user.
 */
const addUser = async (req, res, next) => {
  try {
    const user = await userServices.addUser(req.body);
    return res.status(201).json({
      success: true,
      message: "User created successfully",
      data: user,
    });
  } catch (error) {
    return next(error);
  }
};

/**
 * Handle GET /api/users - Retrieve all users.
 */
const getAllUsers = async (_req, res, next) => {
  try {
    const users = await userServices.getAllUsers();
    return res.status(200).json({
      success: true,
      count: users.length,
      data: users,
    });
  } catch (error) {
    return next(error);
  }
};

/**
 * Handle GET /api/users/:id - Retrieve a single user by ID.
 */
const getAUser = async (req, res, next) => {
  try {
    const user = await userServices.getAUser(req.params.id);
    return res.status(200).json({
      success: true,
      data: user,
    });
  } catch (error) {
    return next(error);
  }
};

/**
 * Handle PATCH /api/users/:id - Partially update a user by ID.
 */
const updateUser = async (req, res, next) => {
  try {
    const updatedUser = await userServices.updateUser(req.params.id, req.body);
    return res.status(200).json({
      success: true,
      message: "User updated successfully",
      data: updatedUser,
    });
  } catch (error) {
    return next(error);
  }
};

/**
 * Handle DELETE /api/users/:id - Delete a user by ID.
 */
const deleteUser = async (req, res, next) => {
  try {
    await userServices.deleteUser(req.params.id);
    return res.status(200).json({
      success: true,
      message: "User deleted successfully",
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  addUser,
  getAllUsers,
  getAUser,
  updateUser,
  deleteUser,
};

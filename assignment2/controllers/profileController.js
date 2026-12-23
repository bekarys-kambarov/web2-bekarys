const profileModel = require("../models/profileModel");
const AppError = require("../utils/AppError");

function getAllProfiles(req, res, next) {
  try {
    const profiles = profileModel.getAllProfiles();
    res.status(200).json({
      success: true,
      count: profiles.length,
      data: profiles,
    });
  } catch (err) {
    next(err);
  }
}

function getProfileById(req, res, next) {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) {
      return next(new AppError("Profile id must be a number", 400));
    }

    const profile = profileModel.getProfileById(id);
    if (!profile) {
      return next(new AppError(`Profile with id ${id} not found`, 404));
    }

    res.status(200).json({ success: true, data: profile });
  } catch (err) {
    next(err);
  }
}

function createProfile(req, res, next) {
  try {
    const newProfile = profileModel.createProfile(req.body);
    res.status(201).json({ success: true, data: newProfile });
  } catch (err) {
    next(err);
  }
}

function updateProfile(req, res, next) {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) {
      return next(new AppError("Profile id must be a number", 400));
    }

    const updated = profileModel.updateProfile(id, req.body);
    if (!updated) {
      return next(new AppError(`Profile with id ${id} not found`, 404));
    }

    res.status(200).json({ success: true, data: updated });
  } catch (err) {
    next(err);
  }
}

function deleteProfile(req, res, next) {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) {
      return next(new AppError("Profile id must be a number", 400));
    }

    const deleted = profileModel.deleteProfile(id);
    if (!deleted) {
      return next(new AppError(`Profile with id ${id} not found`, 404));
    }

    res.status(200).json({
      success: true,
      message: `Profile with id ${id} deleted successfully`,
    });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getAllProfiles,
  getProfileById,
  createProfile,
  updateProfile,
  deleteProfile,
};

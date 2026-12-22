const Profile = require('../models/profileModel');

const getAllProfiles = (req, res) => {
      res.json(Profile.getAll());
    };

const getProfileById = (req, res) => {
      const profile = Profile.getById(req.params.id);
      if (!profile) {
        return res.status(404).json({ error: 'Profile not found' });
      }
      res.json(profile);
    };

const createProfile = (req, res) => {
      const created = Profile.create(req.body);
      res.status(201).json(created);
    };

const updateProfile = (req, res) => {
      const updated = Profile.update(req.params.id, req.body);
      if (!updated) {
        return res.status(404).json({ error: 'Profile not found' });
      }
      res.json(updated);
    };

const deleteProfile = (req, res) => {
      const deleted = Profile.remove(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: 'Profile not found' });
      }
      res.json({ message: 'Profile deleted' });
    };

module.exports = {
    getAllProfiles,
    getProfileById,
    createProfile,
    updateProfile,
    deleteProfile
};
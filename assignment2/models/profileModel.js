
let profiles = [
  {
    id: 1,
    name: "Aidana Serik",
    email: "aidana.serik@example.com",
    title: "Backend Developer",
    bio: "Aspiring Node.js developer who enjoys building REST APIs.",
  },
  {
    id: 2,
    name: "Yerlan Bekov",
    email: "yerlan.bekov@example.com",
    title: "Full-Stack Engineer",
    bio: "Loves working across the whole stack, from databases to UI.",
  },
];

let nextId = profiles.length
  ? Math.max(...profiles.map((p) => p.id)) + 1
  : 1;

function getAllProfiles() {
  return profiles;
}

function getProfileById(id) {
  return profiles.find((p) => p.id === id);
}

function createProfile(data) {
  const newProfile = {
    id: nextId++,
    name: data.name,
    email: data.email,
    title: data.title,
    bio: data.bio,
  };
  profiles.push(newProfile);
  return newProfile;
}

function updateProfile(id, data) {
  const profile = getProfileById(id);
  if (!profile) return null;

  profile.name = data.name;
  profile.email = data.email;
  profile.title = data.title;
  profile.bio = data.bio;

  return profile;
}

function deleteProfile(id) {
  const index = profiles.findIndex((p) => p.id === id);
  if (index === -1) return false;

  profiles.splice(index, 1);
  return true;
}

module.exports = {
  getAllProfiles,
  getProfileById,
  createProfile,
  updateProfile,
  deleteProfile,
};

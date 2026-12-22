let profiles = [
      {
        id: 1,
        name: 'Ivan Ivanov',
        email: 'ivan@example.com',
        title: 'Backend Developer',
        bio: 'Node.js and Express developer.'
      }
    ];

let nextId = 2;

const getAll = () => profiles;

const getById = (id) => profiles.find((p) => p.id === Number(id));

const create = ({ name, email, title, bio }) => {
      const newProfile = { id: nextId++, name, email, title, bio };
      profiles.push(newProfile);
      return newProfile;
    };

const update = (id, { name, email, title, bio }) => {
      const profile = getById(id);
      if (!profile) return null;

      profile.name = name;
      profile.email = email;
      profile.title = title;
      profile.bio = bio;
      return profile;
    };

const remove = (id) => {
      const index = profiles.findIndex((p) => p.id === Number(id));
      if (index === -1) return false;

      profiles.splice(index, 1);
      return true;
    };

module.exports = { getAll, getById, create, update, remove };
// Repository Pattern - Map-backed implementation
//
// When switching to Prisma, only this repository implementation changes.
// The service, controller, routes and five method names remain unchanged.

const posts = new Map([
  [
    1,
    {
      id: 1,
      title: 'First post',
      body: 'Repository boundaries protect change.',
      authorId: 7,
    },
  ],
  [
    2,
    {
      id: 2,
      title: 'Second post',
      body: 'Services should speak in domain language.',
      authorId: 8,
    },
  ],
]);

let nextId = 3;

// Return a new array containing all posts.
function findAll() {
  return Array.from(posts.values());
}

// Find a post by ID.
function findById(id) {
  return posts.get(id) || null;
}

// Create a post with a generated ID.
function create(fields) {
  const post = {
    ...fields,
    id: nextId++,
  };

  posts.set(post.id, post);
  return post;
}

// Update a post.
function update(id, patch) {
  const post = findById(id);

  if (!post) return null;

  const updatedPost = {
    ...post,
    ...patch,
    id,
  };

  posts.set(id, updatedPost);
  return updatedPost;
}

// Delete a post.
function remove(id) {
  return posts.delete(id);
}

module.exports = {
  findAll,
  findById,
  create,
  update,
  remove,
};
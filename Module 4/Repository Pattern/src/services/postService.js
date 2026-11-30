const postRepository = require('../repositories/postRepository');

function listPosts() {
  return postRepository.findAll();
}

function getPost(id) {
  return postRepository.findById(Number(id));
}

function createPost(fields) {
  // Business validation stays in the service.
  if (!fields || !fields.title) {
    const error = new Error('Title is required');
    error.statusCode = 422;
    throw error;
  }

  // Repository handles storage and ID generation.
  return postRepository.create({
    title: fields.title,
    body: fields.body || '',
    authorId: fields.authorId,
  });
}

function updatePost(id, patch) {
  // Only title and body can be updated.
  const allowedPatch = {};

  if (patch.title !== undefined) {
    allowedPatch.title = patch.title;
  }

  if (patch.body !== undefined) {
    allowedPatch.body = patch.body;
  }

  return postRepository.update(Number(id), allowedPatch);
}

function removePost(id) {
  return postRepository.remove(Number(id));
}

module.exports = {
  listPosts,
  getPost,
  createPost,
  updatePost,
  removePost,
};
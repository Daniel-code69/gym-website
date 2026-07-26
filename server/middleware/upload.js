const { upload } = require('../services/uploadService');

const uploadSingleImage = upload.single('image');

const uploadMultipleImages = upload.array('images', 10);

module.exports = { uploadSingleImage, uploadMultipleImages };

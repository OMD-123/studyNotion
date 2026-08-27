const cloudinary = require('cloudinary').v2;

exports.cloudinaryConnect = () => {
  try {
    if (process.env.CLOUD_NAME && process.env.CLOUD_API_KEY && process.env.CLOUD_API_SECRET) {
      cloudinary.config({
        cloud_name: process.env.CLOUD_NAME,
        api_key: process.env.CLOUD_API_KEY,
        api_secret: process.env.CLOUD_API_SECRET,
      });
      console.log('cloudinary configured');
    } else {
      console.log('cloudinary env vars not set; skipping configuration');
    }
  } catch (err) {
    console.warn('cloudinary setup error', err && err.message);
  }
};

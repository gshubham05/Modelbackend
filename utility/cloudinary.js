import cloudinary from "cloudinary";

function cloudinaryConnect() {
  cloudinary.config({
    cloud_name: process.env.CLOUD,
    api_key: process.env.API_KEY,
    api_secret: process.env.API_SECRET,
  });
}

export default cloudinaryConnect;

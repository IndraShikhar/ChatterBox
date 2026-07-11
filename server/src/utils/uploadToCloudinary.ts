import { v2 as cloudinary } from "cloudinary";

// console.log(process.env.CLOUDINARY_CLOUD_NAME)
// console.log(process.env.CLOUDINARY_API_KEY)
// console.log(process.env.CLOUDINARY_API_SECRET)

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const uploadToCloudinary = async (
  file: Express.Multer.File,
  folder: String,
) => {
  const result = await cloudinary.uploader.upload(file.path, {
    folder: `chatterbox/${folder}`,
  });
  return result;
};

export default uploadToCloudinary;

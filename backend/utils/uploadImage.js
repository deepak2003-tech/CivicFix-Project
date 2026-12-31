import { configureCloudinary } from '../config/cloudinary.js';

const isValidImage = (buffer) => {
  if (!buffer || buffer.length < 12) return false;

  const isJpeg =
    buffer[0] === 0xff &&
    buffer[1] === 0xd8 &&
    buffer[2] === 0xff;

  const isPng =
    buffer.subarray(0, 8).equals(
      Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])
    );

  const isWebp =
    buffer.toString('ascii', 0, 4) === 'RIFF' &&
    buffer.toString('ascii', 8, 12) === 'WEBP';

  return isJpeg || isPng || isWebp;
};

const uploadImage = (buffer) => {
  return new Promise((resolve, reject) => {
    if (!isValidImage(buffer)) {
      return reject(new Error('Invalid image file.'));
    }

    const cloudinary = configureCloudinary();

    cloudinary.uploader.upload_stream(
      {
        folder: 'civicfix/complaints',
        resource_type: 'image'
      },
      (error, result) => {
        if (error) return reject(error);

        resolve({
          url: result.secure_url,
          publicId: result.public_id
        });
      }
    ).end(buffer);
  });
};

export default uploadImage;

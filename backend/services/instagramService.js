// const axios = require('axios');
// const fs = require('fs');

// exports.publishImageToInstagram = async (instagramId, accessToken, imageBuffer, caption) => {
//   const form = new FormData();
//   form.append('image', imageBuffer, { filename: 'post.jpg' });

//   // Simulating image upload - Instagram Content Publishing API requires public URL, not file upload directly
//   // Ideally: Upload image somewhere (S3 or your server), get a public URL, then use that URL for posting

//   const imageUrl = 'https://your-public-image-url.com/post.jpg';  // Replace after hosting image properly

//   const endpoint = `https://graph.facebook.com/v18.0/${instagramId}/media`;
//   const publishEndpoint = `https://graph.facebook.com/v18.0/${instagramId}/media_publish`;

//   // Step 1: Create media object
//   const { data } = await axios.post(endpoint, {
//     image_url: imageUrl,
//     caption: caption,
//     access_token: accessToken
//   });

//   const creationId = data.id;

//   // Step 2: Publish media object
//   await axios.post(publishEndpoint, {
//     creation_id: creationId,
//     access_token: accessToken
//   });
// };
const axios = require('axios');
const cloudinary = require('cloudinary').v2;

// Cloudinary configuration from your .env file
cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.CLOUD_API_KEY,
  api_secret: process.env.CLOUD_API_SECRET
});

// Upload buffer to Cloudinary
const uploadToCloudinary = (buffer) => {
  return new Promise((resolve, reject) => {
    const { Readable } = require('stream');
    const stream = cloudinary.uploader.upload_stream({ resource_type: 'image' }, (err, result) => {
      if (err) return reject(err);
      resolve(result.secure_url);
    });

    const readable = new Readable();
    readable.push(buffer);
    readable.push(null);
    readable.pipe(stream);
  });
};

exports.publishImageToInstagram = async (instagramId, accessToken, imageBuffer, caption) => {
  try {
    // ✅ Step 1: Upload image to Cloudinary
    const imageUrl = await uploadToCloudinary(imageBuffer);

    // ✅ Step 2: Create IG media container
    const { data: media } = await axios.post(
      `https://graph.facebook.com/v18.0/${instagramId}/media`,
      null,
      {
        params: {
          image_url: imageUrl,
          caption: caption,
          access_token: accessToken,
        },
      }
    );

    const creationId = media.id;

    // ✅ Step 3: Publish the media
    const { data: publish } = await axios.post(
      `https://graph.facebook.com/v18.0/${instagramId}/media_publish`,
      null,
      {
        params: {
          creation_id: creationId,
          access_token: accessToken,
        },
      }
    );

    return publish;
  } catch (error) {
    console.error('Instagram post error:', error.response?.data || error.message);
    throw new Error('Failed to publish image to Instagram');
  }
};

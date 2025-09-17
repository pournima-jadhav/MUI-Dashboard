const axios = require('axios');

// Step 1: Get Instagram Business Account ID using Page ID
async function getInstagramAccountId(pageId, accessToken) {
  const url = `https://graph.facebook.com/v19.0/${pageId}?fields=instagram_business_account&access_token=${accessToken}`;
  const res = await axios.get(url);
  return res.data.instagram_business_account.id;
}

// Step 2: Upload media to Instagram
async function uploadMediaToInstagram(igUserId, imageUrl, caption, accessToken) {
  const url = `https://graph.facebook.com/v19.0/${igUserId}/media`;
  const res = await axios.post(url, {
    image_url: imageUrl,
    caption: caption,
    access_token: accessToken
  });
  return res.data.id; // creation ID
}

// Step 3: Publish the media using creation ID
async function publishMedia(igUserId, creationId, accessToken) {
  const url = `https://graph.facebook.com/v19.0/${igUserId}/media_publish`;
  const res = await axios.post(url, {
    creation_id: creationId,
    access_token: accessToken
  });
  return res.data;
}

// Controller to handle /schedule POST request
exports.scheduleInstagramPost = async (req, res) => {
  const { accessToken, pageId, imageUrl, caption } = req.body;

  if (!accessToken || !pageId || !imageUrl || !caption) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  try {
    const igUserId = await getInstagramAccountId(pageId, accessToken);
    const creationId = await uploadMediaToInstagram(igUserId, imageUrl, caption, accessToken);
    const publishResult = await publishMedia(igUserId, creationId, accessToken);

    return res.status(200).json({
      message: 'Instagram post published successfully!',
      result: publishResult
    });
  } catch (error) {
    console.error('Instagram post error:', error?.response?.data || error.message);
    return res.status(500).json({ error: 'Failed to publish post on Instagram' });
  }
};

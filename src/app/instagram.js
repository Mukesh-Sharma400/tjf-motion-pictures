// Reads the newest Instagram posts. Runs only on the server, so the access token
// never reaches the browser. See "Instagram photos and reels" in README.md.

const API = "https://graph.instagram.com";
const HOUR = 60 * 60;
const FIELDS =
  "id,caption,media_type,media_url,thumbnail_url,permalink,timestamp," +
  "children{id,media_type,media_url,thumbnail_url}";

const request = async (path, params, revalidate) => {
  const response = await fetch(`${API}/${path}?${new URLSearchParams(params)}`, {
    next: { revalidate },
  });
  if (!response.ok) {
    // Leave the address out of the message, because it contains the token
    throw new Error(`Instagram answered ${response.status} for ${path}`);
  }
  return response.json();
};

// Tokens expire after 60 days unless renewed. Instagram refuses to renew one
// less than a day old, so carry on with the current one if this fails.
const renewToken = async (token) => {
  try {
    const renewed = await request(
      "refresh_access_token",
      { grant_type: "ig_refresh_token", access_token: token },
      7 * 24 * HOUR
    );
    return renewed.access_token ?? token;
  } catch (error) {
    console.warn(error.message);
    return token;
  }
};

const toItem = ({ id, media_type, media_url, thumbnail_url }) => {
  const isVideo = media_type === "VIDEO";
  return {
    id,
    isVideo,
    image: isVideo ? thumbnail_url : media_url,
    // Missing for videos with licensed music, which play in Instagram's player
    video: isVideo ? media_url : undefined,
  };
};

const toPost = (media) => ({
  ...toItem(media),
  caption: media.caption ?? "",
  permalink: media.permalink,
  // Every picture and video of a post that has several
  items: (media.children?.data ?? [media]).map(toItem),
});

export const getInstagramPosts = async () => {
  const savedToken = process.env.INSTAGRAM_ACCESS_TOKEN;
  if (!savedToken) return [];

  try {
    const { data } = await request(
      "me/media",
      { fields: FIELDS, limit: 50, access_token: await renewToken(savedToken) },
      HOUR
    );
    return data.map(toPost);
  } catch (error) {
    // Don't let Instagram stop a deployment. Once live, failing here makes
    // Next.js keep showing the last posts it got.
    if (process.env.NEXT_PHASE !== "phase-production-build") throw error;
    console.error(error.message);
    return [];
  }
};

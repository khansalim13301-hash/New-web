import { S3Client, GetObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

const required = ["FILEBASE_KEY", "FILEBASE_SECRET", "FILEBASE_BUCKET", "FILEBASE_OBJECT_KEY"];

export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const missing = required.filter((name) => !process.env[name]);
  if (missing.length) {
    return res.status(500).json({
      error: "Server setup incomplete",
      missing
    });
  }

  try {
    const s3 = new S3Client({
      endpoint: "https://s3.filebase.io",
      region: "auto",
      credentials: {
        accessKeyId: process.env.FILEBASE_KEY,
        secretAccessKey: process.env.FILEBASE_SECRET
      }
    });

    const command = new GetObjectCommand({
      Bucket: process.env.FILEBASE_BUCKET,
      Key: process.env.FILEBASE_OBJECT_KEY
    });

    const url = await getSignedUrl(s3, command, { expiresIn: 3600 });
    res.setHeader("Cache-Control", "no-store");
    return res.status(200).json({ url, expiresIn: 3600 });
  } catch (error) {
    console.error("Filebase signing failed:", error);
    return res.status(500).json({ error: "Could not create temporary game link" });
  }
}

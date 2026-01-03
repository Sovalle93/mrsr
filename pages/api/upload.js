import formidable from 'formidable';
import fs from 'fs';
import path from 'path';

// Disable Next.js default body parser
export const config = {
  api: {
    bodyParser: false,
  },
};

const uploadDir = path.join(process.cwd(), '/uploads');

const handler = async (req, res) => {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method Not Allowed' });
  }

  const form = new formidable.IncomingForm({
    uploadDir,
    keepExtensions: true,
    maxFileSize: 10 * 1024 * 1024, // 10 MB
  });

  form.parse(req, (err, fields, files) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: 'File upload error' });
    }

    // Move uploaded file to the desired location
    const uploadedFile = files.file;
    const filePath = path.join(uploadDir, uploadedFile.newFilename);

    try {
      fs.renameSync(uploadedFile.filepath, filePath);
      return res.status(200).json({ message: 'File uploaded successfully', filePath });
    } catch (error) {
      console.error('Error saving file:', error);
      return res.status(500).json({ message: 'Error saving file' });
    }
  });
};

export default handler;

import express from 'express';
import { EntryController } from '../controllers/EntryController.js';
import { upload } from '../middleware/upload.js';

const router = express.Router();

// Get all entries (paginated)
router.get('/', EntryController.getAll);

// Get entry by ID
router.get('/:id', EntryController.getById);

// Get entry by date
router.get('/date/:date', EntryController.getByDate);

// Create new entry with file uploads
router.post(
  '/',
  upload.fields([
    { name: 'images', maxCount: 10 },
    { name: 'audio', maxCount: 1 },
  ]),
  EntryController.create
);

// Update entry with optional file uploads
router.put(
  '/:id',
  upload.fields([
    { name: 'images', maxCount: 10 },
    { name: 'audio', maxCount: 1 },
  ]),
  EntryController.update
);

// Delete entry
router.delete('/:id', EntryController.delete);

// Delete specific image
router.delete('/:id/images/:imageId', EntryController.deleteImage);

// Delete audio
router.delete('/:id/audio', EntryController.deleteAudio);

// Delete specific media
router.delete('/:id/media/:mediaId', EntryController.deleteMedia);

export default router;

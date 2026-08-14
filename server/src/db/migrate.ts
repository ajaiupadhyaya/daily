import { query } from './index.js';

export async function migrate() {
  console.log('🔄 Running database migrations...');

  try {
    // Create entries table
    await query(`
      CREATE TABLE IF NOT EXISTS entries (
        id VARCHAR(21) PRIMARY KEY,
        date DATE NOT NULL UNIQUE,
        title TEXT,
        content TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Create images table
    await query(`
      CREATE TABLE IF NOT EXISTS entry_images (
        id VARCHAR(21) PRIMARY KEY,
        entry_id VARCHAR(21) REFERENCES entries(id) ON DELETE CASCADE,
        url TEXT NOT NULL,
        filename TEXT NOT NULL,
        caption TEXT,
        "order" INTEGER NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Create audio table
    await query(`
      CREATE TABLE IF NOT EXISTS entry_audio (
        id VARCHAR(21) PRIMARY KEY,
        entry_id VARCHAR(21) REFERENCES entries(id) ON DELETE CASCADE,
        url TEXT NOT NULL,
        filename TEXT NOT NULL,
        title TEXT,
        artist TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Create media table
    await query(`
      CREATE TABLE IF NOT EXISTS entry_media (
        id VARCHAR(21) PRIMARY KEY,
        entry_id VARCHAR(21) REFERENCES entries(id) ON DELETE CASCADE,
        type VARCHAR(20) NOT NULL,
        url TEXT NOT NULL,
        title TEXT,
        description TEXT,
        "order" INTEGER NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Create indexes
    await query('CREATE INDEX IF NOT EXISTS idx_entries_date ON entries(date DESC);');
    await query('CREATE INDEX IF NOT EXISTS idx_entry_images_entry_id ON entry_images(entry_id);');
    await query('CREATE INDEX IF NOT EXISTS idx_entry_audio_entry_id ON entry_audio(entry_id);');
    await query('CREATE INDEX IF NOT EXISTS idx_entry_media_entry_id ON entry_media(entry_id);');

    console.log('✅ Database migrations completed successfully');
  } catch (error) {
    console.error('❌ Migration failed:', error);
    throw error;
  }
}

// Run migrations if this file is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  migrate()
    .then(() => process.exit(0))
    .catch(() => process.exit(1));
}

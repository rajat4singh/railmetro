const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');

// Database configuration
const dbConfig = {
  host: '127.0.0.1',
  port: 3306,
  user: 'root',
  password: '',
  database: 'railmetro-db',
  charset: 'utf8mb4',
  timezone: '+00:00',
};

async function initializeDatabase() {
  let connection;

  try {
    console.log('Connecting to database...');
    connection = await mysql.createConnection(dbConfig);
    console.log('Connected to database successfully!');

    // Read the schema file
    const schemaPath = path.join(__dirname, '..', 'database', 'schema.sql');
    const schema = fs.readFileSync(schemaPath, 'utf8');

    // Split the schema into individual statements
    const statements = schema
      .split(';')
      .map(stmt => stmt.trim())
      .filter(stmt => stmt.length > 0);

    console.log(`Executing ${statements.length} SQL statements...`);

    // Execute each statement
    for (const statement of statements) {
      if (statement.trim()) {
        try {
          await connection.execute(statement);
          console.log('✓ Executed statement successfully');
        } catch (error) {
          if (error.code === 'ER_TABLE_EXISTS_ERROR' || error.code === 'ER_DB_CREATE_EXISTS') {
            console.log('✓ Table/Database already exists, skipping...');
          } else {
            console.error('✗ Error executing statement:', error.message);
          }
        }
      }
    }

    // Insert some sample data for testing
    console.log('Inserting sample data...');

    // Insert sample categories
    try {
      await connection.execute(`
        INSERT IGNORE INTO categories (name, slug, description) VALUES 
        ('Metro News', 'metro-news', 'Latest news about metro systems'),
        ('Travel Tips', 'travel-tips', 'Tips for metro travel'),
        ('Route Updates', 'route-updates', 'Updates about metro routes')
      `);
      console.log('✓ Sample categories inserted');
    } catch (error) {
      console.log('Categories already exist or error:', error.message);
    }

    // Insert sample tags
    try {
      await connection.execute(`
        INSERT IGNORE INTO tags (name, slug, description) VALUES 
        ('Delhi Metro', 'delhi-metro', 'Posts about Delhi Metro'),
        ('Mumbai Metro', 'mumbai-metro', 'Posts about Mumbai Metro'),
        ('Bangalore Metro', 'bangalore-metro', 'Posts about Bangalore Metro')
      `);
      console.log('✓ Sample tags inserted');
    } catch (error) {
      console.log('Tags already exist or error:', error.message);
    }

    // Insert sample blog posts
    try {
      await connection.execute(`
        INSERT IGNORE INTO blog_posts (
          id, title, slug, content, excerpt, meta_title, meta_description, 
          category_id, author_name, status, published_at, view_count, 
          reading_time, is_featured, allow_comments
        ) VALUES 
        (1, 'Welcome to RailMetro Blog', 'welcome-to-railmetro-blog', 
         '<p>Welcome to the official RailMetro blog! Here you will find the latest updates about metro systems across India.</p>', 
         'Welcome to the official RailMetro blog with latest metro updates.', 
         'Welcome to RailMetro Blog', 
         'Official blog of RailMetro with latest metro news and updates', 
         1, 'RailMetro Team', 'published', NOW(), 0, 2, true, true),
        (2, 'Delhi Metro Phase 4 Updates', 'delhi-metro-phase-4-updates', 
         '<p>Latest updates on Delhi Metro Phase 4 construction and new routes.</p>', 
         'Get the latest updates on Delhi Metro Phase 4 development.', 
         'Delhi Metro Phase 4 Updates', 
         'Latest news and updates about Delhi Metro Phase 4 construction', 
         3, 'RailMetro Team', 'published', NOW(), 0, 3, false, true)
      `);
      console.log('✓ Sample blog posts inserted');
    } catch (error) {
      console.log('Blog posts already exist or error:', error.message);
    }

    console.log('Database initialization completed successfully!');

  } catch (error) {
    console.error('Database initialization failed:', error);
    process.exit(1);
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

// Run the initialization
initializeDatabase();
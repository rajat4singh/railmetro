-- RailMetro Blog Management System Database Schema
-- Create database if it doesn't exist
CREATE DATABASE IF NOT EXISTS railmetro CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE railmetro;

-- Categories table
CREATE TABLE IF NOT EXISTS categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL UNIQUE,
    slug VARCHAR(255) NOT NULL UNIQUE,
    description TEXT,
    meta_title VARCHAR(255),
    meta_description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_slug (slug),
    INDEX idx_name (name)
);

-- Tags table
CREATE TABLE IF NOT EXISTS tags (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL UNIQUE,
    slug VARCHAR(255) NOT NULL UNIQUE,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_slug (slug),
    INDEX idx_name (name)
);

-- Media table for file uploads
CREATE TABLE IF NOT EXISTS media (
    id INT AUTO_INCREMENT PRIMARY KEY,
    filename VARCHAR(255) NOT NULL,
    original_name VARCHAR(255) NOT NULL,
    file_path VARCHAR(500) NOT NULL,
    file_url VARCHAR(500) NOT NULL,
    file_size INT NOT NULL,
    mime_type VARCHAR(100) NOT NULL,
    alt_text VARCHAR(255),
    caption TEXT,
    width INT,
    height INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_filename (filename),
    INDEX idx_mime_type (mime_type)
);

-- Blog posts table
CREATE TABLE IF NOT EXISTS blog_posts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) NOT NULL UNIQUE,
    content LONGTEXT NOT NULL,
    excerpt TEXT,
    meta_title VARCHAR(255),
    meta_description TEXT,
    featured_image_id INT,
    category_id INT,
    author_name VARCHAR(255) NOT NULL DEFAULT 'RailMetro Team',
    author_email VARCHAR(255),
    status ENUM('draft', 'published', 'scheduled', 'archived') DEFAULT 'draft',
    published_at TIMESTAMP NULL,
    scheduled_at TIMESTAMP NULL,
    view_count INT DEFAULT 0,
    reading_time INT DEFAULT 0,
    is_featured BOOLEAN DEFAULT FALSE,
    allow_comments BOOLEAN DEFAULT TRUE,
    seo_focus_keyword VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (featured_image_id) REFERENCES media(id) ON DELETE SET NULL,
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL,
    INDEX idx_slug (slug),
    INDEX idx_status (status),
    INDEX idx_published_at (published_at),
    INDEX idx_category_id (category_id),
    INDEX idx_is_featured (is_featured),
    INDEX idx_created_at (created_at),
    FULLTEXT idx_search (title, content, excerpt)
);

-- Post tags junction table (many-to-many relationship)
CREATE TABLE IF NOT EXISTS post_tags (
    id INT AUTO_INCREMENT PRIMARY KEY,
    post_id INT NOT NULL,
    tag_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (post_id) REFERENCES blog_posts(id) ON DELETE CASCADE,
    FOREIGN KEY (tag_id) REFERENCES tags(id) ON DELETE CASCADE,
    UNIQUE KEY unique_post_tag (post_id, tag_id),
    INDEX idx_post_id (post_id),
    INDEX idx_tag_id (tag_id)
);

-- Comments table (optional for future use)
CREATE TABLE IF NOT EXISTS comments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    post_id INT NOT NULL,
    parent_id INT NULL,
    author_name VARCHAR(255) NOT NULL,
    author_email VARCHAR(255) NOT NULL,
    author_website VARCHAR(255),
    content TEXT NOT NULL,
    status ENUM('pending', 'approved', 'spam', 'rejected') DEFAULT 'pending',
    ip_address VARCHAR(45),
    user_agent TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (post_id) REFERENCES blog_posts(id) ON DELETE CASCADE,
    FOREIGN KEY (parent_id) REFERENCES comments(id) ON DELETE CASCADE,
    INDEX idx_post_id (post_id),
    INDEX idx_status (status),
    INDEX idx_parent_id (parent_id),
    INDEX idx_created_at (created_at)
);

-- SEO redirects table
CREATE TABLE IF NOT EXISTS seo_redirects (
    id INT AUTO_INCREMENT PRIMARY KEY,
    old_url VARCHAR(500) NOT NULL,
    new_url VARCHAR(500) NOT NULL,
    redirect_type ENUM('301', '302', '307', '308') DEFAULT '301',
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_old_url (old_url),
    INDEX idx_is_active (is_active)
);

-- Insert default categories
INSERT IGNORE INTO categories (name, slug, description, meta_title, meta_description) VALUES
('Metro News', 'metro-news', 'Latest news and updates about metro systems across India', 'Metro News - Latest Updates | RailMetro', 'Stay updated with the latest metro news, announcements, and developments across Indian metro systems.'),
('Travel Guides', 'travel-guides', 'Comprehensive travel guides for metro cities', 'Metro Travel Guides | RailMetro', 'Complete travel guides for navigating metro systems in Indian cities with tips and recommendations.'),
('Metro Updates', 'metro-updates', 'Service updates, route changes, and announcements', 'Metro Service Updates | RailMetro', 'Real-time metro service updates, route changes, and important announcements for commuters.'),
('Technology', 'technology', 'Metro technology, innovations, and digital solutions', 'Metro Technology & Innovation | RailMetro', 'Explore the latest technology and innovations in metro transportation systems.'),
('Tips & Tricks', 'tips-tricks', 'Helpful tips for metro commuters', 'Metro Commuting Tips & Tricks | RailMetro', 'Essential tips and tricks for efficient metro commuting and navigation.');

-- Insert default tags
INSERT IGNORE INTO tags (name, slug, description) VALUES
('Delhi Metro', 'delhi-metro', 'Posts related to Delhi Metro system'),
('Mumbai Metro', 'mumbai-metro', 'Posts related to Mumbai Metro system'),
('Bangalore Metro', 'bangalore-metro', 'Posts related to Bangalore Metro system'),
('Chennai Metro', 'chennai-metro', 'Posts related to Chennai Metro system'),
('Kolkata Metro', 'kolkata-metro', 'Posts related to Kolkata Metro system'),
('Route Planning', 'route-planning', 'Tips and guides for metro route planning'),
('Fare Calculator', 'fare-calculator', 'Information about metro fares and calculations'),
('Mobile App', 'mobile-app', 'Posts about RailMetro mobile application'),
('Commuter Tips', 'commuter-tips', 'Helpful tips for daily metro commuters'),
('Metro Maps', 'metro-maps', 'Information about metro route maps and navigation');
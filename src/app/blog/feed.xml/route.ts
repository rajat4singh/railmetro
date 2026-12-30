import { BlogPostService } from '@/services/blog';

export async function GET() {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://railmetro.com';
    
    // Get latest 20 published posts
    const { posts } = await BlogPostService.getPosts({
      page: 1,
      limit: 20,
      status: 'published'
    });

    const rssItems = posts.map(post => {
      const pubDate = new Date(post.published_at).toUTCString();
      const postUrl = `${baseUrl}/blog/${post.slug}`;
      
      return `
        <item>
          <title><![CDATA[${post.title}]]></title>
          <description><![CDATA[${post.excerpt || post.meta_description || ''}]]></description>
          <link>${postUrl}</link>
          <guid isPermaLink="true">${postUrl}</guid>
          <pubDate>${pubDate}</pubDate>
          <author>${post.author_email || 'team@railmetro.com'} (${post.author_name})</author>
          ${post.category ? `<category><![CDATA[${post.category.name}]]></category>` : ''}
          ${post.featured_image ? `<enclosure url="${post.featured_image.file_url}" type="image/jpeg" />` : ''}
        </item>
      `.trim();
    }).join('\n');

    const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>RailMetro Blog</title>
    <description>Latest news, insights, and updates about Indian metro systems and urban transportation</description>
    <link>${baseUrl}/blog</link>
    <language>en-us</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${baseUrl}/blog/feed.xml" rel="self" type="application/rss+xml" />
    <managingEditor>team@railmetro.com (RailMetro Team)</managingEditor>
    <webMaster>team@railmetro.com (RailMetro Team)</webMaster>
    <category>Transportation</category>
    <category>Metro Systems</category>
    <category>Urban Planning</category>
    <image>
      <url>${baseUrl}/icons/icon-512x512.png</url>
      <title>RailMetro Blog</title>
      <link>${baseUrl}/blog</link>
      <width>512</width>
      <height>512</height>
    </image>
    ${rssItems}
  </channel>
</rss>`;

    return new Response(rssXml, {
      headers: {
        'Content-Type': 'application/rss+xml; charset=utf-8',
        'Cache-Control': 'public, max-age=3600, s-maxage=3600',
      },
    });
  } catch (error) {
    console.error('Error generating RSS feed:', error);
    return new Response('Error generating RSS feed', { status: 500 });
  }
}
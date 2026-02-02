
const cheerio = require('cheerio');

async function getPinnedProjects(username) {
    try {
        console.log(`Fetching profile for ${username}...`);
        const response = await fetch(`https://github.com/${username}`, {
            cache: "no-store",
        });

        if (!response.ok) {
            throw new Error(`Failed to fetch GitHub profile: ${response.status}`);
        }

        const html = await response.text();
        const $ = cheerio.load(html);
        const projects = [];

        console.log('Parsing HTML...');
        // Iterate over pinned items
        $('.pinned-item-list-item-content').each((_, element) => {
            const titleElement = $(element).find('span.repo');
            const title = titleElement.text().trim();
            const relativeLink = $(element).find('a.Link').attr('href');
            const description = $(element).find('.pinned-item-desc').text().trim();
            const language = $(element).find('[itemprop="programmingLanguage"]').text().trim();

            if (title && relativeLink) {
                projects.push({
                    title,
                    description,
                    link: `https://github.com${relativeLink}`,
                    language,
                });
            }
        });

        console.log(`Found ${projects.length} pinned projects.`);
        console.log(JSON.stringify(projects, null, 2));

    } catch (error) {
        console.error('Error fetching pinned projects:', error);
    }
}

getPinnedProjects('jamyousuf005');

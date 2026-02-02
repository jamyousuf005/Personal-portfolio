import * as cheerio from 'cheerio';

export interface ProjectData {
    title: string;
    description: string;
    link: string;
    language: string;
    website?: string;
    topics: string[];
    imageUrl: string;
}

export async function getPinnedProjects(username: string): Promise<ProjectData[]> {
    try {
        const response = await fetch(`https://github.com/${username}`, {
            cache: 'no-store',
        });

        if (!response.ok) {
            throw new Error('Failed to fetch GitHub profile');
        }

        const html = await response.text();
        const $ = cheerio.load(html);
        const projects: ProjectData[] = [];

        $('.pinned-item-list-item-content').each((_, element) => {
            const titleElement = $(element).find('span.repo');
            const title = titleElement.text().trim();
            const relativeLink = $(element).find('a.Link').attr('href');
            const description = $(element).find('.pinned-item-desc').text().trim();
            const language = $(element).find('[itemprop="programmingLanguage"]').text().trim();

            if (title && relativeLink) {
                // Determine raw repo name for image URL
                // relativeLink is usually /user/repo
                const repoName = relativeLink.split('/').pop() || title;

                projects.push({
                    title,
                    description,
                    link: `https://github.com${relativeLink}`,
                    language,
                    website: '',
                    topics: [],
                    imageUrl: `https://opengraph.githubassets.com/1/${username}/${repoName}`, // Default to OpenGraph
                });
            }
        });

        const enhancedProjects = await Promise.all(
            projects.map(async (project) => {
                try {
                    const repoRes = await fetch(project.link, { cache: 'no-store' });
                    if (!repoRes.ok) return project;
                    const repoHtml = await repoRes.text();
                    const $repo = cheerio.load(repoHtml);

                    let website = '';
                    let repoDescription = project.description;
                    const aboutArea = $repo('.Layout-sidebar .BorderGrid-row').first();
                    if (aboutArea.length) {
                        // Website
                        const anchors = aboutArea.find('a[href^="http"]');
                        anchors.each((_, el) => {
                            const href = $repo(el).attr('href');
                            if (href && !href.includes('github.com') && !website) {
                                website = href;
                            }
                        });

                        // Description (usually the first text or paragraph in the about area)
                        const pDesc = aboutArea.find('p.f4');
                        if (pDesc.length) {
                            const text = pDesc.text().trim();
                            if (text) repoDescription = text;
                        }
                    }

                    // Scrape topics
                    const topics: string[] = [];
                    $repo('.topic-tag').each((_, el) => {
                        const topic = $repo(el).text().trim();
                        if (topic) topics.push(topic);
                    });

                    // Check for custom preview image in repo assets
                    // Try preview.png first, then preview.webp
                    let imageUrl = project.imageUrl;
                    const repoName = project.link.split('/').pop();

                    if (repoName) {
                        const rawBase = `https://raw.githubusercontent.com/${username}/${repoName}/main/assets`;
                        const pngUrl = `${rawBase}/preview.png`;
                        const webpUrl = `${rawBase}/preview.webp`;

                        try {
                            // Check png
                            const pngRes = await fetch(pngUrl, { method: 'HEAD' });
                            if (pngRes.ok) {
                                imageUrl = pngUrl;
                            } else {
                                // Check webp
                                const webpRes = await fetch(webpUrl, { method: 'HEAD' });
                                if (webpRes.ok) {
                                    imageUrl = webpUrl;
                                }
                            }
                        } catch (e: unknown) {
                            console.error(`Failed to probe images for ${project.title}`, e);
                        }
                    }

                    return { ...project, description: repoDescription, website, topics, imageUrl };
                } catch {
                    console.error(`Failed to scrape details for ${project.title}`);
                    return project;
                }
            })
        );

        return enhancedProjects;
    } catch (error) {
        console.error('Error fetching pinned projects:', error);
        return [];
    }
}

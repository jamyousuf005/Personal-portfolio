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
            next: { revalidate: 3600 },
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
                    const repoRes = await fetch(project.link, { next: { revalidate: 3600 } });
                    if (!repoRes.ok) return project;
                    const repoHtml = await repoRes.text();
                    const $repo = cheerio.load(repoHtml);

                    let website = '';
                    let repoDescription = project.description;
                    
                    // 1. Check GitHub sidebar About section for homepage link
                    const sidebarLinks = $repo('.Layout-sidebar a[href^="http"]');
                    sidebarLinks.each((_, el) => {
                        const href = $repo(el).attr('href');
                        if (href && !href.includes('github.com') && !website) {
                            website = href;
                        }
                    });

                    // 2. Fallback: Search README / main content for deployed hosting URLs if website is still empty
                    if (!website) {
                        const deployedAnchors = $repo('a[href*="vercel.app"], a[href*="netlify.app"], a[href*="github.io"], a[href*="render.com"], a[href*="onrender.com"], a[href*="surge.sh"]');
                        if (deployedAnchors.length) {
                            const href = deployedAnchors.first().attr('href');
                            if (href) website = href;
                        }
                    }

                    const aboutArea = $repo('.Layout-sidebar .BorderGrid-row').first();
                    if (aboutArea.length) {
                        // Description (usually the first text or paragraph in the about area)
                        const pDesc = aboutArea.find('p.f4');
                        if (pDesc.length) {
                            const text = pDesc.text().trim();
                            if (text) repoDescription = text;
                        }
                    }

                    // Scrape all topics & languages mentioned on GitHub
                    const topicsSet = new Set<string>();

                    if (project.language) {
                        topicsSet.add(project.language);
                    }

                    $repo('.topic-tag, a[data-ga-click*="topic"]').each((_, el) => {
                        const topic = $repo(el).text().trim();
                        if (topic) topicsSet.add(topic);
                    });

                    $repo('.Layout-sidebar a[href*="/search?l="], .Layout-sidebar .BorderGrid-row:contains("Languages") span.text-bold').each((_, el) => {
                        const lang = $repo(el).text().trim();
                        if (lang && !lang.includes('%') && lang.length < 30) {
                            topicsSet.add(lang);
                        }
                    });

                    const topics = Array.from(topicsSet);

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
                            const pngRes = await fetch(pngUrl, { method: 'HEAD', next: { revalidate: 3600 } });
                            if (pngRes.ok) {
                                imageUrl = pngUrl;
                            } else {
                                // Check webp
                                const webpRes = await fetch(webpUrl, { method: 'HEAD', next: { revalidate: 3600 } });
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

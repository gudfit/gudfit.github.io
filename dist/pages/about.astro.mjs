/* empty css                                 */
import { c as createComponent, r as renderTemplate, m as maybeRenderHead, a as addAttribute, b as renderSlot, u as unescapeHTML, s as spreadAttributes, d as renderComponent } from '../chunks/astro/server_Cvp5x7ZJ.mjs';
import { $ as $$ArticleNavbar, a as $$Layout } from '../chunks/Layout_KGvmuqUh.mjs';
import { g as getImage } from '../chunks/_astro_assets_b9eA8Ukc.mjs';
export { renderers } from '../renderers.mjs';

const $$ProseAbout = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<div class="flex justify-center mt-28 md:mt-0 w-full font-mono"> <article${addAttribute("prose justify-center prose-lg p-4 md:p-0 prose-invert w-full prose-h1:break-words prose-h1:font-bold prose-h1:text-3xl prose-p:text-lg", "class")}> ${renderSlot($$result, $$slots["default"])} </article> </div>;`;
}, "/home/crow/Documents/gudfitgt/src/components/ProseAbout.astro", undefined);

const Astro__ZqhoKB = new Proxy({"src":"/_astro/komi.Na6-crwq.webp","width":1920,"height":1003,"format":"webp"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/home/crow/Documents/gudfitgt/src/assets/komi.webp";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/home/crow/Documents/gudfitgt/src/assets/komi.webp");
							return target[name];
						}
					});

const images = async function(html) {
					const imageSources = {};
					{
											const regex = new RegExp('__ASTRO_IMAGE_="([^"]*' + "\\.\\./\\.\\./assets/komi\\.webp" + '[^"]*)"', 'g');
											let match;
											let occurrenceCounter = 0;
											while ((match = regex.exec(html)) !== null) {
													const matchKey = "../../assets/komi.webp" + '_' + occurrenceCounter;
													const imageProps = JSON.parse(match[1].replace(/&#x22;/g, '"'));
													const { src, ...props } = imageProps;
													imageSources[matchKey] = await getImage({src: Astro__ZqhoKB, ...props});
													occurrenceCounter++;
											}
									}
					return imageSources;
			};

		async function updateImageReferences(html) {
			const imageSources = await images(html);

			return html.replaceAll(/__ASTRO_IMAGE_="([^"]+)"/gm, (full, imagePath) => {
				const decodedImagePath = JSON.parse(imagePath.replace(/&#x22;/g, '"'));

				// Use the 'index' property for each image occurrence
				const srcKey = decodedImagePath.src + '_' + decodedImagePath.index;

				if (imageSources[srcKey].srcSet && imageSources[srcKey].srcSet.values.length > 0) {
					imageSources[srcKey].attributes.srcset = imageSources[srcKey].srcSet.attribute;
				}

				const { index, ...attributesWithoutIndex } = imageSources[srcKey].attributes;

				return spreadAttributes({
					src: imageSources[srcKey].src,
					...attributesWithoutIndex,
				});
			});
		}

		const html = async () => await updateImageReferences("<p><img __ASTRO_IMAGE_=\"{&#x22;src&#x22;:&#x22;../../assets/komi.webp&#x22;,&#x22;alt&#x22;:&#x22;Komi&#x22;,&#x22;index&#x22;:0}\"></p>\n<h1 id=\"about-me\">About Me</h1>\n<p>This is a study blog. I write up the maths and physics I’m being taught, one page\nper lecture, and keep everything for a course in one place: notes, recitations,\nexercises, and homework.</p>\n<p>Currently focusing on postgrad opportunities.</p>\n<h2 id=\"how-this-blog-works\">How this blog works</h2>\n<ul>\n<li>A lecture page goes up after the class it covers. Nothing here runs ahead of\nthe professor.</li>\n<li>When there’s no new class or no new subject, I don’t start a new post. I go\nback to the last lecture page and add to it: solved exercises, proof ideas,\ntheorems, and small projects.</li>\n<li>Pages that have grown that way are marked as revised, with a dated log of what\nwas added.</li>\n<li>Older material I’ve retired is out of the way rather than deleted.</li>\n</ul>\n<h2 id=\"a-non-exhaustive-list-of-things-i-enjoy\">A non-exhaustive list of things I enjoy:</h2>\n<ul>\n<li>Christianity</li>\n<li>Music</li>\n<li>Design</li>\n<li>Anime/Art</li>\n</ul>\n<h2 id=\"what-im-into-right-now\">What I’m into right now:</h2>\n<ul>\n<li>Math</li>\n<li>Algorithm Analysis</li>\n<li>Combinatorics</li>\n<li>Physics</li>\n<li>Finance</li>\n<li>ML/Data Analysis</li>\n<li>Compilers</li>\n<li>Functional programming</li>\n</ul>");
	

				const frontmatter = {};
				const file = "/home/crow/Documents/gudfitgt/src/data/markdown/about.md";
				const url = undefined;

				const Content = createComponent((result, _props, slots) => {
					const { layout, ...content } = frontmatter;
					content.file = file;
					content.url = url;

					return renderTemplate`${maybeRenderHead()}${unescapeHTML(html())}`;
				});

const $$About = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "About" }, { "default": ($$result2) => renderTemplate` ${renderComponent($$result2, "ArticleNavbar", $$ArticleNavbar, { "type": "" })} ${renderComponent($$result2, "ProseAbout", $$ProseAbout, {}, { "default": ($$result3) => renderTemplate` ${renderComponent($$result3, "AboutMarkdown", Content, {})} ` })} ` })}`;
}, "/home/crow/Documents/gudfitgt/src/pages/about.astro", undefined);

const $$file = "/home/crow/Documents/gudfitgt/src/pages/about.astro";
const $$url = "/about";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$About,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };

/* empty css                                 */
import { c as createComponent, r as renderTemplate, m as maybeRenderHead, d as renderComponent, a as addAttribute, e as createAstro, b as renderSlot, g as renderHead } from '../chunks/astro/server_Cvp5x7ZJ.mjs';
import { $ as $$Image } from '../chunks/_astro_assets_b9eA8Ukc.mjs';
import { g as getCourses, a as getCourseName, c as getRecentActivity } from '../chunks/courses_DlxtFJov.mjs';
import { f as formatMachineDate, d as formatDate, g as getCollection, i as isPublishedEntry, e as isPrimarySectionEntry, s as sortByNewest } from '../chunks/dates_Fqn6GpK_.mjs';
import { a as getSectionLabel } from '../chunks/sections_CcC5TBOB.mjs';
import { b as blogsImage } from '../chunks/blogs_D0Df3HlW.mjs';
import { c as coursesImage } from '../chunks/projects_C6oMSukc.mjs';
import { p as projectsImage } from '../chunks/notes_BHr3RpGZ.mjs';
import { m as mascotImage } from '../chunks/mascot_CwEOFPt1.mjs';
/* empty css                                 */
/* empty css                                 */
/* empty css                                 */
export { renderers } from '../renderers.mjs';

const wingedPicture = new Proxy({"src":"/_astro/winged.CCVLY9LM.webp","width":736,"height":149,"format":"webp"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/home/crow/Documents/gudfitgt/src/assets/winged.webp";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/home/crow/Documents/gudfitgt/src/assets/winged.webp");
							return target[name];
						}
					});

const $$About = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<div class="flex lg:max-w-[400px] text-white flex-col space-y-2 lg:space-y-0 lg:pt-2"> <h1 class="text-3xl text-center lg:text-left lg:text-xs lg:font-bold h-auto tracking-wider text-white/90">
Gudfit
</h1> <div class="border-2 border-white/20 flex-1 flex flex-col justify-between text-base overflow-hidden p-3 bg-white/[0.01]"> <p class="mb-3 text-sm leading-snug text-zinc-300">
A dedicated study blog. The maths and physics I'm taking, written up lecture by
      lecture and never ahead of the class.
</p> <a href="/about" class="border-2 border-white/40 p-2 tracking-wider font-bold text-center bg-ink text-paper hover:bg-accent hover:text-paper hover:border-accent transition-all duration-150"> <button class="cursor-pointer"> ABOUT ME </button> </a> </div> <div class="lg:pt-2"> ${renderComponent($$result, "Image", $$Image, { "src": wingedPicture, "alt": "Image of an winged being holding a sword.", "class": "border-2 border-white/20 p-1 w-full lg:w-auto object-cover" })} </div> </div>`;
}, "/home/crow/Documents/gudfitgt/src/components/About.astro", undefined);

const $$CourseBoard = createComponent(async ($$result, $$props, $$slots) => {
  const courses = await getCourses();
  return renderTemplate`${maybeRenderHead()}<div class="flex-col text-white"> <div class="flex justify-between text-sm text-faint"> <h4>// courses</h4> <a href="/courses">view all</a> </div> <hr class="text-faint"> <nav> <ol class="max-w-full my-2 space-y-1"> ${courses.length > 0 ? courses.map((course) => renderTemplate`<li class="text-md"> <a class="flex gap-2 hover:text-accent"${addAttribute(`/courses/${course.hub.id}`, "href")}> <span class="shrink-0 text-muted">${course.hub.data.courseCode ?? "--"}</span> <span class="min-w-0 truncate">${getCourseName(course.hub.data.title)}</span>  ${course.latestLesson ? renderTemplate`<time class="ml-auto shrink-0 text-white/45"${addAttribute(formatMachineDate(course.lastTouched), "datetime")}> ${`last update ${formatDate(course.lastTouched)}`} </time>` : renderTemplate`<span class="ml-auto shrink-0 text-white/45">not started</span>`} </a> </li>`) : renderTemplate`<li class="text-sm text-white/50">No courses published yet.</li>`} </ol> </nav> </div>`;
}, "/home/crow/Documents/gudfitgt/src/components/CourseBoard.astro", undefined);

const $$Astro$2 = createAstro();
const $$List = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$2, $$props, $$slots);
  Astro2.self = $$List;
  const RULE = "text-faint";
  const HOVER = "hover:text-accent";
  const { type, hideWhenEmpty = false } = Astro2.props;
  const label = getSectionLabel(type);
  const rule = RULE;
  const hover = HOVER;
  const now = /* @__PURE__ */ new Date();
  const entries = (await getCollection(type)).filter((e) => {
    if (!isPublishedEntry(e, now)) return false;
    return isPrimarySectionEntry(e, type);
  });
  const sortedEntries = [...entries].sort(sortByNewest);
  const latestCount = type === "courses" ? 6 : 5;
  const latestEntries = sortedEntries.slice(0, latestCount);
  const hidden = hideWhenEmpty && latestEntries.length === 0;
  return renderTemplate`${maybeRenderHead()}<div${addAttribute(["flex-col text-white", hidden && "hidden"], "class:list")}> <div${addAttribute(["flex justify-between text-sm", rule], "class:list")}> <h4>${`// ${label}`}</h4> <a${addAttribute(`/${type}`, "href")}>view all</a> </div> <hr${addAttribute(rule, "class")}> <nav> <ol class="max-w-full my-2 space-y-1"> ${latestEntries.length > 0 ? latestEntries.map((entry) => renderTemplate`<li class="text-md"> <a${addAttribute(["space-x-2 flex w-fit", hover], "class:list")}${addAttribute(`/${type}/${entry.id}`, "href")}> <time${addAttribute(formatMachineDate(entry.data.date), "datetime")}> ${formatDate(entry.data.date)} </time> <p>${entry.data.title}</p> </a> </li>`) : renderTemplate`<li class="text-sm text-white/50">Nothing published yet.</li>`} </ol> </nav> </div>`;
}, "/home/crow/Documents/gudfitgt/src/components/List.astro", undefined);

const $$Astro$1 = createAstro();
const $$StudyLog = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$1, $$props, $$slots);
  Astro2.self = $$StudyLog;
  const { limit = 1 } = Astro2.props;
  const activity = await getRecentActivity(limit);
  return renderTemplate`${maybeRenderHead()}<div class="flex-col text-white"> <div class="flex justify-between text-sm text-faint"> <h4>// latest lecture</h4> <span class="text-white/40">new + revised</span> </div> <hr class="text-faint"> <nav> <ol class="max-w-full my-2 space-y-1"> ${activity.length > 0 ? activity.map(({ entry, course, touched, revised }) => renderTemplate`<li class="text-md"> <a class="flex gap-2 hover:text-accent"${addAttribute(`/courses/${entry.id}`, "href")}> <time class="shrink-0"${addAttribute(formatMachineDate(touched), "datetime")}> ${formatDate(touched)} </time> <span class="shrink-0 text-white/45">${course.hub.data.courseCode ?? ""}</span> <span class="min-w-0 truncate">${entry.data.title}</span> ${revised && renderTemplate`<span class="ml-auto shrink-0 text-muted text-sm">revised</span>`} </a> </li>`) : renderTemplate`<li class="text-sm text-white/50">No lectures published yet.</li>`} </ol> </nav> </div>`;
}, "/home/crow/Documents/gudfitgt/src/components/StudyLog.astro", undefined);

const magicCircle = new Proxy({"src":"/_astro/magic_circle.DiQhChvz.webp","width":1077,"height":1078,"format":"webp"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/home/crow/Documents/gudfitgt/src/assets/magic_circle.webp";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/home/crow/Documents/gudfitgt/src/assets/magic_circle.webp");
							return target[name];
						}
					});

const $$Latest = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<div class="max-h-full lg:overflow-hidden"> <div class="my-4"> <h3 class="text-white text-sm font-semibold tracking-wide">// study stream</h3> <hr class="border-white/15 my-1.5"> </div> <div class="space-y-3"> ${renderComponent($$result, "CourseBoard", $$CourseBoard, {})} ${renderComponent($$result, "StudyLog", $$StudyLog, {})} ${renderComponent($$result, "List", $$List, { "type": "projects" })} ${renderComponent($$result, "List", $$List, { "type": "blogs" })} ${renderComponent($$result, "List", $$List, { "type": "notes", "hideWhenEmpty": true })} ${renderComponent($$result, "Image", $$Image, { "src": magicCircle, "alt": "Magic circle.", "class": "hidden pointer-events-none lg:flex lg:justify-center lg:items-center w-full animate-spin-slow opacity-10 overflow-hidden" })} </div> </div>`;
}, "/home/crow/Documents/gudfitgt/src/components/Latest.astro", undefined);

const $$Navbar = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<nav class="flex-1 lg:basis-72 overflow-hidden lg:max-w-xs flex-shrink-0"> <ol class="flex flex-col space-y-2 font-bold tracking-wider text-white lg:mt-6"> <li> <a href="/courses" class="group block"> <div class="flex border-2 border-white/20 transition-all duration-200 group-hover:border-accent group-hover:bg-white/[0.02]"> ${renderComponent($$result, "Image", $$Image, { "src": coursesImage, "alt": "Course sigil.", "class": "sigil border-r-2 border-white/20 group-hover:border-accent w-12 lg:w-[78px] transition-colors" })} <h3 class="text-4xl px-2 self-center transition-colors group-hover:text-accent">COURSES</h3> </div> </a> </li> <li> <a href="/projects" class="group block"> <div class="flex border-2 border-white/20 transition-all duration-200 group-hover:border-accent group-hover:bg-white/[0.02]"> ${renderComponent($$result, "Image", $$Image, { "src": projectsImage, "alt": "Project sigil.", "class": "sigil border-r-2 border-white/20 group-hover:border-accent w-12 lg:w-[78px] transition-colors" })} <h3 class="text-4xl px-2 self-center transition-colors group-hover:text-accent">PROJECTS</h3> </div> </a> </li> <li> <a href="/blogs" class="group block"> <div class="flex border-2 border-white/20 transition-all duration-200 group-hover:border-accent group-hover:bg-white/[0.02]"> ${renderComponent($$result, "Image", $$Image, { "src": blogsImage, "alt": "Blog Sigil.", "class": "sigil border-r-2 border-white/20 group-hover:border-accent w-12 lg:w-[78px] transition-colors" })} <h3 class="text-4xl px-2 self-center transition-colors group-hover:text-accent">BLOGS</h3> </div> </a> </li> </ol> </nav>`;
}, "/home/crow/Documents/gudfitgt/src/components/Navbar.astro", undefined);

const rabbitImage = new Proxy({"src":"/_astro/rabbit.F3LABNf-.webp","width":498,"height":501,"format":"webp"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/home/crow/Documents/gudfitgt/src/assets/rabbit.webp";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/home/crow/Documents/gudfitgt/src/assets/rabbit.webp");
							return target[name];
						}
					});

const $$Profile = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<div class="flex flex-col items-center lg:w-auto lg:items-start"> <div class="flex justify-between items-end w-36 lg:w-64"> <h2 class="text-white text-sm">ラビット</h2> ${renderComponent($$result, "Image", $$Image, { "src": rabbitImage, "alt": "Image of a vectorized rabbit.", "class": "w-6 hover:animate-bounce" })} </div> <a class="flex" href="https://x.com/Guudfit" target="_blank"> ${renderComponent($$result, "Image", $$Image, { "src": mascotImage, "alt": "Gudfit mascot.", "class": "border-2 border-white/20 hover:border-white/40 transition-colors object-cover w-36 lg:w-64" })} </a> </div>`;
}, "/home/crow/Documents/gudfitgt/src/components/Profile.astro", undefined);

const researchImage = new Proxy({"src":"/_astro/research.CP__YdUn.webp","width":736,"height":1070,"format":"webp"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/home/crow/Documents/gudfitgt/src/assets/research.webp";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/home/crow/Documents/gudfitgt/src/assets/research.webp");
							return target[name];
						}
					});

const $$Research = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<div class="flex flex-1 text-white max-h-48 lg:max-h-full lg:pt-6"> <div class="border-2 border-white/20 flex bg-white/[0.01]"> <a class="flex flex-auto border-r-2 border-white/20" href="https://github.com/gudfit" target="_blank"> ${renderComponent($$result, "Image", $$Image, { "src": researchImage, "alt": "Image of a white haired character.", "class": "object-cover min-h-0 max-w-12 lg:max-w-24" })} </a> <div class="flex flex-col justify-between"> <div class="border-b-2 border-white/20 p-1.5"> <h3 class="font-bold text-[0.7rem] text-zinc-200">
TORPEDO: Topological ORder book Pattern Evolution Detection through
          Deep learning Optimization
</h3> </div> <p class="flex-1 p-1.5 overflow-hidden text-xs text-zinc-400">
In high-frequency trading, assets are typically traded in a limit order
        book on an electronic exchange. The limit order book contains buy and
        sell orders at different price levels. Agents execute trades by posting
        buy or sell limit orders at the desired price level, or by placing
        market orders in the order book that match the limit orders already in
        place. Agents may also cancel unfulfilled orders. The limit order book's
        dynamic evolution is complicated and non-linear due to the numerous
        market agents placing orders, many of whom use automated trading
        strategies. My research interest is to apply persistent homological
        analysis (and possibly generative models) to effectively capture the key
        characteristics and understand the complex dynamics of the limit order
        book. One reason I desire to employ this topological approach is that it
        can be useful in developing new strategies related to systematic risk
        detection and assessing the performance of automated trading systems...
</p> <!-- A filled bar competed with the abstract above it for attention. The
           button now reads as the foot of the card, and lights on hover. --> <a class="flex justify-center items-center border-t-2 border-white/20 p-2 tracking-wider font-bold text-center text-white/70 hover:text-accent hover:bg-white/[0.03] transition-colors" href="/pdfs/ResearchProposalDraft.pdf" target="_blank">
READ
</a> </div> </div> </div>`;
}, "/home/crow/Documents/gudfitgt/src/components/Research.astro", undefined);

const $$HeaderLayout = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<div class="flex flex-col space-y-2 mt-6 lg:flex-row lg:h-[280px] lg:space-x-2 lg:space-y-0"> ${renderSlot($$result, $$slots["default"])} </div>`;
}, "/home/crow/Documents/gudfitgt/src/layouts/HeaderLayout.astro", undefined);

const $$Astro = createAstro();
const $$HomeLayout = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$HomeLayout;
  return renderTemplate`<html lang="en"> <head><meta charset="UTF-8"><meta name="viewport" content="width=device-width"><meta name="description" content="Gudfit's study blog: maths and physics lecture notes, written up class by class."><meta name="generator"${addAttribute(Astro2.generator, "content")}><link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png"><link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png"><link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png"><link rel="manifest" href="/site.webmanifest"><title>Gudfit</title>${renderHead()}</head> <body> <div class="h-full font-mono mx-10 flex flex-col text-white"> ${renderSlot($$result, $$slots["default"])} </div> </body></html>`;
}, "/home/crow/Documents/gudfitgt/src/layouts/HomeLayout.astro", undefined);

const $$Index = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "HomeLayout", $$HomeLayout, {}, { "default": ($$result2) => renderTemplate` ${renderComponent($$result2, "HeaderLayout", $$HeaderLayout, {}, { "default": ($$result3) => renderTemplate` ${renderComponent($$result3, "Profile", $$Profile, {})} ${renderComponent($$result3, "About", $$About, {})} ${renderComponent($$result3, "Navbar", $$Navbar, {})} ${renderComponent($$result3, "Research", $$Research, {})} ` })} ${renderComponent($$result2, "Latest", $$Latest, {})} ` })}`;
}, "/home/crow/Documents/gudfitgt/src/pages/index.astro", undefined);

const $$file = "/home/crow/Documents/gudfitgt/src/pages/index.astro";
const $$url = "";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
	__proto__: null,
	default: $$Index,
	file: $$file,
	url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };

const blogsImage = new Proxy({"src":"/_astro/blogs.D7gxgljQ.webp","width":500,"height":500,"format":"webp"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/home/crow/Documents/gudfitgt/src/assets/blogs.webp";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/home/crow/Documents/gudfitgt/src/assets/blogs.webp");
							return target[name];
						}
					});

export { blogsImage as b };

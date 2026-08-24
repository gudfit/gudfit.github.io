const coursesImage = new Proxy({"src":"/_astro/projects.BmE-dUIE.webp","width":500,"height":500,"format":"webp"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/home/crow/Documents/gudfitgt/src/assets/projects.webp";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/home/crow/Documents/gudfitgt/src/assets/projects.webp");
							return target[name];
						}
					});

export { coursesImage as c };

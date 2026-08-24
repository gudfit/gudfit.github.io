const projectsImage = new Proxy({"src":"/_astro/notes.D09dA_zO.webp","width":500,"height":500,"format":"webp"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/home/crow/Documents/gudfitgt/src/assets/notes.webp";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("/home/crow/Documents/gudfitgt/src/assets/notes.webp");
							return target[name];
						}
					});

export { projectsImage as p };

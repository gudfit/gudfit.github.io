import { F as Fragment, _ as __astro_tag_component__, y as createVNode } from './astro/server_Cvp5x7ZJ.mjs';

const frontmatter = {
  "title": "MA01: Introduction to University Mathematics (Proofs)",
  "date": "2026-08-04T00:00:00.000Z",
  "description": "A blend of introduction to mathematical logic throguh the lens of introductory programming. Most schools either split these two subjects into separate courses or, when combined, don't go deep enough into either. This course aims to remedy that by giving you a solid grounding in both; one that can serve you equally well in mathematics, computer science, or physics.",
  "tags": ["Y1A", "Math"],
  "courseCode": "MA0 1",
  "term": "Spring 2026",
  "meetingPattern": "Mon / Wed Lecture + Fri Recitation",
  "overview": {
    "title": "Course overview",
    "text": "An introduction to mathematical thinking. We work through logic, set theory, functions, and use these to construct the number systems in turn, ending with the real numbers as Dedekind cuts. MA02 rebuilds the reals from Cauchy sequences and goes on to analysis proper."
  },
  "resources": [{
    "kind": "Main Reference",
    "label": "Tao's Analysis, Volume I",
    "url": "https://www.math.unm.edu/~crisp/courses/math401/tao.pdf"
  }, {
    "kind": "Lean",
    "label": "Just incase my lean problems are too jaggered, you can in turn learn lean here",
    "url": "https://adam.math.hhu.de/#/g/leanprover-community/nng4/world/Tutorial/level/0"
  }]
};
function getHeadings() {
  return [];
}
function _createMdxContent(props) {
  return createVNode(Fragment, {});
}
function MDXContent(props = {}) {
  const {wrapper: MDXLayout} = props.components || ({});
  return MDXLayout ? createVNode(MDXLayout, {
    ...props,
    children: createVNode(_createMdxContent, {
      ...props
    })
  }) : _createMdxContent();
}

const url = "src/data/markdown/courses/analysis-I.mdx";
const file = "/home/crow/Documents/gudfitgt/src/data/markdown/courses/analysis-I.mdx";
const Content = (props = {}) => MDXContent({
  ...props,
  components: { Fragment: Fragment, ...props.components, },
});
Content[Symbol.for('mdx-component')] = true;
Content[Symbol.for('astro.needsHeadRendering')] = !Boolean(frontmatter.layout);
Content.moduleId = "/home/crow/Documents/gudfitgt/src/data/markdown/courses/analysis-I.mdx";
__astro_tag_component__(Content, 'astro:jsx');

export { Content, Content as default, file, frontmatter, getHeadings, url };

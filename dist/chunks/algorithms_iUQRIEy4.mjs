import { F as Fragment, _ as __astro_tag_component__, y as createVNode } from './astro/server_Cvp5x7ZJ.mjs';

const frontmatter = {
  "title": "MA02: Introduction to Algorithms and Numerical Analysis",
  "date": "2026-08-24T00:00:00.000Z",
  "description": "",
  "tags": ["Y1A", "Math"],
  "courseCode": "MA0 2",
  "term": "Spring 2026",
  "meetingPattern": "Mon / Wed Lecture + Fri Recitation",
  "overview": {
    "title": "Course overview",
    "text": "This is an algorithms class where we use mathematical concepts to study techniques like interpolation and solving linear systems, while also exploring numerical computation, data structures, floating-point representation, and algorithm stability."
  }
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

const url = "src/data/markdown/courses/algorithms.mdx";
const file = "/home/crow/Documents/gudfitgt/src/data/markdown/courses/algorithms.mdx";
const Content = (props = {}) => MDXContent({
  ...props,
  components: { Fragment: Fragment, ...props.components, },
});
Content[Symbol.for('mdx-component')] = true;
Content[Symbol.for('astro.needsHeadRendering')] = !Boolean(frontmatter.layout);
Content.moduleId = "/home/crow/Documents/gudfitgt/src/data/markdown/courses/algorithms.mdx";
__astro_tag_component__(Content, 'astro:jsx');

export { Content, Content as default, file, frontmatter, getHeadings, url };

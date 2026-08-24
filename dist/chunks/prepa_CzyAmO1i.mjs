import { F as Fragment, _ as __astro_tag_component__, y as createVNode } from './astro/server_Cvp5x7ZJ.mjs';

const frontmatter = {
  "title": "MA00: Math Prepa for University",
  "date": "2026-08-04T00:00:00.000Z",
  "description": "Revision of required math topics you should know.",
  "tags": ["Y1A", "Math"],
  "courseCode": "MA0 0",
  "term": "Spring 2026",
  "meetingPattern": "Tue / Thur Lecture + Sat Recitation",
  "overview": {
    "title": "Course overview",
    "text": "Basically just the alevel math specification"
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

const url = "src/data/markdown/courses/prepa.mdx";
const file = "/home/crow/Documents/gudfitgt/src/data/markdown/courses/prepa.mdx";
const Content = (props = {}) => MDXContent({
  ...props,
  components: { Fragment: Fragment, ...props.components, },
});
Content[Symbol.for('mdx-component')] = true;
Content[Symbol.for('astro.needsHeadRendering')] = !Boolean(frontmatter.layout);
Content.moduleId = "/home/crow/Documents/gudfitgt/src/data/markdown/courses/prepa.mdx";
__astro_tag_component__(Content, 'astro:jsx');

export { Content, Content as default, file, frontmatter, getHeadings, url };

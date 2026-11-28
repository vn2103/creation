import React from 'react'
import Markdown, { defaultUrlTransform } from 'react-markdown'
import remarkMath from 'remark-math'
import rehypeKatex from 'rehype-katex'
import 'katex/dist/katex.min.css'
import { publicPath } from './publicPath'

const text = value => ({ type:'text', value })
const element = (tagName, properties, children) => ({ type:'element', tagName, properties, children })
function headingText(node) {
  if (node.type === 'text') return node.value
  if (node.tagName === 'img') return node.properties.alt || ''
  return (node.children || []).map(headingText).join('')
}

function articleContents() {
  return tree => {
    const headings = tree.children.filter(node => node.type === 'element' && node.tagName === 'h2')
    if (!headings.length) return
    const links = headings.map((heading, index) => {
      const id = `section-${index+1}`
      heading.properties.id = id
      return element('a', {href:`#${id}`}, [text(headingText(heading))])
    })
    tree.children.unshift(element('nav', {ariaLabel:'Contents', className:['toc']}, [
      element('p', {className:['kicker']}, [text('Contents')]),
      ...links,
    ]))
  }
}

export default function TechnicalMarkdown({ children, contents = false }) {
  return <Markdown
    urlTransform={url => publicPath(defaultUrlTransform(url))}
    remarkPlugins={[remarkMath]}
    rehypePlugins={contents ? [articleContents, rehypeKatex] : [rehypeKatex]}
    components={{img:({node, ...props}) => <img {...props} loading="lazy" />}}
  >{children}</Markdown>
}

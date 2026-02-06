export const sampleMarkdown = `# Welcome to Markdown Previewer! 🎉

## What is Markdown?

Markdown is a **lightweight markup language** that you can use to add formatting elements to plaintext text documents.

---

## Text Formatting

You can make text **bold**, *italic*, or ***both***.

You can also use ~~strikethrough~~.

---

## Lists

### Unordered List
- First item
- Second item
- Third item
  - Nested item
  - Another nested item

### Ordered List
1. First item
2. Second item
3. Third item

---

## Links and Images

[Visit OpenAI](https://www.openai.com)

![Placeholder Image](https://via.placeholder.com/600x200?text=Markdown+Preview)

---

## Code

### Inline Code
Here is some \`inline code\` example.

### Code Block

\`\`\`javascript
function greet(name) {
  console.log(\`Hello, \${name}!\`);
}

greet('World');
\`\`\`

\`\`\`python
def fibonacci(n):
    if n <= 1:
        return n
    return fibonacci(n-1) + fibonacci(n-2)

print(fibonacci(10))
\`\`\`

---

## Blockquotes

> "The best way to predict the future is to invent it."
> 
> — Alan Kay

---

## Tables

| Feature | Supported | Notes |
|---------|-----------|-------|
| Headers | ✅ | H1 to H6 |
| Lists | ✅ | Ordered & Unordered |
| Code | ✅ | Inline & Blocks |
| Tables | ✅ | Full support |
| Images | ✅ | Inline images |

---

## Horizontal Rule

---

## Task List

- [x] Create editor
- [x] Add live preview
- [x] Style with Tailwind
- [ ] Add more features

---

## HTML Support

You can also use <mark>HTML tags</mark> in Markdown!

<div style="background: linear-gradient(to right, #667eea, #764ba2); padding: 20px; border-radius: 8px; color: white; text-align: center;">
  <h3>Custom HTML Block</h3>
  <p>Markdown supports inline HTML!</p>
</div>

---

**Happy Markdown Writing! ✨**
`;
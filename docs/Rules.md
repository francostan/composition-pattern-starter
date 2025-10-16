# Vercel Web Interface Guidelines

## Quick Reference

### Interactions
- Keyboard navigation everywhere
- Hit targets ≥44px mobile, ≥24px desktop
- Input font-size ≥16px (prevents iOS zoom)
- Links use `<a>` tags, not buttons

### Forms
- Enter submits text inputs
- Cmd/Ctrl+Enter submits textareas
- Never block paste
- Validate on blur, not keypress

### Performance
- React Compiler enabled (no manual memoization needed)
- Optimize images (set width/height)
- Virtualize large lists

### Accessibility
- Semantic HTML first
- Every interactive element has accessible name
- Focus visible with :focus-visible
- Color not the only indicator

See https://vercel.com/design/guidelines for full guidelines.

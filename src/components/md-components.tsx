import type { Components } from "react-markdown";

// Open links to other sites in a new tab; keep in-page links (/#work) in place.
export const mdComponents: Components = {
  a: ({ href, children, node: _node, ...props }) => {
    const isExternal = !!href && /^https?:\/\//.test(href);
    return (
      <a
        href={href}
        {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...props}
      >
        {children}
      </a>
    );
  },
};

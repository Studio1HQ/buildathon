/** Facts for search engines and AI assistants (schema.org), as a script that no browser runs. */
export const Ld = ({ of }: { of: object }) => <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(of).replace(/</g, "\\u003c") }} />;

/**
 * Renders one or more schema.org graphs. Kept as a server component so the
 * JSON is present in the initial HTML for crawlers.
 */
export function JsonLd({ schema }: { schema: object | object[] }) {
  const graphs = Array.isArray(schema) ? schema : [schema];

  return (
    <>
      {graphs.map((graph, i) => (
        <script
          key={i}
          type="application/ld+json"
          // Schema objects are authored in this repo, never user input.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
        />
      ))}
    </>
  );
}

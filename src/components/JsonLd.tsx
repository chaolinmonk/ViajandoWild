interface Props {
  data: Record<string, unknown>;
}

/** Renderiza datos estructurados JSON-LD válidos para buscadores. */
export default function JsonLd({ data }: Props) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

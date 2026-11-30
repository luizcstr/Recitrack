export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // conteúdo gerado a partir da configuração local; "<" escapado por segurança
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

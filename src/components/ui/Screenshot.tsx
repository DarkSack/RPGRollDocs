import sizes from "virtual:capturas";

/**
 * Captura del juego con pie de foto.
 *
 * Las imágenes viven en `public/capturas/<addon>/` y se piden por ruta
 * absoluta. Si el archivo aún no existe, la imagen se oculta y queda el pie
 * con un marco discreto, para no mostrar el icono de imagen rota.
 *
 * `width` y `height` reservan el hueco antes de la descarga: sin ellos, cada
 * captura que carga empuja el contenido y un enlace a una sección
 * (`/structures#archivos`) acaba en otro sitio.
 */
export function Screenshot({ src, alt, caption }: { src: string; alt: string; caption?: string }) {
  const [width, height] = sizes[src] ?? [];

  return (
    <figure className="my-6 max-w-3xl">
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        className="block h-auto w-full rounded-sm border"
        style={{ borderColor: "var(--line-strong)", backgroundColor: "var(--ruby-soft)" }}
        onError={(e) => {
          e.currentTarget.style.display = "none";
        }}
      />
      {caption && (
        <figcaption className="mt-2 text-[13px] leading-snug" style={{ color: "var(--text-dim)" }}>
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

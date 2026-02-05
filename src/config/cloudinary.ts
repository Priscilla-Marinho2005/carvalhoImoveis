/**
 * URLs das imagens no Cloudinary.
 * Configure VITE_CLOUDINARY_CLOUD_NAME no .env (veja docs/CLOUDINARY.md).
 * Se não estiver configurado, retorna path vazio e o código deve usar fallback local.
 */
const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME as string | undefined;
const baseUrl = cloudName
    ? `https://res.cloudinary.com/${cloudName}/image/upload`
    : "";

/**
 * Gera a URL pública de uma imagem no Cloudinary.
 * @param path - Caminho no Cloudinary (ex.: "newpalace/hero/empreendimentoBrisaDosNobres.jpg")
 * @param options - Opcional: width para redimensionar, f_auto e q_auto aplicados
 */
export function getCloudinaryUrl(
    path: string,
    options?: { width?: number }
): string {
    if (!baseUrl || !path) return "";
    const cleanPath = path.replace(/^\//, "");
    if (options?.width) {
        return `${baseUrl}/w_${options.width},f_auto,q_auto/${cleanPath}`;
    }
    return `${baseUrl}/f_auto,q_auto/${cleanPath}`;
}

/** Retorna true se o Cloudinary está configurado (para fallback local se necessário). */
export function isCloudinaryConfigured(): boolean {
    return Boolean(cloudName);
}

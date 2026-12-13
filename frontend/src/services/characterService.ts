
export interface Character {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  imageUrl: string | null;
  imageAlt: string | null;
}

export interface CharacterPage {
  content: Character[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
}

export interface CharacterDetail extends Character {
  personality: string | null;
  creationDate: string | null;
  firstAppearanceDate: string | null;
  imageCredit: string | null;
  imageSourceUrl: string | null;
  appearances: Array<{
    date: string | null;
    description: string | null;
    firstAppearance: boolean;
  }>;
  curiosities: Array<{
    title: string;
    content: string;
  }>;
  sources: Array<{
    title: string;
    url: string;
    type: string | null;
  }>;
}

let apiBaseUrl =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8080/api/v1";

while (apiBaseUrl.endsWith("/")) {
  apiBaseUrl = apiBaseUrl.slice(0, -1);
}

const API_BASE_URL = apiBaseUrl;

/**
 * Resolve o endereço das imagens.
 * Imagens locais são servidas pelo Vite (frontend/public).
 * URLs externas permanecem inalteradas.
 */
function resolveImageUrl(imageUrl: string | null): string | null {
  if (!imageUrl) return null;

  if (
    imageUrl.startsWith("http://") ||
    imageUrl.startsWith("https://") ||
    imageUrl.startsWith("//") ||
    imageUrl.startsWith("data:") ||
    imageUrl.startsWith("blob:")
  ) {
    return imageUrl;
  }

  return imageUrl.startsWith("/") ? imageUrl : `/${imageUrl}`;
}

function withResolvedImage<T extends { imageUrl: string | null }>(
  item: T
): T {
  return {
    ...item,
    imageUrl: resolveImageUrl(item.imageUrl),
  };
}

async function request<T>(path: string): Promise<T> {
  let response: Response;

  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      headers: {
        Accept: "application/json",
      },
    });
  } catch {
    throw new Error(
      "Não foi possível conectar à API. Verifique se o backend está em execução."
    );
  }

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error("O personagem solicitado não foi encontrado.");
    }

    throw new Error(
      `A API retornou um erro (${response.status}). Tente novamente mais tarde.`
    );
  }

  return response.json() as Promise<T>;
}

export async function getCharacters(
  page = 0,
  size = 12
): Promise<CharacterPage> {
  const result = await request<CharacterPage>(
    `/characters?page=${page}&size=${size}`
  );

  return {
    ...result,
    content: result.content.map(withResolvedImage),
  };
}

export async function searchCharacters(
  name: string
): Promise<Character[]> {
  const query = new URLSearchParams({ name });

  const result = await request<Character[]>(
    `/characters/search?${query.toString()}`
  );

  return result.map(withResolvedImage);
}

export async function getCharacterBySlug(
  slug: string
): Promise<CharacterDetail> {
  const result = await request<CharacterDetail>(
    `/characters/${encodeURIComponent(slug)}`
  );

  return withResolvedImage(result);
}

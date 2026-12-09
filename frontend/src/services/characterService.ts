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
  curiosities: Array<{ title: string; content: string }>;
  sources: Array<{ title: string; url: string; type: string | null }>;
}

const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8080/api/v1"
).replace(/\/+$/, "");

async function request<T>(path: string): Promise<T> {
  let response: Response;

  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      headers: { Accept: "application/json" },
    });
  } catch {
    throw new Error("Não foi possível conectar à API. Verifique se o backend está em execução.");
  }

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error("O personagem solicitado não foi encontrado.");
    }
    throw new Error(`A API retornou um erro (${response.status}). Tente novamente mais tarde.`);
  }

  return response.json() as Promise<T>;
}

export function getCharacters(page = 0, size = 12): Promise<CharacterPage> {
  return request<CharacterPage>(`/characters?page=${page}&size=${size}`);
}

export function searchCharacters(name: string): Promise<Character[]> {
  const query = new URLSearchParams({ name });
  return request<Character[]>(`/characters/search?${query.toString()}`);
}

export function getCharacterBySlug(slug: string): Promise<CharacterDetail> {
  return request<CharacterDetail>(`/characters/${encodeURIComponent(slug)}`);
}

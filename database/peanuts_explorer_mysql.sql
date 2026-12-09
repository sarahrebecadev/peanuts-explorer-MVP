
USE peanuts_explorer;

-- ============================================================
-- 1. PERSONAGENS
-- ============================================================

INSERT INTO characters (
    name, slug, description, personality, creation_date
)
VALUES
(
    'Snoopy',
    'snoopy',
    'Snoopy é um cão da raça beagle e um dos personagens centrais de Peanuts. É conhecido por sua imaginação extraordinária, suas aventuras e suas diferentes identidades imaginárias, como Joe Cool e o Ás da Aviação da Primeira Guerra Mundial.',
    'Criativo, imaginativo, independente, divertido e confiante. Gosta de escrever, imaginar aventuras, descansar em sua casinha e passar tempo com seus amigos.',
    NULL
),
(
    'Woodstock',
    'woodstock',
    'Woodstock é um pequeno pássaro amarelo e grande amigo de Snoopy. Apesar de seu tamanho, participa de diversas aventuras e acompanha Snoopy em atividades como as excursões dos Escoteiros Beagle.',
    'Leal, companheiro, aventureiro e descontraído. Possui uma comunicação própria por meio de seus pequenos chilreios, compreendida especialmente por Snoopy.',
    NULL
),
(
    'Charlie Brown',
    'charlie-brown',
    'Charlie Brown é um dos personagens principais de Peanuts. Conhecido por sua camisa amarela com estampa em zigue-zague, é o dono de Snoopy e frequentemente enfrenta situações desafiadoras em sua rotina.',
    'Bondoso, leal, paciente, determinado e sensível. Mesmo diante de dificuldades e frustrações, continua tentando e demonstra preocupação com seus amigos.',
    NULL
)
ON DUPLICATE KEY UPDATE
    name = VALUES(name),
    description = VALUES(description),
    personality = VALUES(personality);

-- ============================================================
-- 2. APARIÇÕES
-- ============================================================

-- Charlie Brown: primeira tira de Peanuts.
INSERT INTO appearances (
    character_id, appearance_date, description, is_first_appearance
)
SELECT
    c.id,
    '1950-10-02',
    'Primeira aparição de Charlie Brown na tira de quadrinhos Peanuts, publicada em 2 de outubro de 1950.',
    TRUE
FROM characters c
WHERE c.slug = 'charlie-brown'
AND NOT EXISTS (
    SELECT 1
    FROM appearances a
    WHERE a.character_id = c.id
      AND a.appearance_date = '1950-10-02'
      AND a.is_first_appearance = TRUE
);

-- Snoopy: primeira aparição.
INSERT INTO appearances (
    character_id, appearance_date, description, is_first_appearance
)
SELECT
    c.id,
    '1950-10-04',
    'Primeira aparição de Snoopy nas tiras de Peanuts, dois dias após a estreia da série.',
    TRUE
FROM characters c
WHERE c.slug = 'snoopy'
AND NOT EXISTS (
    SELECT 1
    FROM appearances a
    WHERE a.character_id = c.id
      AND a.appearance_date = '1950-10-04'
      AND a.is_first_appearance = TRUE
);

-- Woodstock: aparição inicial sem data exata confirmada.
INSERT INTO appearances (
    character_id, appearance_date, description, is_first_appearance
)
SELECT
    c.id,
    NULL,
    'O pequeno pássaro apareceu inicialmente nas tiras em 1967, antes de receber seu nome oficial. O dia exato dessa aparição inicial não foi confirmado nesta referência.',
    TRUE
FROM characters c
WHERE c.slug = 'woodstock'
AND NOT EXISTS (
    SELECT 1
    FROM appearances a
    WHERE a.character_id = c.id
      AND a.appearance_date IS NULL
      AND a.is_first_appearance = TRUE
);

-- Woodstock: recebeu seu nome em 22 de junho de 1970.
INSERT INTO appearances (
    character_id, appearance_date, description, is_first_appearance
)
SELECT
    c.id,
    '1970-06-22',
    'Data associada ao nome Woodstock, inspirado no festival de música realizado em 1969. Não representa sua primeira aparição sem nome.',
    FALSE
FROM characters c
WHERE c.slug = 'woodstock'
AND NOT EXISTS (
    SELECT 1
    FROM appearances a
    WHERE a.character_id = c.id
      AND a.appearance_date = '1970-06-22'
      AND a.is_first_appearance = FALSE
);

-- ============================================================
-- 3. CURIOSIDADES
-- ============================================================

-- Snoopy
INSERT INTO curiosities (character_id, title, content)
SELECT c.id, dados.title, dados.content
FROM characters c
CROSS JOIN (
    SELECT
        'Suas muitas identidades' AS title,
        'Snoopy utiliza sua imaginação para assumir diferentes identidades, entre elas Joe Cool, o Ás da Aviação e o Escritor Famoso.' AS content
    UNION ALL
    SELECT
        'Um escritor dedicado',
        'Snoopy frequentemente aparece tentando escrever seu grande romance em uma máquina de escrever sobre sua casinha.'
    UNION ALL
    SELECT
        'Um beagle cheio de imaginação',
        'Ao longo da série, Snoopy evoluiu de um cão representado de maneira mais realista para um personagem com pensamentos e comportamentos cada vez mais humanos.'
) dados
WHERE c.slug = 'snoopy'
AND NOT EXISTS (
    SELECT 1 FROM curiosities x
    WHERE x.character_id = c.id
      AND x.title = dados.title
);

-- Woodstock
INSERT INTO curiosities (character_id, title, content)
SELECT c.id, dados.title, dados.content
FROM characters c
CROSS JOIN (
    SELECT
        'O amigo de Snoopy' AS title,
        'Woodstock é um dos melhores amigos de Snoopy e costuma acompanhá-lo em suas aventuras.' AS content
    UNION ALL
    SELECT
        'Uma comunicação especial',
        'Woodstock se comunica principalmente por pequenos chilreios, que Snoopy consegue compreender.'
    UNION ALL
    SELECT
        'Companheiro dos Escoteiros Beagle',
        'Woodstock participa das aventuras dos Escoteiros Beagle e atua como braço direito de Snoopy nessas atividades.'
) dados
WHERE c.slug = 'woodstock'
AND NOT EXISTS (
    SELECT 1 FROM curiosities x
    WHERE x.character_id = c.id
      AND x.title = dados.title
);

-- Charlie Brown
INSERT INTO curiosities (character_id, title, content)
SELECT c.id, dados.title, dados.content
FROM characters c
CROSS JOIN (
    SELECT
        'O personagem da primeira tira' AS title,
        'Charlie Brown apareceu na primeira tira de Peanuts, publicada em 2 de outubro de 1950.' AS content
    UNION ALL
    SELECT
        'Sua camisa característica',
        'A camisa amarela com estampa em zigue-zague, uma de suas marcas registradas, apareceu pela primeira vez em 21 de dezembro de 1950.'
    UNION ALL
    SELECT
        'Um treinador persistente',
        'Charlie Brown é o responsável por sua equipe de beisebol e continua tentando melhorar seu desempenho, mesmo diante de muitos resultados frustrantes.'
) dados
WHERE c.slug = 'charlie-brown'
AND NOT EXISTS (
    SELECT 1 FROM curiosities x
    WHERE x.character_id = c.id
      AND x.title = dados.title
);

-- ============================================================
-- 4. FONTES DE PESQUISA
-- ============================================================

INSERT INTO sources (title, url, source_type)
SELECT dados.title, dados.url, dados.source_type
FROM (
    SELECT
        'Peanuts Official - Snoopy' AS title,
        'https://www.peanuts.com/about/snoopy' AS url,
        'Biografia oficial' AS source_type
    UNION ALL
    SELECT
        'Peanuts Official - Woodstock',
        'https://www.peanuts.com/about/woodstock',
        'Biografia oficial'
    UNION ALL
    SELECT
        'Peanuts Official - Charlie Brown',
        'https://www.peanuts.com/about/charlie-brown',
        'Biografia oficial'
    UNION ALL
    SELECT
        'Charles M. Schulz Museum - Perguntas frequentes',
        'https://schulzmuseum.org/about-schulz/frequently-asked-questions/',
        'Museu e pesquisa histórica'
    UNION ALL
    SELECT
        'Charles M. Schulz Museum - Linha do tempo',
        'https://schulzmuseum.org/timeline/',
        'Museu e pesquisa histórica'
) dados
WHERE NOT EXISTS (
    SELECT 1
    FROM sources s
    WHERE s.url = dados.url
);

-- ============================================================
-- 5. RELACIONAMENTO ENTRE PERSONAGENS E FONTES
-- ============================================================

-- Snoopy
INSERT INTO character_sources (character_id, source_id)
SELECT c.id, s.id
FROM characters c
JOIN sources s
    ON s.url IN (
        'https://www.peanuts.com/about/snoopy',
        'https://schulzmuseum.org/about-schulz/frequently-asked-questions/',
        'https://schulzmuseum.org/timeline/'
    )
WHERE c.slug = 'snoopy'
AND NOT EXISTS (
    SELECT 1
    FROM character_sources cs
    WHERE cs.character_id = c.id
      AND cs.source_id = s.id
);

-- Woodstock
INSERT INTO character_sources (character_id, source_id)
SELECT c.id, s.id
FROM characters c
JOIN sources s
    ON s.url IN (
        'https://www.peanuts.com/about/woodstock',
        'https://schulzmuseum.org/timeline/'
    )
WHERE c.slug = 'woodstock'
AND NOT EXISTS (
    SELECT 1
    FROM character_sources cs
    WHERE cs.character_id = c.id
      AND cs.source_id = s.id
);

-- Charlie Brown
INSERT INTO character_sources (character_id, source_id)
SELECT c.id, s.id
FROM characters c
JOIN sources s
    ON s.url IN (
        'https://www.peanuts.com/about/charlie-brown',
        'https://schulzmuseum.org/about-schulz/frequently-asked-questions/',
        'https://schulzmuseum.org/timeline/'
    )
WHERE c.slug = 'charlie-brown'
AND NOT EXISTS (
    SELECT 1
    FROM character_sources cs
    WHERE cs.character_id = c.id
      AND cs.source_id = s.id
);

-- ============================================================
-- 6. CONFERÊNCIA DOS CADASTROS
-- ============================================================

SELECT
    c.id,
    c.name,
    c.slug,
    c.creation_date,
    COUNT(DISTINCT a.id) AS total_appearances,
    COUNT(DISTINCT cu.id) AS total_curiosities,
    COUNT(DISTINCT cs.source_id) AS total_sources
FROM characters c
LEFT JOIN appearances a ON a.character_id = c.id
LEFT JOIN curiosities cu ON cu.character_id = c.id
LEFT JOIN character_sources cs ON cs.character_id = c.id
WHERE c.slug IN ('snoopy', 'woodstock', 'charlie-brown')
GROUP BY c.id, c.name, c.slug, c.creation_date
ORDER BY c.id;
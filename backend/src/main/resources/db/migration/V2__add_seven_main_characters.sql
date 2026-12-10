-- Adiciona os sete personagens principais restantes ao catálogo inicial.
-- Não altera a estrutura existente nem modifica os registros já cadastrados.

INSERT INTO characters (name, slug, description, personality)
SELECT novos.name, novos.slug, novos.description, novos.personality
FROM (
    SELECT
        'Lucy van Pelt' AS name,
        'lucy-van-pelt' AS slug,
        'Lucy van Pelt é uma das personagens centrais de Peanuts. É conhecida por sua personalidade forte, suas opiniões diretas e por administrar uma pequena banca de aconselhamento.' AS description,
        'Direta, determinada, opinativa e confiante. Costuma assumir a liderança e expressar suas opiniões sem rodeios.' AS personality
    UNION ALL
    SELECT
        'Linus van Pelt',
        'linus-van-pelt',
        'Linus van Pelt é o irmão mais novo de Lucy e um dos amigos próximos de Charlie Brown. É conhecido por carregar seu cobertor de segurança e por suas reflexões filosóficas.',
        'Inteligente, reflexivo, gentil e sensível. Demonstra maturidade em suas conversas, embora mantenha forte apego ao seu cobertor.'
    UNION ALL
    SELECT
        'Sally Brown',
        'sally-brown',
        'Sally Brown é a irmã mais nova de Charlie Brown. É conhecida por sua maneira particular de interpretar situações e por seu carinho por Linus.',
        'Espontânea, imaginativa, expressiva e afetuosa. Frequentemente apresenta interpretações próprias sobre a escola e o cotidiano.'
    UNION ALL
    SELECT
        'Schroeder',
        'schroeder',
        'Schroeder é um personagem de Peanuts apaixonado por música clássica e especialmente por Ludwig van Beethoven. Costuma tocar piano em seu pequeno instrumento.',
        'Concentrado, dedicado, apaixonado por música e reservado. Valoriza a música clássica e demonstra grande admiração por Beethoven.'
    UNION ALL
    SELECT
        'Peppermint Patty',
        'peppermint-patty',
        'Peppermint Patty é uma amiga de Charlie Brown e líder de um time de beisebol. É conhecida por seu jeito esportivo e por chamar Charlie Brown de Chuck.',
        'Esportiva, confiante, espontânea e determinada. Tem espírito de liderança e costuma agir com naturalidade.'
    UNION ALL
    SELECT
        'Marcie',
        'marcie',
        'Marcie é amiga próxima de Peppermint Patty e costuma acompanhá-la em suas aventuras. Geralmente chama Peppermint Patty de senhorita.',
        'Inteligente, educada, observadora e tranquila. Tem uma maneira ponderada de se expressar e grande consideração por suas amizades.'
    UNION ALL
    SELECT
        'Franklin',
        'franklin',
        'Franklin é um dos amigos de Charlie Brown em Peanuts. Conheceu Charlie Brown na praia e, com o tempo, passou a fazer parte do grupo de amigos.',
        'Amigável, tranquilo, sensato e cooperativo. Valoriza a amizade e costuma oferecer uma perspectiva equilibrada nas conversas.'
) AS novos
WHERE NOT EXISTS (
    SELECT 1
    FROM characters existentes
    WHERE existentes.slug = novos.slug
);

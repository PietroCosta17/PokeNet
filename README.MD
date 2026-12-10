Documentação completa de Requisitos no README.md (RFs, RNFs e

Regras de Negócio):

Requisitos Funcionais:
● RF01: O sistema deve disponibilizar a visualização de todos os Pokémon cadastrados na
API em formato de cards.
● RF 02: O sistema deve mostrar uma foto de cada Pokémon.
● RF 03: O sistema deve exibir informações como nome, número, tipo e habilidades dos
Pokémon.
● RF 04: O sistema deve consultar os dados dos Pokémon por meio de uma API.
● RF 05: O sistema deve permitir filtrar os Pokémon de acordo com seu tipo (fada,
psíquico, elétrico e fantasma).

Requisitos Não Funcionais:
● RNF 01: O sistema deve apresentar uma interface simples e fácil de utilizar.
● RNF 02: O sistema deve funcionar em computadores e dispositivos móveis.
● RNF 03: O sistema deve apresentar boa organização visual.
● RNF 04: O código deve ser organizado e seguir o padrão MVC.
● RNF 05: O sistema deve utilizar uma API externa para obter as informações dos
Pokémon.

Regras de Negócios:
● RN 01: Cada Pokémon deve possuir um número de identificação na Pokédex.
● RN 02: O sistema deve apresentar somente informações retornadas pela API.
● RN 03: Cada Pokémon deve apresentar suas próprias informações, sem misturar dados
de outros Pokémon.
● RN 04: Os detalhes exibidos devem corresponder ao Pokémon selecionado.
● RN 05: As informações dos Pokémons devem ser exibidas em cartas.




estrutura do site (wireframe):

figma: https://www.figma.com/make/DMqADAzO6cYDJhuFEGWlI7/Wireframe-Visual-Edit%C3%A1vel?t=Qeukwrf33hTBuaFG-0


1. Topo e Menu
Logo / Nome do Portal: PokéNet
Links de Navegação: Início | Equipe

2. Área de Boas-Vindas (Banner Principal)
Título Principal: Encontre seus pokémons favoritos
Subtítulo / Texto: Um portal interativo desenvolvido no Curso Técnico em Desenvolvimento
de Sistemas do SENAI. Aqui unimos design web e consumo de dados em tempo real para
transformar personagens da série japonesa em cartas colecionáveis digitais.
Botão: Escolher Elemento
Botão: Conhecer a equipe

3. Sobre o Projeto e a PokéAPI
Título da Seção: Como o Portal Funciona
Texto Introdutório: O objetivo deste site é levantar informações dinâmicas e colocar em
prática as tecnologias aprendidas em sala de aula, desde a estruturação das páginas até o
versionamento em equipe no GitHub.
Bloco — A PokéAPI: Todos os dados exibidos nas cartas — como imagens oficiais, tipos,
altura, peso e atributos — são buscados automaticamente na PokéAPI. Ela é uma API
RESTful gratuita, com retorno em formato JSON aberto, CORS liberado para acesso direto
no navegador e sem necessidade de chaves secretas.

4. Tecnologias Utilizadas (4 Quadros)
HTML5: Estruturação semântica de todas as páginas e organização acessível do conteúdo.
CSS3: Estilização das cartas no padrão TCG, paletas de cores temáticas e layout responsivo
para computador, tablet e celular.
JavaScript ES6: Requisições assíncronas em lote para carregar 6 Pokémon por categoria,
conversão de medidas e atualização dinâmica na tela.

Insomnia & GitHub: Validação prévia dos endpoints da API no Insomnia e trabalho
colaborativo com branches e Pull Requests no GitHub.

5. Seleção dos 4 Elementos (Cards de Navegação)
Título da Seção: Escolha um Elemento
Subtítulo: Cada reúne 6 cartas de Pokémon daquela categoria, buscadas dinamicamente

Fantasma: Ver cartas do elemento Fantasma
Psíquic: Ver cartas do elemento Psíquico
Fada: Ver cartas do elemento Fada
Elétrico: Ver cartas do elemento Elétrico

6. Rodapé
PokéNet · Projeto Integrador · Dados fornecidos pela PokéAPI
Pokémon e seus personagens são marcas da Nintendo / Game Freak. Projeto estritamente


kanban: https://trello.com/invite/b/6b104b62d8175e49f9292369/ATTI32aae15df60420e3c64e24cad399705a49584A9F/api-pokemon
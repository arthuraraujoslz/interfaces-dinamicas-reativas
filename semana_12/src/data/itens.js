export const ITENS = [
  {
    id: 'react-router',
    titulo: 'React Router',
    categoria: 'Navegação',
    descricao: 'Cria rotas declarativas para uma experiência de página única.',
    detalhes: [
      'A rota é definida por uma URL e um componente correspondente.',
      'Links internos atualizam a URL sem recarregar o documento.',
    ],
  },
  {
    id: 'outlet',
    titulo: 'Outlet',
    categoria: 'Layout',
    descricao: 'Reserva uma área do layout para renderizar a rota filha ativa.',
    detalhes: [
      'Evita repetir navegação e rodapé em todas as páginas.',
      'Permite organizar rotas aninhadas com uma estrutura clara.',
    ],
  },
  {
    id: 'params',
    titulo: 'useParams',
    categoria: 'Rotas dinâmicas',
    descricao: 'Lê parâmetros da URL para exibir dados específicos de cada item.',
    detalhes: [
      'O parâmetro id identifica qual item deve ser procurado.',
      'Uma mesma página atende vários itens sem duplicar componentes.',
    ],
  },
]

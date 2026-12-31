/* Somente dados públicos. Cole os links de pagamento de cada oferta e salve.
   Não inclua senha, token, chave de API ou dados pessoais de alunos neste arquivo. */
window.TRIBBO = {
  checkout: {
    anual: "",       // Clube, R$ 997 por um ano
    vitalicio: "",   // Clube, R$ 1.997
    ia: "",          // Modelagem 3D com IA, R$ 297
    auto: "",        // Car Parts, R$ 397
    modelismo: "",   // Modelismo, R$ 297
    negocios: ""     // Negócios, R$ 197
  },
  aluno: "https://dashboard.kiwify.com.br/courses",
  email: "",
  whatsapp: "",      // Apenas dígitos, incluindo 55 e DDD
  empresa: "",       // Identificação comercial para exibir no rodapé
  // Atalhos opcionais para destinos que já exijam autenticação no provedor.
  // Exemplo: "/membros/aulas/": "https://..."
  areas: {}
};

# Tribbo 3D

Clube de negócios para quem trabalha com modelagem e impressão 3D. O site reúne as formações, a comunidade, os catálogos e as ferramentas de orçamento.

## Gerar o site

Use Node.js 22 ou mais recente. O projeto não exige pacotes externos.

```sh
node build.mjs
```

O comando cria a pasta `dist` com HTML, CSS, JavaScript, imagens, fontes e o sitemap. Publique somente o conteúdo dessa pasta na raiz da hospedagem. O site funciona sem Node.js no servidor.

## Cloudflare Pages

| Campo | Configuração |
| --- | --- |
| Branch de produção | `main` |
| Framework | Nenhum |
| Comando de build | `node build.mjs` |
| Diretório de saída | `dist` |
| Versão de Node.js | 22 ou superior |

## Manutenção

- `dados.mjs` contém textos, cursos, guias e grupos.
- `conteudo.json` recebe conteúdo público de profissionais, serviços e agenda.
- `config.js` define os links públicos de pagamento, atendimento e acesso ao aluno. Nunca grave segredos, senhas ou dados de alunos nos arquivos.
- `site.css` e `site.js` definem a apresentação e as interações.
- `build.mjs` gera as páginas e o mapa de navegação.

Os dois catálogos são distribuídos em HTML. Consulte as condições de uso de cada modelo e de cada marca antes de utilizar as referências em produção. As licenças das fontes acompanham o projeto.

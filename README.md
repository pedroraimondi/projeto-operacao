# DevOps Status Page

Este projeto é uma página de status educacional para a aula prática de DevOps da Nimbus Tecnologia. A ideia é demonstrar, de forma visual e simples, como um pipeline pode validar arquivos, gerar artefatos estáticos e publicar uma aplicação em GitHub Pages.

## Objetivos educacionais

- Entender o fluxo de trabalho com Git e GitHub.
- Praticar integração contínua com GitHub Actions.
- Validar dados com testes automatizados usando Node.js nativo.
- Gerar artefatos estáticos para publicação.
- Publicar uma página estática com GitHub Pages.

## Arquitetura da solução

A aplicação é construída com HTML, CSS e JavaScript puros. Ela não depende de execução local para funcionar, porque os dados vêm de um arquivo JSON estático e o build é executado em um ambiente de CI.

- HTML: estrutura da página e conteúdo semântico.
- CSS: tema escuro, responsivo e acessível.
- JavaScript: leitura do arquivo JSON e renderização dinâmica dos cartões.
- Node.js: execução dos testes e do build.
- GitHub Actions: validação e publicação automatizada.

## Estrutura de diretórios

```text
.github/
  workflows/
    pages.yml
public/
  index.html
  styles.css
  app.js
  services.json
scripts/
  build.js
tests/
  services.test.js
.gitignore
package.json
README.md
```

## CI e CD

A automação do repositório é dividida em duas etapas:

- Validação: testes, build e checagem de artefato.
- Deploy: publicação no GitHub Pages quando o evento é um push na branch main ou uma execução manual.

## Gatilhos do workflow

- push em main: executa validação e deploy.
- pull_request para main: executa validação, mas não publica.
- workflow_dispatch: executa validação e deploy manualmente.

## Jobs, steps e runners

- Job validate: roda em um runner Ubuntu e executa os testes e o build.
- Job deploy: depende do job validate e publica o artefato gerado.
- O workflow usa GitHub Actions com runners hospedados pelo GitHub.

## Relação entre validate e deploy

O job validate garante que a aplicação está correta antes de publicar. Somente depois que esse job termina com sucesso o job deploy é executado.

## Artefato do GitHub Pages

O build gera a pasta dist, que contém os arquivos estáticos prontos para publicação. O workflow envia essa pasta como artefato de Pages.

## Publicando usando o VS Code

1. Abra o repositório no VS Code.
2. Crie um commit com as alterações.
3. Envie o código para o GitHub.
4. Acesse a aba Actions para acompanhar a execução.
5. Habilite o GitHub Pages no repositório, se ainda não estiver habilitado.

## Habilitando GitHub Pages com GitHub Actions

1. Acesse as configurações do repositório.
2. Entre em Pages.
3. Selecione Source: GitHub Actions.
4. O workflow de deploy fará a publicação automaticamente.

## Acompanhando a execução

1. Entre na aba Actions do repositório.
2. Clique no workflow mais recente.
3. Veja o status de cada job e step.
4. Clique em uma step com falha para abrir os logs.

## Encontrando logs de erro

Se uma etapa falhar:

1. Clique na step que apresentou erro.
2. Abra a seção de logs.
3. Analise a mensagem de erro e corrija a causa.

## Reexecutando um workflow

1. Acesse a execução na aba Actions.
2. Clique em Re-run all jobs ou Re-run jobs.
3. Aguarde a nova execução.

## Acessando a URL publicada

Depois do deploy concluído, o GitHub Pages disponibilizará uma URL no ambiente de deployment. Você pode abrir o link mostrado na execução do job deploy.

## Exercício 1: provocar uma falha no pipeline

Para praticar a validação, altere temporariamente um status no arquivo public/services.json para um valor inválido:

```json
"status": "quebrado"
```

O teste automatizado deve rejeitar esse valor, porque a lista permitida contém apenas:

- operational
- degraded
- maintenance
- offline

## Exercício 2: corrigir a falha

Depois de ver a falha, corrija o valor para:

```json
"status": "degraded"
```

Em seguida, reexecute o workflow para confirmar que o pipeline volta a passar.

## Exercício 3: criar uma branch e abrir um pull request

1. Crie uma branch de trabalho.
2. Faça uma alteração.
3. Envie a branch para o GitHub.
4. Abra um pull request para main.
5. Confirme que o workflow executa a validação, mas não publica o site.

## Observação importante

Este projeto não precisa ser executado localmente para funcionar. A execução de testes e build acontece no GitHub Actions, o que é especialmente útil para estações corporativas sem Node.js instalado ou com restrições de permissão.

# Salro — padrão de trabalho (modelo reel 2026-12-24)
1. Toda tarefa (correção/melhoria/nova função) vira Issue antes do código.
2. Deploy por Pull Request citando a Issue (`Closes #N`); nada direto na main sem registro.
3. Motion: skeleton/lazy/suave 100–350ms, sem bounce, prefers-reduced-motion; ícone sempre com rótulo.
4. Observabilidade grátis: contador Cloudflare anônimo + health salro-auth + suporte no app; erro nunca expõe dado pessoal.
5. Qualidade: testes DOM antes de publicar, % em dinheiro, ¥/R$ separados, antiburro (leigo/idoso).
6. Segurança: segredo nunca em repo/chat; paid content só via Worker.


## Continuidade entre sessões e IAs (obrigatório)

Antes de qualquer tarefa neste repositório — incluindo investigação, planeamento ou criação — lê `AI_PROJECT_MEMORY.md` e cumpre o protocolo central aí indicado. Confirma o estado vivo no GitHub, incluindo branch/commit, issues e PRs relevantes e checks/workflows recentes; inspecciona os logs de falhas relevantes e identifica bloqueios antes de implementar. Reconcilia o estado central com evidência actual, segue todas as restrições acima e, no fim, actualiza o `STATUS.md` central com resultados verificáveis. Se não houver acesso à memória ou aos logs necessários, informa o utilizador e pede acesso/conteúdo; não afirmes verificações que não fizeste.

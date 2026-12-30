# SOM VIX
Site musical responsivo, com catálogo e painel de publicação no Supabase.

## Publicação
GitHub Pages: Settings > Pages > Deploy from a branch > main > /(root).

## Biblioteca Google Drive
Na página inicial, abra **Biblioteca do Google Drive** e informe a URL do Google Apps Script terminada em /exec. A conexão direta usa apenas acesso anônimo; a implantação privada normalmente exige abrir o endereço em uma aba Google autenticada. Nesse caso, copie a lista JSON exibida e cole no campo do catálogo, depois escolha **Importar catálogo**.

O formato esperado é uma lista de objetos com nome (incluindo a extensão de áudio), categoria e id do arquivo. A URL do player é construída localmente a partir do ID validado. O catálogo importado e os favoritos do Drive ficam somente na memória da aba, não são enviados ao Supabase nem incluídos no ranking. Ao selecionar uma faixa, use os controles do visualizador oficial do Google Drive ou Abra no Drive se o navegador impedir a visualização incorporada.

Não publique o catálogo privado, não compartilhe a raiz do Drive e não altere as permissões para contornar a autenticação. O acesso à API e aos arquivos é independente; mantenha as permissões do Drive conforme os usuários autorizados. Utilize apenas áudios para os quais você possui autorização de uso e distribuição. A API atual retorna até 100 músicas; atualização automática ou acesso público requer configuração adicional e uma biblioteca autorizada separada. Não coloque chaves secretas no frontend.

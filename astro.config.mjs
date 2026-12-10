// @ts-check
import { defineConfig } from 'astro/config';

// En GitHub Actions estas variables existen y permiten calcular la URL final
// (https://<usuario>.github.io/<repositorio>/) sin tener que escribirla a mano.
const owner = process.env.GITHUB_REPOSITORY_OWNER?.toLowerCase();
const repo = process.env.GITHUB_REPOSITORY?.split('/')[1];
const esSitioDeUsuario = !!repo && !!owner && repo.toLowerCase() === `${owner}.github.io`;

export default defineConfig({
  // Si algún día usan un dominio propio, pongan aquí SITE=https://su-dominio.com y BASE_PATH=/
  site: process.env.SITE ?? (owner ? `https://${owner}.github.io` : undefined),
  base: process.env.BASE_PATH ?? (repo && !esSitioDeUsuario ? `/${repo}` : '/'),
});

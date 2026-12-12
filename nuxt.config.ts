import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import chokidar from 'chokidar';
import { fileURLToPath } from 'node:url';

// ESM-safe root dir: `__dirname` only exists when the config is loaded through
// jiti's CJS shim; Cloudflare Pages loads nuxt.config.ts as native ESM and
// throws "__dirname is not defined". import.meta.url works in both.
const rootDir = path.dirname(fileURLToPath(import.meta.url));

const isCloudflare = !!process.env.CF_PAGES || !!process.env.CF_WORKERS;

export default defineNuxtConfig({
  modules: ['@nuxthub/core', '@nuxt/ui', '@nuxt/eslint', '@nuxt/content', '@nuxt/fonts', '@nuxt/image',
    '@nuxt/icon', '@nuxt/scripts'],

  devtools: { enabled: true },

  runtimeConfig: {
    public: {
    },
  },
  future: { compatibilityVersion: 4 },
  compatibilityDate: '2025-03-01',

  hub: isCloudflare ? { 
    db: {
      dialect: 'sqlite',
      driver: 'd1',
      connection: { databaseId: process.env.DATABASE_ID }
    },
    cache: {
      driver: 'cloudflare-kv-binding',
      namespaceId: process.env.KV_NAMESPACE_ID
    },
  } : {},

  css: ['~~/main.css'],
  
  content: {
    build: {
      transformers: [
        './transformers/override-path',
        './transformers/override-reference',
      ],
      markdown: {
        toc: { depth: 4 },
        highlight: {
          theme: {
            default: 'github-light',
            dark: 'github-dark',
            sepia: 'monokai'
          },
          langs: ['json', 'js', 'ts', 'html', 'css', 'vue', 'shell', 'mdc', 'md', 'yaml', 'xml', 'php', 'sql', 'python', 'java', 'csharp', 'c', 'cpp', 'ruby', 'perl', 'go', 'swift', 'kotlin', 'rust', 'scala', 'groovy', 'bash', 'powershell', 'dockerfile'],
        }
      },
    },
  },

  hooks: {
    build: {
      before(builder: any) {
        const articlesDir = path.resolve(rootDir, 'content/articles/');
        const outputDir = path.resolve(rootDir, 'public/local_references');

        async function processFilesInDirectory(dir: string, outputDir: string) {
          const filesAndDirs = fs.readdirSync(dir);

          for (const fileOrDir of filesAndDirs) {
            const fullPath = path.join(dir, fileOrDir);
            const stat = fs.statSync(fullPath);

            if (stat.isDirectory()) {
              await processFilesInDirectory(fullPath, outputDir);
            } else {
              if (path.extname(fullPath) == '.md')
                continue;
              await handleFileChange(fullPath, outputDir);
            }
          }
        }

        async function handleFileChange(filePath: string, outputDir: string) {
          const fileName = encodeURIComponent(path.basename(filePath));
          const fileBuffer = Buffer.from(fileName);

          const hash = crypto.createHash('sha256');
          hash.update(fileBuffer);
          const fileHash = hash.digest('hex');

          const newFileName = `${fileHash}${path.extname(fileName)}`;
          const newFilePath = path.join(outputDir, newFileName);

          if (!fs.existsSync(newFilePath)) {
            if (process.env.NODE_ENV == 'production') 
              {
                fs.copyFileSync(filePath, newFilePath);
              }
            else {
              fs.symlinkSync(filePath, newFilePath);
            }
          }
        }

        if (fs.existsSync(outputDir)) {
          const files = fs.readdirSync(outputDir);
          for (const file of files) {
            const filePath = path.join(outputDir, file);
            fs.unlinkSync(filePath);
          }
        } else {
          fs.mkdirSync(outputDir, { recursive: true });
        }

        if (process.env.NODE_ENV == 'production') {
          processFilesInDirectory(articlesDir, outputDir);
        } else {
          const watcher = chokidar.watch(articlesDir, {
            persistent: true,
            recursive: true,
            ignoreInitial: false,
            ignored: /\.md$/i,
          });

          watcher.on('add', async (filePath: string) => {
            if (fs.statSync(filePath).isFile()) {
              await handleFileChange(filePath, outputDir);
            }
          });

          // watcher.on('change', async (filePath: string) => {
          //   if (fs.statSync(filePath).isFile()) {
          //     await handleFileChange(filePath, outputDir);
          //   }
          // });
        }
      },
    },
  },
})
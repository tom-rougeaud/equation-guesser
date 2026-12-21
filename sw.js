/*
Projet : Equation Guesser  ·  Version : 1.1.0  ·  Date : 21/12/2026
Auteur : Tom Rougeaud  ·  Licence : CC BY-NC 4.0
Réalisé avec l’aide de l’IA : Claude Sonnet 5.5 (Anthropic)
*/

/* Nom du cache : à changer à chaque mise à jour, sinon les anciens fichiers restent servis. */
const CACHE = 'equation-guesser-v1.1.0';
const FICHIERS = ['./', 'index.html', 'manifest.json', 'icon.svg', 'images/icon-192.png', 'images/icon-512.png', 'images/icon-180.png', 'images/icon-32.png'];

/* Pré-remplit le cache dès l’installation du service worker. */
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FICHIERS)));
});

/* Supprime les anciens caches pour ne garder que la version courante. */
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(clés => Promise.all(clés.filter(k => k !== CACHE).map(k => caches.delete(k)))));
});

/* Répond depuis le cache ; sinon va sur le réseau et garde une copie ; hors ligne, renvoie la page. */
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request).then(rep => {
      const copie = rep.clone();
      caches.open(CACHE).then(c => c.put(e.request, copie));
      return rep;
    }).catch(() => caches.match('index.html')))
  );
});

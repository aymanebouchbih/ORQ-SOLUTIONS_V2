# ORQ SOLUTIONS

Site corporate FR/EN pour recette interne. Le périmètre P0 comprend l’accueil, les expertises, la présentation, le contact et deux pages juridiques dans chaque langue.

## Démarrage

Node.js 22 et npm sont utilisés pour le développement.

```powershell
npm ci
Copy-Item .env.example .env.local
# Dans .env.local, définir SITE_LOCAL_PREVIEW=true pour la recette en boucle locale.
npm run dev -- --hostname localhost
```

Ouvrir [la version française](http://localhost:3000/fr/) ou [la version anglaise](http://localhost:3000/en/).

```powershell
npm run build
npm run lint
npm run typecheck
npm test
```

La suite utilise Microsoft Edge via Playwright. Les tests du formulaire utilisent un fournisseur volontairement désactivé. La réception, le Reply-To, les délais SMTP, le comportement en concurrence et les retours fournisseur doivent aussi être recettés avec un compte de test.

## Contenu et design

- `content/book.json` contient les textes du Content Book P0 et les métadonnées éditoriales. Les libellés et exemples complémentaires sont dans `content/site.ts`.
- `config/site.ts` associe chaque page à ses slugs et à son équivalent traduit. L’ajout de l’arabe nécessite les contenus relus, la direction RTL dans le layout et une recette dédiée.
- Les pages P1 et P2 sont absentes du registre de routes. Les ancres d’expertise restent disponibles.
- La sculpture est un rendu WebP de courbes 3D originales, reproductible avec `python tools/render-art.py` et Pillow. Son mouvement léger utilise CSS sur ordinateur. La version mobile et le mode reduced-motion affichent une image fixe.
- La recette utilise un recadrage détouré du logo joint, issu de la variante sombre. Remplacer cet export par le master validé. La pile typographique propose Geist avec les polices système en repli.

## Préproduction

L’accès est protégé par défaut. En préproduction hébergée avec HTTPS, définir une valeur robuste pour `STAGING_PASSWORD`. L’identifiant est `review`. L’option `SITE_LOCAL_PREVIEW=true` est réservée à un serveur lié à localhost. Définir `SITE_URL` sur l’origine canonique prévue. Conserver la protection du trafic par l’hébergeur si d’autres services sont exposés sur la même origine.

`SITE_PUBLIC=true` ouvre les pages et active le sitemap ainsi que les métadonnées d’indexation. Cette bascule requiert l’autorisation collective explicite des fondateurs. Les pages juridiques restent exclues de l’indexation dans cette version de recette.

## Contact

Pour utiliser l’envoi HTTPS, vérifier un domaine d’envoi dans Resend. Exemple de sous-domaine dédié : `send.orqsolutions.com`. Configurer `RESEND_API_KEY` avec une clé Sending access et `RESEND_FROM` avec une adresse de ce domaine, par exemple `notifications@send.orqsolutions.com`. Renseigner les deux variables uniquement côté serveur, puis redémarrer. Le formulaire envoie alors automatiquement chaque demande à `office@orqsolutions.com`. L’identifiant de soumission sert de clé d’idempotence côté fournisseur. Réception OVHcloud et DNS de la boîte principale restent gérés indépendamment. Tester la réception et le Reply-To après activation.

Si la recette Windows passe par une autorité de certification installée dans le système, démarrer le build local avec `node --use-system-ca node_modules/next/dist/bin/next start --hostname 127.0.0.1 --port 4319`. La vérification TLS reste active.

Configurer `SMTP_HOST`, `SMTP_PORT` (465 avec TLS ou 587 avec STARTTLS obligatoire), `SMTP_USER`, `SMTP_PASSWORD` et `SMTP_FROM` dans le serveur Next. L’expéditeur doit être autorisé par le fournisseur. Les messages sont adressés à `office@orqsolutions.com`, avec l’email validé en Reply-To. Le formulaire confirme uniquement l’acceptation SMTP et propose un mailto en cas d’indisponibilité. Les journaux d’erreur du code ne contiennent aucune saisie.

Le flux associe vérification d’origine, schéma serveur, champ leurre inaccessible au parcours normal, quota et identifiant de soumission. Le quota et la déduplication sont en mémoire et limités à une instance Node. Conserver cette topologie pour la recette. Avant un déploiement répliqué, prévoir un stockage partagé atomique ou une limitation au niveau de l’ingress. Pour des quotas par IP, renseigner `CONTACT_IP_HEADER` uniquement après avoir configuré l’ingress pour écraser cet en-tête. Sans cet en-tête de confiance, le quota est global.

## Validations avant publication

- Valider les textes et les capacités commercialisables avec les fondateurs, ainsi que le master du logo, la charte et la typographie.
- Compléter les deux versions des mentions légales et de la politique de confidentialité avec les informations de l’éditeur, de l’hébergeur et du traitement. Faire valider les formalités CNDP, les transferts, la durée de conservation et les responsabilités.
- Recetter l’envoi avec le fournisseur retenu et les paramètres DNS autorisés. Éprouver l’interface au clavier, avec lecteur d’écran et zoom à 200 %. Mesurer les performances sur la cible d’hébergement avant publication.



## Résultats de la recette locale

Le build de production, le lint, le contrôle TypeScript et les 20 tests Playwright ont réussi. La recette a couvert les routes P0, les équivalences de langue, les réponses 404, le clavier sur le menu mobile, la largeur de 320 px, le mouvement réduit, les protections du formulaire et le repli après coupure réseau.

Les douze pages ont été inspectées en desktop et en mobile. L’analyse axe-core des règles WCAG 2.2 AA applicables aux états affichés n’a relevé aucune violation automatisée. Une recette manuelle avec lecteur d’écran reste nécessaire.

Sur l’accueil FR, une navigation à froid sous Edge local a mesuré un LCP de 0,26 s sur ordinateur et de 1,21 s sur mobile simulé (390 px, latence 100 ms, débit descendant 1,6 Mbit/s, CPU ralenti ×4). Le CLS observé était de 0 dans les deux cas. Ces mesures ponctuelles sont à compléter par la vérification de l’INP et des mesures sur l’hébergement retenu.

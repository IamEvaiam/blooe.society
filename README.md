# Blooe Society

Site de Gaëlle et Celia : blog cocooning (articles, vidéos, conversations), clubs, La Lettre et le Labo.

- Site statique : `index.html`, `styles.css`, `app.js`, `assets/`
- Données des membres : Supabase (projet `blooe-society`, région Paris)
  - Comptes (email + mot de passe), profils, favoris, clubs rejoints, inscriptions aux événements, tests et votes du Labo, réactions
  - Inscriptions à La Lettre et demandes de clubs partenaires : tables `newsletter_subscribers` et `partner_requests` (lisibles uniquement depuis le tableau de bord Supabase)
  - Sécurité : règles RLS sur chaque table ; la clé dans `app.js` est la clé publique
- Hébergement : Vercel, déployé automatiquement à chaque push sur `main`

Contenus, clubs et événements sont encore des exemples, définis en haut de `app.js`.

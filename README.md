# ARO — Thème et icônes (v0.012)

## Fichiers à mettre sur GitHub (à la racine du site)
| Fichier | Rôle |
|---|---|
| `index.html` | Application : thème, cadre de profil, drapeaux de langue, écran de connexion |
| `manifest.webmanifest` | Nom et icônes de l'application installée (liste Android) |
| `icon-192.png`, `icon-512.png` | Icône standard de l'application |
| `icon-maskable-512.png` | Icône « maskable » (Android découpe en cercle ou carré arrondi) |
| `apple-touch-icon.png` | Icône iPhone (180 px) |
| `sw.js` | Cache `aro-v7` : force la mise à jour chez les utilisateurs |

Les icônes sont dans `icons/` ; les copier à la racine avec les mêmes noms.

## Palette (theme/aro-theme.json, theme/aro-theme.css)
| Thème | Fond | Carte | Bleu principal | Bague photo |
|---|---|---|---|---|
| Nuit Tsotra (défaut) | #000925 | #001747 | #2563EB | #E2C27A |
| Jour Tsotra (`html.light`) | #F7F8FD | #FFFFFF | #2563EB | #C9A227 |
| Nuit Premium | #010416 | #01102D | #1E3A8A | #D4AF37 (double bague) |
| Jour Premium | #FBF7F3 | #FFFFFF | #051D54 | #D4AF37 (double bague) |

Couleurs de marque : bleu #2563EB, or #D4AF37, marine #051D54.

## Cadre de la photo de profil
Le cercle à côté du nom (`.av`) a une bague dorée fine. En Premium, la bague est double.

## Activer le thème Premium
Le thème Premium s'active quand la balise `<html>` porte `data-plan="premium"`. L'application ne connaît pas encore le statut Premium du compte : il faut ajouter cette ligne au moment de la connexion, quand le compte est Premium.

## Vérification après mise en ligne
1. Ouvrir le site, puis rafraîchir (le nouveau `sw.js` remplace l'ancien cache).
2. Désinstaller puis réinstaller l'application si elle était déjà installée, pour rafraîchir l'icône.

STOCKMANAGER PRO LOCAL — VERSION 3.0 (prototype fonctionnel)

FONCTIONNALITÉS
- Première configuration des mots de passe par Roland (admin01).
- Comptes prévus : Pascal (vendeur01), David (gestionnaire01), Roland (admin01).
- Produits, entrées, sorties, ventes, historique, impression de reçu et export CSV compatible Excel.
- Données enregistrées localement dans IndexedDB.
- Aucun serveur distant, compte cloud, Internet ou Wi-Fi requis après installation.

DÉMARRAGE RAPIDE
1. Décompresser le dossier.
2. Ouvrir index.html dans un navigateur moderne pour un essai local.
3. À la première ouverture, Roland définit les mots de passe des trois comptes (8 caractères minimum).
4. Se connecter avec l'identifiant choisi et le mot de passe correspondant.

INSTALLATION PWA
Pour installer comme application et bénéficier du cache hors connexion, servir le dossier une première fois via un serveur local HTTPS ou localhost (par exemple sur PC avec un serveur local). Ouvrir ensuite l'adresse dans Chrome/Edge et choisir « Installer l'application ». Un simple double-clic sur index.html permet l'essai, mais les service workers ne fonctionnent pas en mode file://.

SAUVEGARDE ET RESTAURATION (onglet Sauvegarde)
- Pascal (vendeur) et Roland (administrateur) peuvent SAUVEGARDER. Seul Roland peut RESTAURER et inclure les mots de passe.
- « Sauvegarder (télécharger) » crée un fichier .json (produits + historique) dans Téléchargements.
- « Envoyer la sauvegarde… » l'envoie par WhatsApp, e-mail, Bluetooth, etc.
- Case « Inclure les mots de passe » : ajoute aussi les comptes (à garder confidentiel).
- « Restaurer » remplace les données de l'appareil par celles du fichier ; utile après un effacement, ou pour copier vers un autre appareil.
- Un rappel s'affiche sur le tableau de bord si la dernière sauvegarde a plus de 7 jours.

FILTRES (onglet Historique)
- Filtrer par période (Du / Au), par produit et par type (ventes, entrées, sorties). Le résumé affiche le nombre et le total des ventes filtrées, et l'export CSV suit le filtre.

NOMS ET MOTS DE PASSE (onglet Administration, Roland)
- Roland peut changer le nom d'affichage et le mot de passe de chacun des trois comptes, y compris le sien.
- Les identifiants de connexion (vendeur01, gestionnaire01, admin01) ne changent pas. Les anciennes lignes d'historique gardent l'ancien nom.

ACTUALISATION
- Quand une vente ou un mouvement de stock est enregistré, tous les tableaux de bord ouverts sur CET appareil (plusieurs fenêtres ou comptes) se mettent à jour tout seuls. Un bouton « Actualiser » et l'heure de la dernière actualisation sont affichés sur le tableau de bord.
- Entre deux appareils différents, il n'y a pas de mise à jour en direct (les données restent locales à chaque appareil).

RÉINITIALISATION (onglet Administration, Roland)
- Le bouton « Réinitialiser les données de cet appareil » efface les produits et l'historique, après une double confirmation (taper EFFACER) et le téléchargement automatique d'une sauvegarde. Les comptes (noms et mots de passe) sont conservés. À faire sur chaque appareil à la fin de la période de test.

DEVISES (CDF et USD)
- Le gestionnaire choisit la devise (CDF ou USD) de chaque produit en même temps que son prix.
- La vente se fait dans la devise du produit. Le reçu, les totaux du jour et l'historique affichent chaque montant avec sa devise.
- Il n'y a pas de conversion : les totaux CDF et USD sont toujours présentés séparément (par exemple « 6 000 CDF + 27,5 USD »).
- Les anciens produits sont considérés comme étant en CDF.

PRIX DE VENTE
- Le vendeur choisit le produit et la quantité. Le prix est celui enregistré par le gestionnaire et ne peut pas être modifié lors de la vente. Un produit sans prix ne peut pas être vendu.
- Il n'y a plus de champ « Référence / code » pour les produits.

GESTIONNAIRE (David)
- Peut ajouter et MODIFIER les produits, enregistrer les entrées et sorties diverses.
- Ne peut PAS vendre. L'onglet « Ventes (consultation) » montre les ventes du jour et les quantités vendues par produit, sans rien modifier.
- Voit les ruptures de stock (stock à 0, en rouge) et le stock faible (en orange) sur le tableau de bord et dans la liste des produits.
- Voit l'historique complet (avec filtres) et peut télécharger l'historique et l'état du stock (CSV/Excel).

COMPTES SUR PLUSIEURS APPAREILS
- Chaque appareil a ses propres mots de passe. Changer un mot de passe sur un appareil ne le change pas sur les autres.
- Pour copier les comptes : Roland, onglet Sauvegarde > « Exporter les comptes », puis sur l'autre appareil (connecté en administrateur) > « Importer les comptes ». Le stock n'est pas modifié.

RÔLES
- Pascal : ventes, consultation du tableau de bord / historique, sauvegarde.
- David : produits, mouvements de stock, consultation.
- Roland : toutes les fonctions, y compris sauvegarde, restauration et administration des mots de passe.

LIMITES IMPORTANTES DE CETTE V1
- Prototype local : les comptes ne sont pas synchronisés entre appareils. Chaque appareil a sa propre base de données et ses propres mots de passe.
- Les mots de passe sont dérivés avec PBKDF2 dans le navigateur. La protection dépend aussi de la sécurité physique de l'appareil et du navigateur.
- Il n'y a pas encore de gestion des clients/fournisseurs, ni de facturation avancée.
- Effacer les données du navigateur supprime les données locales. Faire des sauvegardes régulières (voir ci-dessous).
- Les droits sont appliqués dans l'interface ; ce prototype ne constitue pas une solution certifiée de sécurité pour un environnement multi-utilisateur hostile.

RECOMMANDATION
Tester avec des données fictives avant toute utilisation commerciale. Prochaines améliorations : la gestion des fournisseurs, achats, rapports PDF/Excel détaillés et journal d'audit.

NOUVEAUTÉS VERSION 3.0
- Prix d'achat et prix de vente : le gestionnaire (et l'administrateur) saisissent les deux pour chaque produit. Le tableau de bord affiche le bénéfice attendu du stock, le bénéfice réalisé et le bénéfice total. Le vendeur ne voit jamais ni prix d'achat ni bénéfice ; sa sauvegarde ne les contient pas.
- Ventes à crédit : le vendeur choisit « À crédit » et saisit obligatoirement le nom du client. L'onglet Crédits liste les crédits en cours et le total dû par client. Quand le client paie, le gestionnaire appuie sur « Client a payé » : le crédit sort de la liste des crédits en cours, mais le nom du client reste toujours dans l'historique (« Crédit payé le … »).
- Les produits créés avant la version 3.0 doivent être modifiés une fois pour saisir leur prix d'achat.

VERSION 3.1
- Le message explicatif sous les bénéfices a été retiré.
- Dans l'onglet Historique : boutons « Partager sur WhatsApp », « Envoyer par Gmail / e-mail » et « Partager le fichier complet ». Le vendeur ne partage jamais de bénéfice.

VERSION 3.2 : ÉCHANGE DE VENTES ENTRE APPAREILS
- Vendeur : onglet Historique, bouton « Envoyer mes ventes au gestionnaire » (WhatsApp, Gmail…). Le fichier ne contient aucun prix d'achat ni bénéfice.
- Gestionnaire/administrateur : onglet « Recevoir des ventes » (Sauvegarde pour l'admin), choisir le fichier reçu puis « Ajouter ces ventes ». Le stock diminue, les bénéfices sont calculés avec ses prix d'achat, les crédits sont conservés. Une vente déjà reçue n'est jamais ajoutée deux fois.
- Condition : les produits doivent être les mêmes sur les deux appareils (restaurer d'abord la sauvegarde du gestionnaire sur le téléphone du vendeur).

VERSION 3.3 : IMPRESSION DES REÇUS
- Après chaque vente : bouton « Imprimer le reçu », ou case « Imprimer le reçu automatiquement après chaque vente ».
- Réimpression : bouton « Imprimer » sur chaque vente (Ventes du jour et Historique).
- Le reçu est mis en forme pour une petite imprimante de tickets (largeur 80 mm). Le nom de la boutique se règle dans Administration.

VERSION 3.4 : PERTES (CASSE)
- Une sortie diverse (casse) d'un produit ayant un prix d'achat enregistre la perte (quantité × prix d'achat). Le tableau de bord (gestionnaire/administrateur) affiche « Pertes » et « Bénéfice net réalisé (ventes − pertes) ». Le vendeur ne voit rien de cela.

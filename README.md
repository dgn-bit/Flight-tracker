# ✈ Au-dessus de moi

Un dashboard simplifié (façon Flightradar24) qui affiche **l'avion qui passe au-dessus de vous** :
indicatif, compagnie, type, immatriculation, itinéraire, altitude, vitesse, cap, taux de montée,
et surtout **où regarder dans le ciel** (direction + angle au-dessus de l'horizon).

- Un seul fichier `index.html`, aucune dépendance, aucune clé d'API.
- Géolocalisation du navigateur (sinon position par défaut 51.47, 0.46 — à l'est de Londres).
- Modèle complet de l'avion (ex. Boeing 777-300ER) et photo de l'appareil réel via [Planespotters.net](https://www.planespotters.net).
- Mode plein écran (bouton ⛶, touche F, ou `?full=1`) qui n'affiche que l'avion au-dessus de vous.
- Radar des avions proches et liste cliquable ; rafraîchissement toutes les 10 s.
- Données ADS-B ouvertes : [adsb.lol](https://adsb.lol), repli sur [airplanes.live](https://airplanes.live)
  puis [OpenSky](https://opensky-network.org). Mode démo si aucune API ne répond.

## Utilisation

Ouvrir `index.html` dans un navigateur, ou le servir :

```sh
python3 -m http.server 8000   # puis http://localhost:8000
```

Paramètres d'URL : `?lat=48.85&lon=2.35&r=25` (rayon en km).

> La géolocalisation exige `https://` ou `localhost` (pas `file://`).
> Activez GitHub Pages sur la branche pour l'avoir en ligne.

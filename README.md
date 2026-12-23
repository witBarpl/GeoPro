# GeoPro Ultimate

Darmowy kalkulator dla geologów i geodetów do pracy w terenie. Działa w przeglądarce, a po zainstalowaniu także bez internetu, na telefonie i komputerze.

**[Otwórz aplikację: witbarpl.github.io/GeoPro](https://witbarpl.github.io/GeoPro/)**

[Instrukcja obsługi](https://witbarpl.github.io/GeoPro/instrukcja.html)

## Co potrafi

- **Geodezja & Układy PL**: przeliczanie współrzędnych WGS84, PUWG 1992 (EPSG:2180) i PUWG 2000 (strefy 5–8, EPSG:2176–2179), pozycja GPS uśredniana przez 20 s, zadanie wprost i odwrotne, przelicznik nachylenia, redukcja odległości, dziennik niwelacji z odchyłką zamknięcia, zapisane punkty.
- **Geologia Strukturalna**: odczyt z kompasu z deklinacją magnetyczną, bieg i upad, kierunek upadu, zapis kwadrantowy, miąższość rzeczywista, upad pozorny w przekroju, zadanie trzech punktów.
- **Złoża i Górnictwo**: zasoby bloku, przeliczanie stężeń (%, ppm, ppb, oz/t), wskaźnik nadkładu N/Z.
- **Mineralogia i Osady**: gęstość próbki metodą ważenia hydrostatycznego, katalog 129 minerałów, Mapa Minerałów PL ze 124 stanowiskami i 18 okręgami, uziarnienie w skali Udden-Wentwortha, porowatość.
- **Stratygrafia**: tabela stratygraficzna ICS 2026/06, wiek izotopowy (<sup>14</sup>C, U-Pb, K-Ar, Rb-Sr, własny izotop), Mapa Geologiczna PL z 35 jednostkami i 50 odsłonięciami.
- **Dziennik Terenowy**: wpisy z pozycją GPS, eksport do CSV i GPX, kopia zapasowa JSON.
- **Kalkulator naukowy** w stopniach, gradach i radianach.

## Instalacja

1. Otwórz [witbarpl.github.io/GeoPro](https://witbarpl.github.io/GeoPro/) z dostępem do internetu.
2. Zainstaluj aplikację:
   - **Android**: w Chrome menu ⋮, potem „Dodaj do ekranu głównego”.
   - **iPhone i iPad**: w Safari „Udostępnij”, potem „Do ekranu początkowego”.
   - **Komputer**: w Chrome lub Edge ikona instalacji w pasku adresu.

Po pierwszym otwarciu aplikacja zapisuje się w pamięci przeglądarki. Bez internetu działają obliczenia, katalog minerałów i warstwy wektorowe obu map. Podkłady map z sieci wymagają połączenia.

## Twoje dane

Wpisy, punkty i ustawienia zostają w pamięci przeglądarki na Twoim urządzeniu. Aplikacja nie wysyła ich na serwer i nie wymaga konta. Przed zmianą telefonu zapisz kopię w Dzienniku Terenowym przyciskiem „Zapisz kopię JSON”.

## Pliki w repozytorium

| Plik | Do czego służy |
|---|---|
| `index.html` | Cała aplikacja w jednym pliku, razem z Tailwind CSS, Leaflet.js i danymi |
| `sw.js` | Service Worker: zapisuje aplikację i instrukcję do pracy offline |
| `instrukcja.html` | Instrukcja obsługi |
| `sitemap.xml` | Mapa witryny dla wyszukiwarek |
| `googlebdcfc6af14653ea7.html` | Weryfikacja Google Search Console, nie usuwać |

## Źródła danych i biblioteki

- Tabela stratygraficzna: International Commission on Stratigraphy, wersja 2026/06, CC BY 4.0
- Jednostki geologiczne: EGDI 1:1 mln, EuroGeoSurveys, CC BY 4.0; granice: GUGiK, Natural Earth
- Nakładki online: PIG-PIB (MIDAS, mapy geologiczne), Macrostrat
- Podkłady map: Esri, OpenStreetMap, OpenTopoMap
- Biblioteki: Leaflet (BSD-2-Clause), Tailwind CSS (MIT), czcionka Fira Sans (SIL Open Font License 1.1)

## Autor

Wit Bartosik

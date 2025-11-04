# DEZSYS_GK771_WAREHOUSE_REST

Konsolidierte Beispielanwendung für Lagerdaten mit Spring Boot. Stellt Waren‑ und Standortdaten per REST als JSON/XML bereit und liefert einen einfachen Browser‑Consumer mit Filterfunktionen.

## Technologien
- Java 21, Spring Boot Web
- Jackson (JSON/XML)
- Gradle
- jQuery (Client)

## Build & Start
- Voraussetzungen: Java 21+, Gradle Wrapper
- Start in IntelliJ: `WarehouseApplication` ausführen.
- Start im Terminal (Windows):
  - `.\gradlew.bat bootRun`

## REST‑Endpunkte
- Root: `GET /` (Links)
- JSON: `GET /warehouse/{id}/json`
- XML: `GET /warehouse/{id}/xml`

Beispiel (PowerShell/CMD):
curl http://localhost:8080/warehouse/001/json curl http://localhost:8080/warehouse/001/xml

## Consumer (Browser‑Client)
- Dateien: `src/main/resources/static/consumer.html`, `src/main/resources/static/consumer.js`
- Aufruf im Browser: `http://localhost:8080/consumer.html`
- Funktionen:
  - Lädt `/warehouse/{id}/json`
  - Zeigt Standortinfos und Produkttabelle
  - Filter: Standort (*City*), Produktname

## Datenmodell
- `WarehouseData`: `warehouseID`, `warehouseName`, `warehouseAddress`, `warehousePostalCode`, `warehouseCity`, `warehouseCountry`, `timestamp`, `productData[]`
- `ProductData`: `productID`, `productName`, `productCategory`, `productQuantity`, `productUnit`
- XML‑Annotationen via Jackson für korrekte Struktur.

## Simulation
- Generator: `src/main/java/rest/warehouse/WarehouseSimulation.java`
- Liefert realistische Mengen per Zufall.
- Hinweis: Standardmäßig sind Standortdaten für verschiedene IDs gleich. Für unterschiedliche Standorte je ID die Simulation erweitern (z. B. per `switch`).

## Projektstruktur (Auszug)
- App: `src/main/java/rest/WarehouseApplication.java`
- Controller: `src/main/java/rest/warehouse/WarehouseController.java`
- Service: `src/main/java/rest/warehouse/WarehouseService.java`
- Modelle: `src/main/java/rest/model/*`
- Static Client: `src/main/resources/static/*`
- Build: `build.gradle`

## Troubleshooting
- 404 auf `consumer.html`: Dateien unter `src/main/resources/static` und App neu gestartet.
- XML leer/falsch: `jackson-dataformat-xml` ist in `build.gradle` enthalten.

## Quellen
- Spring Boot: https://spring.io/projects/spring-boot
- REST Guide: https://spring.io/guides/gs/rest-service/
- Jackson XML: https://github.com/FasterXML/jackson-dataformat-xml

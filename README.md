Dokumentacja techniczna

Projekt: To-Do-List

Wersja: 1.0
Status: Funkcjonalność JavaScript ukończona, stylowanie CSS w wersji podstawowej.

1. Opis projektu

To-Do-List to prosta aplikacja internetowa służąca do tworzenia i zarządzania listą zadań. Umożliwia dodawanie zadań, oznaczanie ich jako wykonane, usuwanie z listy oraz przechowywanie danych w pamięci lokalnej przeglądarki.

2. Wykorzystane technologie

- HTML5: struktura strony i elementy formularza.
- CSS3: podstawowa reguła wizualna dla wykonanych zadań.
- JavaScript: logika aplikacji i obsługa zdarzeń.
- LocalStorage: lokalne przechowywanie danych.
- JSON: konwersja danych podczas zapisywania i odczytywania.

3. Struktura projektu

- "index.html": struktura dokumentu HTML.
- "style.css": podstawowe style CSS.
- "script.js": logika działania aplikacji.

4. Opis funkcjonalności

4.1. Dodawanie zadań

Użytkownik wpisuje treść zadania w polu tekstowym i zatwierdza formularz przyciskiem „Dodaj”. JavaScript przechwytuje zdarzenie "submit", zapobiega przeładowaniu strony i pobiera treść zadania.

Metoda "trim()" usuwa zbędne spacje. Puste zadania nie są dodawane.

4.2. Wyświetlanie zadań

Zadania są tworzone dynamicznie za pomocą "document.createElement("li")" i dodawane do listy przez "appendChild()".

4.3. Oznaczanie zadań jako wykonane

Kliknięcie zadania przełącza klasę CSS "completed" za pomocą "classList.toggle()".

W pliku CSS znajduje się podstawowa reguła:

.completed {
    text-decoration: line-through;
    color: gray;
}

4.4. Usuwanie zadań

Każde nowe zadanie otrzymuje przycisk „Usuń”. Kliknięcie powoduje usunięcie elementu z widoku za pomocą "li.remove()".

4.5. Zapisywanie danych

Zadania są przechowywane w tablicy JavaScript. Metoda "JSON.stringify()" przekształca tablicę w tekst, który jest zapisywany w LocalStorage pod kluczem "tasks".

4.6. Odczytywanie danych

Podczas uruchamiania strony aplikacja pobiera dane za pomocą "localStorage.getItem()". Następnie "JSON.parse()" przekształca tekst w tablicę JavaScript. Metoda "forEach()" odtwarza zapisane zadania na liście.

5. Testowanie

Testowanie było prowadzone na bieżąco podczas implementacji. Po dodaniu kolejnych funkcjonalności sprawdzano ich działanie w przeglądarce.

Test| Oczekiwany rezultat| Wynik
Dodanie zadania| Zadanie pojawia się na liście| Pozytywny
Dodanie pustego zadania| Puste zadanie nie zostaje dodane| Pozytywny
Oznaczenie zadania| Tekst zostaje przekreślony| Pozytywny
Usunięcie zadania| Zadanie znika z listy| Pozytywny
Zapis w LocalStorage| Dane zostają zapisane| Pozytywny
Odczyt danych| Zadania pojawiają się po odświeżeniu| Pozytywny

Podczas implementacji wykryto i poprawiono błędy związane z podłączeniem JavaScript, kolejnością deklarowania elementów DOM oraz składnią kodu.

6. Znane ograniczenia wersji 1.0

- Usuwanie zadania nie aktualizuje tablicy ani LocalStorage. Zadanie może wrócić po odświeżeniu.
- Status wykonania zadania nie jest zapisywany.
- Brak funkcji edycji zadań.
- CSS nie został jeszcze rozbudowany o pełne stylowanie interfejsu.
- Dane nie są synchronizowane między urządzeniami.

7. Podsumowanie

Wersja 1.0 projektu To-Do-List obejmuje podstawową strukturę HTML, podstawową regułę CSS oraz funkcjonalności JavaScript związane z zarządzaniem zadaniami.

Projekt posiada działający mechanizm zapisywania i odczytywania danych z LocalStorage. Dalszy rozwój może obejmować rozbudowę stylowania, poprawę zarządzania danymi i dodanie kolejnych funkcji.

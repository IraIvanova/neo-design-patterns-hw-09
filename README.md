# Експорт користувачів у CSV, JSON та XML

Застосунок на TypeScript завантажує користувачів із [JSONPlaceholder](https://jsonplaceholder.typicode.com/users), сортує їх за іменем і зберігає у трьох форматах. Окремий сценарій читає створені файли й виводить користувачів у консоль.

## Запуск

Потрібні Node.js і npm. Виконуйте команди з кореня проєкту.

### 1. Встановлення залежностей і перевірка типів

```bash
npm ci
npx tsc --noEmit
```

### 2. Експорт

```bash
npx ts-node ./src/main.ts
```

Для цього кроку потрібен доступ до API. Сценарій паралельно запускає три експортери через `Promise.all`. Кожен експортер самостійно завантажує дані. Застосунок створює каталог `dist/` за потреби й перезаписує наявні файли експорту.

| Файл | Вміст |
| --- | --- |
| `dist/users.csv` | Таблиця із заголовком `id,name,email,phone` |
| `dist/users.json` | Масив об’єктів із відступами у два пробіли |
| `dist/users.xml` | Елементи `<user>` у кореневому елементі `<users>` і коментар із часом генерації |

### 3. Читання файлів

```bash
npx ts-node ./src/main-iterate.ts
```

Сценарій читає локальні файли без звернення до API. У консолі з’являться розділи `--- CSV ---`, `--- JSON ---` та `--- XML ---`. У кожному розділі користувачі виводяться по одному в порядку запису у файл.

```text
--- CSV ---
{
  id: 5,
  name: 'Chelsey Dietrich',
  email: 'Lucio_Hettinger@annie.ca',
  phone: '(254)954-1289'
}
```

## Шаблонний метод (Template Method)

Метод [DataExporter.export()](src/exporters/DataExporter.ts) задає спільну послідовність дій для всіх форматів.

1. `load()` отримує дані з API.
2. `transform()` залишає поля `id`, `name`, `email` і `phone` згідно з [UserData](src/data/UserData.ts) та сортує записи за іменем.
3. `beforeRender()` дає змогу додати вміст перед даними.
4. `render()` повертає рядок у потрібному форматі.
5. `afterRender()` дає змогу доповнити результат.
6. `save()` записує готовий рядок у файл.

Підкласи `CsvExporter`, `JsonExporter` та `XmlExporter` реалізують абстрактні методи `render()` і `save()`. У базовому класі обидва хуки порожні. [XmlExporter](src/exporters/XmlExporter.ts) використовує `beforeRender()` для XML-декларації та `afterRender()` для коментаря з часом генерації в UTC.

## Ітератор (Iterator)

[CsvIterator](src/iterators/CsvIterator.ts), [JsonIterator](src/iterators/JsonIterator.ts) і [XmlIterator](src/iterators/XmlIterator.ts) реалізують `Iterable<UserData>`. Конструктор кожного класу один раз читає весь файл і формує масив `UserData[]`. Генератор `[Symbol.iterator]()` повертає по одному об’єкту за допомогою `yield*`.

```typescript
// Приклад для src/main-iterate.ts
import { CsvIterator } from "./iterators/CsvIterator";

const users = new CsvIterator("./dist/users.csv");

for (const user of users) {
    console.log(user);
}
```

Повторний цикл по тому самому екземпляру використовує вже завантажені дані. Щоб прочитати оновлений файл, створіть новий екземпляр ітератора.

## Як додати новий формат

1. У `src/exporters/` створіть підклас `DataExporter`. Реалізуйте `render()` для форматування `this.data` і `save()` для запису `this.result`. За потреби перевизначте хуки.
2. Додайте екземпляр експортера до масиву `exporters` у [src/main.ts](src/main.ts). Послідовність кроків у `DataExporter.export()` залишається спільною.
3. Для читання нового формату створіть клас із `Iterable<UserData>` у `src/iterators/` і додайте цикл `for...of` у [src/main-iterate.ts](src/main-iterate.ts).

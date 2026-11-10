import fs from "node:fs/promises";
import { SpreadsheetFile, Workbook } from "@oai/artifact-tool";

const outputDir = "/Users/denispenzin/Documents/klar-mobile/outputs/expense_tracker_tz";
const outputPath = `${outputDir}/expense_tracker_mobile_tz.xlsx`;

const wb = Workbook.create();

const COLORS = {
  green: "#16A34A",
  darkGreen: "#166534",
  lightGreen: "#DCFCE7",
  blue: "#2563EB",
  lightBlue: "#DBEAFE",
  red: "#DC2626",
  lightRed: "#FEE2E2",
  amber: "#F59E0B",
  lightAmber: "#FEF3C7",
  gray: "#64748B",
  lightGray: "#F1F5F9",
  border: "#CBD5E1",
  white: "#FFFFFF",
  black: "#0F172A",
};

function addSheet(name) {
  const sheet = wb.worksheets.add(name);
  sheet.showGridLines = false;
  return sheet;
}

function write(sheet, address, rows) {
  sheet.getRange(address).values = rows;
}

function styleTitle(sheet, range) {
  const r = sheet.getRange(range);
  r.format.fill = { color: COLORS.darkGreen };
  r.format.font = { bold: true, color: COLORS.white, size: 16 };
  r.format.wrapText = true;
}

function styleHeader(sheet, range) {
  const r = sheet.getRange(range);
  r.format.fill = { color: COLORS.green };
  r.format.font = { bold: true, color: COLORS.white };
  r.format.wrapText = true;
  r.format.borders = { preset: "all", style: "thin", color: COLORS.border };
}

function styleTable(sheet, range) {
  const r = sheet.getRange(range);
  r.format.wrapText = true;
  r.format.borders = { preset: "all", style: "thin", color: COLORS.border };
  r.format.font = { color: COLORS.black, size: 10 };
}

function styleNote(sheet, range, color = COLORS.lightGreen) {
  const r = sheet.getRange(range);
  r.format.fill = { color };
  r.format.wrapText = true;
  r.format.borders = { preset: "outside", style: "thin", color: COLORS.border };
}

function setWidths(sheet, widths) {
  widths.forEach((width, index) => {
    sheet.getCell(0, index).format.columnWidth = width;
  });
}

const overview = addSheet("Overview");
write(overview, "A1:H1", [["ТЗ: Mobile Expense Tracker на Expo + React Native"]]);
overview.getRange("A1:H1").merge();
styleTitle(overview, "A1:H1");

write(overview, "A3:B13", [
  ["Проєкт", "Mobile-додаток для обліку витрат і доходів за макетом Figma"],
  ["Ціль навчання", "Навчитися поступово переносити mobile UI з Figma у React Native, потім підключити існуючий backend"],
  ["Головний принцип", "Один маленький блок за раз: спочатку static UI, потім navigation, mock data, форми, backend"],
  ["Frontend", "Expo SDK 56, React Native, Expo Router"],
  ["Backend", "Express + MongoDB, вже існує у /Users/denispenzin/Documents/ai-expense-tracker/backend"],
  ["Auth", "Register, login, me, logout, refresh; зараз backend працює через cookies"],
  ["Data", "Transaction: title, amount, category, type, userId, date"],
  ["MVP", "Auth + Home + Transactions + Add Transaction + Details + Categories + Statistics"],
  ["Не робити на старті", "Складні анімації, charts library, темну тему, reset password, budget backend, push notifications"],
  ["Як працювати", "Відкрий макет, вибери 1 екран або 1 компонент, прочитай документацію, зроби сам, потім попроси code review"],
  ["Готовий результат", "Працюючий mobile app з login/register, списком транзакцій, створенням, редагуванням, видаленням і summary"],
]);
styleTable(overview, "A3:B13");
styleNote(overview, "A15:H18", COLORS.lightAmber);
write(overview, "A15:H18", [[
  "Правило навчання",
  "Не проси AI писати код замість тебе. Використовуй AI як ментора: пояснити помилку, перевірити твій код, дати підказку, скласти наступне ДЗ. Якщо застряг - спочатку документація, потім Google/Stack Overflow, потім питання з конкретним кодом.",
  null, null, null, null, null, null,
]]);
overview.getRange("A15:H18").merge();
setWidths(overview, [22, 85, 16, 16, 16, 16, 16, 16]);

const roadmap = addSheet("Roadmap");
write(roadmap, "A1:H1", [["Навчальний roadmap по етапах"]]);
roadmap.getRange("A1:H1").merge();
styleTitle(roadmap, "A1:H1");
write(roadmap, "A3:H3", [["Етап", "Назва", "Ціль", "Що зробити", "Що тренувати", "Результат", "Приблизно", "Статус"]]);
const roadmapRows = [
  [0, "Підготовка", "Зрозуміти макет і стек", "Створити список екранів, кольори, компоненти, папки", "аналіз Figma, декомпозиція", "Є план і структура", "0.5-1 день", "Not Started"],
  [1, "Static UI Auth", "Верстати прості екрани", "Splash, Onboarding, Welcome, Login, Register", "View, Text, StyleSheet, Pressable, TextInput", "Auth UI без логіки", "4-6 днів", "Not Started"],
  [2, "Reusable UI", "Не дублювати стилі", "Button, Input, Screen, Card, TransactionItem", "props, component composition", "Є базовий UI kit", "2-3 дні", "Not Started"],
  [3, "Static Dashboard", "Зібрати основні екрани", "Home, Transactions, Add Transaction, Details", "ScrollView, FlatList, flexbox", "Готовий UI основного app", "5-8 днів", "Not Started"],
  [4, "Navigation", "Зробити переходи", "Expo Router stack, auth flow, tabs, dynamic route", "router.push, Link, params", "Екрани відкриваються", "2-4 дні", "Not Started"],
  [5, "Mock Data", "Оживити UI без backend", "Масив транзакцій, фільтри, summary, categories", "map, filter, reduce, sort", "App працює на фейкових даних", "3-5 днів", "Not Started"],
  [6, "Forms", "Навчитися вводити дані", "Login/Register/Add/Edit forms", "useState, validation, controlled inputs", "Форми працюють локально", "3-5 днів", "Not Started"],
  [7, "Backend API", "Підключити реальний backend", "fetch login/register/me/transactions/summary", "async/await, try/catch, loading/error", "Дані приходять з API", "5-8 днів", "Not Started"],
  [8, "CRUD", "Повний цикл транзакцій", "create/update/delete/details", "HTTP methods, optimistic refresh", "Можна керувати транзакціями", "4-6 днів", "Not Started"],
  [9, "Statistics", "Порахувати дані", "Income/expense totals, category totals, progress bars", "reduce, Object.entries, percentage", "Є базова статистика", "3-5 днів", "Not Started"],
  [10, "Polish", "Довести до нормального UX", "Empty, loading, error states, keyboard, spacing", "умовний рендеринг, UX", "App не виглядає сирим", "3-5 днів", "Not Started"],
];
write(roadmap, `A4:H${roadmapRows.length + 3}`, roadmapRows);
styleHeader(roadmap, "A3:H3");
styleTable(roadmap, `A4:H${roadmapRows.length + 3}`);
roadmap.freezePanes.freezeRows(3);
setWidths(roadmap, [8, 22, 35, 52, 40, 36, 16, 16]);

const docs = addSheet("Docs");
write(docs, "A1:F1", [["Де брати інформацію: тільки потрібна документація"]]);
docs.getRange("A1:F1").merge();
styleTitle(docs, "A1:F1");
write(docs, "A3:F3", [["Тема", "Коли читати", "Що саме шукати", "Офіційне джерело", "Практика", "Примітка"]]);
const docsRows = [
  ["Expo SDK 56", "Перед будь-якою Expo-зміною", "версія SDK, команди, router, assets", "https://docs.expo.dev/versions/v56.0.0/", "прочитати сторінку перед змінами", "Це головне правило з AGENTS.md"],
  ["Expo Router", "Коли робиш переходи", "file-based routing, Stack, Tabs, router.push", "https://docs.expo.dev/versions/v56.0.0/router/introduction/", "зробити 3 переходи між екранами", "Не починати з nested routing"],
  ["Tabs", "Коли робиш bottom navigation", "Tabs layout, icons, tabBar options", "https://docs.expo.dev/versions/v56.0.0/router/advanced/tabs/", "Home/Transactions/Add/Statistics/Profile", "Тільки після static screens"],
  ["React Native Core Components", "Кожен екран", "View, Text, Image, Pressable, TextInput", "https://reactnative.dev/docs/components-and-apis", "переписати 1 Figma блок через RN", "Не використовуй web HTML tags"],
  ["StyleSheet", "Коли пишеш стилі", "style object, reuse, naming", "https://reactnative.dev/docs/style", "винести стилі у StyleSheet.create", "CSS не 1:1 як у web"],
  ["Flexbox", "Коли не виходять відступи", "flexDirection, justifyContent, alignItems, gap", "https://reactnative.dev/docs/flexbox", "зверстати row/column/card", "Це головна тема для тебе"],
  ["TextInput", "Login/Register/Add forms", "value, onChangeText, secureTextEntry, keyboardType", "https://reactnative.dev/docs/textinput", "форма з 3 полями", "Працюй через controlled input"],
  ["FlatList", "Transactions list", "data, renderItem, keyExtractor, ListEmptyComponent", "https://reactnative.dev/docs/flatlist", "список 20 транзакцій", "Краще ніж map для довгих списків"],
  ["ScrollView", "Екрани з довгим контентом", "contentContainerStyle, keyboard", "https://reactnative.dev/docs/scrollview", "Home/Profile/Statistics", "Не замінює FlatList для великих списків"],
  ["React useState", "Форми та tabs", "state, setState, selected item", "https://react.dev/reference/react/useState", "selected category/type", "Найперший hook"],
  ["React useEffect", "API requests", "fetch on mount, dependencies, cleanup", "https://react.dev/reference/react/useEffect", "завантажити transactions", "Не клади все в один useEffect"],
  ["MDN Array map", "Рендер списків", "перетворити масив у UI", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map", "transactions.map", "Для маленьких списків"],
  ["MDN Array filter", "Пошук і фільтри", "income/expense/search", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter", "filter by type", "Комбінуй з includes"],
  ["MDN Array reduce", "Summary/statistics", "сума income/expense/category", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce", "totalIncome/totalExpense", "Ключовий метод для фінансів"],
  ["MDN fetch", "Backend", "GET/POST/PATCH/DELETE, headers, body", "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API", "login + get transactions", "Обов'язково try/catch"],
  ["HTTP status", "Помилки API", "200, 201, 204, 400, 401, 404, 500", "https://developer.mozilla.org/en-US/docs/Web/HTTP/Status", "показати error message", "401 = auth проблема"],
];
write(docs, `A4:F${docsRows.length + 3}`, docsRows);
styleHeader(docs, "A3:F3");
styleTable(docs, `A4:F${docsRows.length + 3}`);
docs.freezePanes.freezeRows(3);
setWidths(docs, [24, 30, 42, 64, 36, 36]);

const methods = addSheet("Methods");
write(methods, "A1:F1", [["Методи, патерни і що ними тренувати"]]);
methods.getRange("A1:F1").merge();
styleTitle(methods, "A1:F1");
write(methods, "A3:F3", [["Метод / патерн", "Для чого", "Де в app", "Міні-вправа", "Типова помилка", "Готово коли"]]);
const methodsRows = [
  ["component decomposition", "Розбити складний екран", "Home, Profile, Statistics", "винести BalanceCard і TransactionItem", "весь екран у 500 рядків", "компонент має 1 зрозумілу роль"],
  ["props", "Передавати дані в компонент", "TransactionItem, Button, Input", "title/amount/type у TransactionItem", "компонент сам знає всі дані", "компонент reusable"],
  ["useState", "Зберігати стан UI", "forms, selected tabs", "Expense/Income toggle", "змінювати змінну напряму", "UI реагує на setState"],
  ["controlled input", "Керувати формою", "Login, Register, Add", "value + onChangeText", "input без value", "дані форми є у state"],
  ["validation", "Перевіряти форму", "Login/Register/Add", "disabled button якщо empty", "відправляти пусті поля", "помилка видима під input"],
  ["conditional rendering", "Показувати різні стани", "loading/error/empty", "якщо transactions.length === 0", "порожній білий екран", "користувач бачить стан"],
  ["map", "Рендерити масив", "categories, quick actions", "category cards", "key=index без потреби", "є стабільний key"],
  ["filter", "Фільтрувати дані", "Transactions screen", "All/Income/Expense", "мутація original array", "фільтр не ламає source data"],
  ["reduce", "Рахувати totals", "Home, Statistics", "sum by type/category", "початкове значення забуте", "баланс правильний"],
  ["sort", "Впорядкувати дані", "Transactions, top categories", "sort by date/amount", "мутувати original array", "порядок очікуваний"],
  ["async/await", "Працювати з API", "login, fetch transactions", "await fetch + await json", "забути await", "дані приходять у state"],
  ["try/catch", "Ловити помилки", "всі API calls", "показати error", "silent fail", "помилка видима"],
  ["loading state", "Показати очікування", "API screens", "isLoading true/false", "кнопка натискається 10 разів", "кнопка disabled під час request"],
  ["dynamic route", "Відкрити details by id", "Transaction details", "transactions/[id]", "передавати весь object через route", "details знаходить item by id"],
  ["SafeAreaView", "Не залізати під status bar", "усі screens", "обгорнути screen", "контент під notch", "відступи нормальні на iPhone"],
  ["KeyboardAvoidingView", "Форми з клавіатурою", "Login/Register/Add", "input не ховається", "клавіатура закриває button", "форма usable"],
];
write(methods, `A4:F${methodsRows.length + 3}`, methodsRows);
styleHeader(methods, "A3:F3");
styleTable(methods, `A4:F${methodsRows.length + 3}`);
methods.freezePanes.freezeRows(3);
setWidths(methods, [26, 36, 32, 42, 42, 34]);

const api = addSheet("API");
write(api, "A1:H1", [["Backend API, який використовує mobile app"]]);
api.getRange("A1:H1").merge();
styleTitle(api, "A1:H1");
write(api, "A3:H3", [["Method", "Endpoint", "Auth", "Body / Query", "Для якого екрану", "Що робити на frontend", "Success", "Помилки"]]);
const apiRows = [
  ["POST", "/api/auth/register", "no", "{ email, password, username }", "Register", "відправити форму, після success перейти в Home", "200 user + cookies", "400 email exists, validation"],
  ["POST", "/api/auth/login", "no", "{ email, password }", "Login", "відправити форму, зберегти auth state", "200 user + cookies", "401 invalid email/password"],
  ["GET", "/api/auth/me", "yes", "-", "App start/Profile", "перевірити чи user авторизований", "200 user", "401 missing/expired token"],
  ["POST", "/api/auth/logout", "yes", "-", "Profile", "очистити auth state і перейти Login", "204 empty", "401 auth"],
  ["POST", "/api/auth/refresh", "cookie/session", "-", "API layer", "оновити session коли access expired", "200 message", "401 refresh expired"],
  ["GET", "/api/transaction", "yes", "?page=1&perPage=10&type=expense&search=food", "Transactions/Home", "завантажити список", "200 array", "401, validation"],
  ["GET", "/api/transaction/summary", "yes", "-", "Home", "показати income/expense/balance", "200 totals", "401"],
  ["GET", "/api/transaction/:transactionId", "yes", "-", "Details", "завантажити одну транзакцію", "200 transaction", "404 not found"],
  ["POST", "/api/transaction", "yes", "{ title, amount, category, type }", "Add Transaction", "створити expense/income", "201 transaction", "400 validation, 401"],
  ["PATCH", "/api/transaction/:transactionId", "yes", "{ title, amount, category, type }", "Edit Transaction", "оновити транзакцію", "200 transaction", "404 not found"],
  ["DELETE", "/api/transaction/:transactionId", "yes", "-", "Details", "видалити і повернутись назад", "200 transaction", "404 not found"],
];
write(api, `A4:H${apiRows.length + 3}`, apiRows);
styleHeader(api, "A3:H3");
styleTable(api, `A4:H${apiRows.length + 3}`);
styleNote(api, `A${apiRows.length + 5}:H${apiRows.length + 8}`, COLORS.lightRed);
write(api, `A${apiRows.length + 5}:H${apiRows.length + 8}`, [[
  "Mobile auth note",
  "Backend зараз читає auth із cookies. Для React Native треба окремо вирішити: або правильно працювати з cookie storage, або змінити backend, щоб login/register повертали tokens у JSON, а mobile зберігав їх у SecureStore. Це окрема backend task перед повним підключенням API.",
  null, null, null, null, null, null,
]]);
api.getRange(`A${apiRows.length + 5}:H${apiRows.length + 8}`).merge();
api.freezePanes.freezeRows(3);
setWidths(api, [10, 34, 14, 46, 26, 48, 24, 34]);

const models = addSheet("Data Models");
write(models, "A1:G1", [["Дані, mock objects і правила полів"]]);
models.getRange("A1:G1").merge();
styleTitle(models, "A1:G1");
write(models, "A3:G3", [["Model", "Field", "Type", "Required", "Example", "Frontend use", "Backend note"]]);
const modelRows = [
  ["User", "_id", "string", "yes", "665f...", "key/user id", "Mongo ObjectId"],
  ["User", "username", "string", "yes", "Alex Morgan", "Profile/Home greeting", "min 8 у validation"],
  ["User", "email", "string", "yes", "alex@mail.com", "Login/Profile", "unique"],
  ["Transaction", "_id", "string", "yes", "665f...", "key/details route", "Mongo ObjectId"],
  ["Transaction", "title", "string", "yes", "Groceries", "item title/note", "3-60 chars"],
  ["Transaction", "amount", "number", "yes", "82.4", "money amount", "1-9999999"],
  ["Transaction", "category", "string", "yes", "Food", "category badge/icon", "3-30 chars"],
  ["Transaction", "type", "income|expense", "yes", "expense", "color/filter/sign", "enum"],
  ["Transaction", "date", "Date/string", "auto", "2026-06-25", "group/sort", "default Date.now"],
  ["Category local", "name", "string", "yes", "Food", "selector/grid", "поки frontend-only"],
  ["Category local", "type", "income|expense", "yes", "expense", "filter categories", "можна додати backend пізніше"],
  ["Category local", "color", "string", "no", "#16A34A", "icon background", "frontend-only"],
  ["Category local", "icon", "string", "no", "shopping-cart", "icon name", "frontend-only"],
];
write(models, `A4:G${modelRows.length + 3}`, modelRows);
styleHeader(models, "A3:G3");
styleTable(models, `A4:G${modelRows.length + 3}`);
write(models, `A${modelRows.length + 6}:G${modelRows.length + 12}`, [
  ["Mock transaction example", null, null, null, null, null, null],
  ['{ id: "1", title: "Groceries", category: "Food", amount: 82.4, type: "expense", date: "2026-06-25" }', null, null, null, null, null, null],
  ['{ id: "2", title: "Salary", category: "Salary", amount: 2600, type: "income", date: "2026-06-25" }', null, null, null, null, null, null],
]);
models.getRange(`A${modelRows.length + 6}:G${modelRows.length + 6}`).merge();
models.getRange(`A${modelRows.length + 7}:G${modelRows.length + 7}`).merge();
models.getRange(`A${modelRows.length + 8}:G${modelRows.length + 8}`).merge();
styleNote(models, `A${modelRows.length + 6}:G${modelRows.length + 8}`, COLORS.lightBlue);
models.freezePanes.freezeRows(3);
setWidths(models, [22, 22, 20, 14, 30, 36, 36]);

const tasks = addSheet("Tasks");
write(tasks, "A1:M1", [["Детальні задачі по макету: виконуй поступово"]]);
tasks.getRange("A1:M1").merge();
styleTitle(tasks, "A1:M1");
write(tasks, "A3:M3", [["ID", "Phase", "Task", "Screen/Feature", "Goal", "Detailed requirements", "Components", "Methods to practice", "Documentation", "Acceptance criteria", "Estimate", "Status", "Notes"]]);
const taskRows = [
  ["T01", "Setup", "Перевірити структуру Expo project", "Project", "Зрозуміти де лежать файли", "Відкрити app folder, package.json, перевірити чи є Expo Router, знайти entry layout", "project files", "читання структури, naming", "Expo SDK 56 docs; Expo Router intro", "Ти можеш пояснити, де створювати screens/components", "30-60m", "Not Started", "Без коду, тільки огляд"],
  ["T02", "Setup", "Виписати design tokens з Figma", "Design system", "Не вгадувати стилі", "Записати primary green, red, gray, background, font sizes, radius, spacing 4/8/12/16/24", "theme/colors", "декомпозиція дизайну", "React Native Style docs", "Є файл або нотатка з кольорами/spacing", "1h", "Not Started", "Можна зробити constants/theme.js"],
  ["T03", "Setup", "Створити список екранів і порядок", "Navigation plan", "Не загубитися в app", "Виписати Splash, Onboarding, Welcome, Login, Register, Home, Add, Categories, Transactions, Details, Statistics, Budget, Profile, Notifications", "route map", "planning", "Expo Router intro", "Є порядок реалізації", "30m", "Not Started", ""],
  ["T04", "UI Auth", "Splash Screen", "Splash", "Центрування і базовий screen layout", "Білий фон, зелений logo icon по центру, назва Spendly внизу, safe area", "Screen, LogoMark", "flex, justifyContent, alignItems", "View, Text, StyleSheet, SafeAreaView", "Виглядає як у макеті на iPhone screen", "1-2h", "Not Started", "Без навігації"],
  ["T05", "UI Auth", "Onboarding top card", "Onboarding", "Навчитися робити card", "Світло-зелена картка, всередині mock finance card/illustration, radius, padding", "Card", "borderRadius, padding, nested views", "View, StyleSheet, Flexbox", "Картка має правильний розмір і відступи", "2-3h", "Not Started", ""],
  ["T06", "UI Auth", "Onboarding text/button", "Onboarding", "Зібрати екран повністю", "Title Track your money easily, description, green Get Started button", "Button", "textAlign, fontWeight, Pressable", "Text, Pressable docs", "Кнопка натискається і робить console.log", "1-2h", "Not Started", ""],
  ["T07", "Reusable UI", "Primary Button component", "Shared UI", "Не дублювати кнопки", "Props: title, onPress, variant primary/dark/outline, disabled", "AppButton", "props, conditional style", "Pressable, React props", "Одна кнопка працює на 3 screens", "2h", "Not Started", ""],
  ["T08", "UI Auth", "Welcome/Auth choice UI", "Welcome", "Кілька кнопок і logo", "Logo, title Welcome to Spendly, description, Google/Apple/Create account, Login link", "AppButton, LogoMark", "column layout, gap", "View, Text, Pressable", "Екран відповідає макету", "2-4h", "Not Started", ""],
  ["T09", "Reusable UI", "Input component", "Shared UI", "Підготувати форми", "Props: label, value, onChangeText, placeholder, secureTextEntry, error, icon optional", "AppInput", "controlled input, props", "TextInput docs", "Input використовується в Login і Register", "2-3h", "Not Started", ""],
  ["T10", "UI Auth", "Login static layout", "Login", "Зверстати форму", "Back icon, title, subtitle, email/password inputs, forgot password, sign in, create account link", "AppInput, AppButton", "KeyboardAvoidingView, TextInput", "TextInput, KeyboardAvoidingView", "Все видно з відкритою клавіатурою", "3-5h", "Not Started", ""],
  ["T11", "Forms", "Login local validation", "Login", "Почати логіку форм", "email не пустий, password не пустий, min 8, disabled button, error text", "LoginForm", "useState, trim, conditional rendering", "useState docs", "Неможливо submit empty form", "2-3h", "Not Started", "Поки без backend"],
  ["T12", "UI Auth", "Register static layout", "Register", "Повторити форму", "Name, email, password, confirm password, Sign up, sign in link", "AppInput, AppButton", "reuse components", "TextInput, StyleSheet", "Register візуально готовий", "3-5h", "Not Started", ""],
  ["T13", "Forms", "Register validation", "Register", "Закріпити controlled inputs", "username min 8, email includes @, password min 8, confirm match", "RegisterForm", "useState, boolean validation", "useState docs", "Показує зрозумілі помилки", "2-4h", "Not Started", ""],
  ["T14", "Dashboard UI", "Home Header", "Home", "Почати складний screen малим блоком", "Avatar green circle, greeting, username, notification icon", "HomeHeader", "row layout, alignItems", "Flexbox docs", "Header окремий компонент", "1-2h", "Not Started", ""],
  ["T15", "Dashboard UI", "Balance Card", "Home", "Верстати фінансову картку", "Green card, total balance, income, expense, balance blocks", "BalanceCard", "nested flex, spacing, color meaning", "View, Text, StyleSheet", "Картка схожа на макет і reusable", "3-4h", "Not Started", ""],
  ["T16", "Dashboard UI", "Quick Actions", "Home", "Робити ряд кнопок", "Expense, Income, Categories, Budget icons/cards", "QuickAction", "map, Pressable, props", "Pressable, map docs", "4 actions рендеряться з масиву", "2-3h", "Not Started", ""],
  ["T17", "Dashboard UI", "Transaction Item component", "Home/Transactions", "Один reusable item для списків", "Icon, category/title, subtitle/date, amount, color by type", "TransactionItem", "props, conditional style", "Text, Pressable, ternary", "Income green, expense red", "2-3h", "Not Started", ""],
  ["T18", "Mock Data", "Створити mock transactions", "Data", "Оживити Home", "10-15 items з income/expense/category/date", "mock/transactions", "arrays, objects", "MDN Array basics", "Home показує реальні mock rows", "1h", "Not Started", ""],
  ["T19", "Mock Data", "Порахувати summary", "Home", "Навчитися reduce", "totalIncome, totalExpense, balance на основі mock transactions", "summary helper", "filter, reduce", "MDN filter/reduce", "Суми збігаються вручну", "2h", "Not Started", ""],
  ["T20", "Dashboard UI", "Home screen full static", "Home", "Зібрати dashboard", "ScrollView, header, balance, actions, recent transactions, bottom space", "HomeScreen", "composition, ScrollView", "ScrollView docs", "Home не ламається на маленькому екрані", "4-6h", "Not Started", ""],
  ["T21", "Transactions UI", "Transactions header/search", "Transactions", "Зробити список із пошуком", "Title, search input, chips All/Income/Expense/This Month", "SearchInput, FilterChip", "useState, conditional style", "TextInput, Pressable", "Selected chip має active style", "3-4h", "Not Started", ""],
  ["T22", "Transactions UI", "Transactions FlatList", "Transactions", "Навчитися FlatList", "List grouped visually by date or simple list first, empty state", "TransactionItem", "FlatList, keyExtractor", "FlatList docs", "Працює список 20+ items", "3-5h", "Not Started", ""],
  ["T23", "Mock Data", "Search/filter transactions", "Transactions", "Тренувати filter/includes", "Фільтр по type і search по title/category", "filter helpers", "filter, includes, toLowerCase", "MDN filter, String includes", "Search не чутливий до регістру", "2-3h", "Not Started", ""],
  ["T24", "Forms", "Add Transaction static", "Add Transaction", "Зверстати форму транзакції", "Expense/Income segmented control, amount, category, date, note/title, save button", "SegmentedControl, AppInput", "form layout, selected state", "TextInput, Pressable", "Форма повністю виглядає як макет", "4-6h", "Not Started", ""],
  ["T25", "Forms", "Add Transaction validation", "Add Transaction", "Навчитися створювати object", "amount required number > 0, category required, title min 3, type selected", "AddTransactionForm", "Number(), trim, validation object", "MDN Number, useState", "Save робить console.log valid object", "3-4h", "Not Started", ""],
  ["T26", "Navigation", "Підключити basic routes", "Navigation", "Зробити переходи між auth screens", "Splash/Onboarding/Welcome/Login/Register", "Expo Router files", "router.push, Link", "Expo Router docs", "Кожен auth screen відкривається", "3-5h", "Not Started", "Перед цим читати Expo v56 docs"],
  ["T27", "Navigation", "Bottom Tabs", "App shell", "Зробити основну навігацію", "Home, Transactions, Add, Statistics, Profile", "Tabs layout", "file-based routing, tab icons", "Expo Tabs docs", "Tabs працюють і active tab видно", "3-5h", "Not Started", ""],
  ["T28", "Navigation", "Transaction Details route", "Details", "Відкрити details by id", "Press on TransactionItem -> /transactions/[id], find transaction by id", "DetailsScreen", "params, find", "Expo dynamic routes", "Details показує правильну транзакцію", "3-4h", "Not Started", ""],
  ["T29", "Details UI", "Transaction Details layout", "Details", "Зверстати details", "Category icon, amount, type, date, payment method placeholder, note, edit/delete buttons", "DetailsRow, AppButton", "layout, props", "View, Text, Pressable", "Екран відповідає макету", "3-5h", "Not Started", ""],
  ["T30", "Categories UI", "Categories screen", "Categories", "Grid категорій", "Expense/Income tabs, category cards Food/Transport/Shopping/Salary/Freelance", "CategoryCard", "map, filter, flexWrap", "Flexbox, map/filter", "Grid не ламається", "3-5h", "Not Started", ""],
  ["T31", "Categories UI", "Add Category screen", "Add Category", "Форма категорії", "Name input, icon picker placeholder, color dots, type expense/income, create button", "ColorDot, IconOption", "selected state, map", "Pressable, useState", "Create робить console.log category", "3-5h", "Not Started", ""],
  ["T32", "Statistics UI", "Statistics static layout", "Statistics", "Побудувати екран статистики", "Period chips Week/Month/Year, income/expense chart placeholder, top spending categories", "ProgressBar", "layout, reusable bars", "View, StyleSheet", "Без library, тільки View bars", "4-6h", "Not Started", ""],
  ["T33", "Statistics Logic", "Category totals", "Statistics", "Порахувати витрати по категоріях", "reduce transactions into { Food: 120, Transport: 45 }", "stats helpers", "reduce, Object.entries, sort", "MDN reduce, Object.entries", "Top categories sorted desc", "3-4h", "Not Started", ""],
  ["T34", "Budget UI", "Budget screen static", "Budget", "Зверстати додатковий screen", "Monthly budget card, spent/remaining, category budgets, create budget button", "BudgetCard, ProgressBar", "percentage, progress width", "StyleSheet, Flexbox", "Progress bars пропорційні", "4-6h", "Not Started", "Можна відкласти після MVP"],
  ["T35", "Profile UI", "Profile screen static", "Profile", "Меню налаштувань", "Avatar, name, email, rows Account/Currency/Categories/Export/Notifications/Security/Logout", "ProfileMenuItem", "map, icons placeholder", "Pressable, map", "Меню рендериться з масиву", "3-4h", "Not Started", ""],
  ["T36", "Notifications UI", "Notifications screen", "Notifications", "Зробити простий список alerts", "Budget warning, income added, weekly summary, recurring payment", "NotificationItem", "FlatList/map, conditional icon colors", "FlatList or map", "4 notifications як у макеті", "2-3h", "Not Started", "Може бути mock-only"],
  ["T37", "API Prep", "Створити API helper", "Backend", "Не писати fetch в кожному screen", "baseUrl, request function, handle json/error", "apiClient", "fetch, async/await, try/catch", "MDN fetch", "Є одна функція request()", "3-5h", "Not Started", "Врахувати IP для Expo device"],
  ["T38", "API Auth", "Login API", "Login", "Підключити backend login", "POST /api/auth/login, loading, error, success navigate Home", "authService", "async/await, loading state", "fetch, HTTP status", "Login працює з backend", "4-6h", "Not Started", "Cookie issue може потребувати backend change"],
  ["T39", "API Auth", "Register API", "Register", "Підключити register", "POST /api/auth/register, validation errors, success auth state", "authService", "try/catch, error message", "fetch, backend validation", "Register створює user", "4-6h", "Not Started", ""],
  ["T40", "API Auth", "Get current user", "App/Profile", "Відновити сесію", "GET /api/auth/me on app start, show Profile data", "authStore/state", "useEffect, loading screen", "useEffect, fetch", "Refresh app не губить user якщо session valid", "4-6h", "Not Started", ""],
  ["T41", "API Transactions", "Fetch transactions", "Transactions/Home", "Підключити список", "GET /api/transaction?page=1&perPage=10, render FlatList", "transactionService", "useEffect, state", "fetch, FlatList", "Список з MongoDB видно в app", "4-6h", "Not Started", ""],
  ["T42", "API Transactions", "Fetch summary", "Home", "Підключити dashboard totals", "GET /api/transaction/summary, show income/expense/balance", "summaryService", "loading/error", "fetch, useEffect", "BalanceCard показує backend totals", "2-4h", "Not Started", ""],
  ["T43", "API Transactions", "Create transaction", "Add Transaction", "Зберігати нову транзакцію", "POST /api/transaction with title, amount, category, type; після success clear form і перейти", "transactionService", "POST body, JSON.stringify", "MDN fetch POST", "Нова транзакція з'являється в списку", "4-6h", "Not Started", ""],
  ["T44", "API Transactions", "Delete transaction", "Details", "Видаляти запис", "DELETE /api/transaction/:id, confirm modal optional, navigate back", "delete handler", "DELETE method, state refresh", "fetch, HTTP status", "Item зникає після delete", "3-4h", "Not Started", ""],
  ["T45", "API Transactions", "Edit transaction", "Edit/Add form", "Оновлювати запис", "Pre-fill form by id, PATCH /api/transaction/:id, return details", "EditTransactionForm", "PATCH, controlled inputs", "fetch PATCH", "Зміни зберігаються в backend", "5-8h", "Not Started", ""],
  ["T46", "UX States", "Loading states", "All API screens", "Користувач бачить очікування", "buttons disabled, loading text/spinner placeholder", "Loading", "conditional rendering", "React conditional rendering", "Немає подвійних submit", "2-3h", "Not Started", ""],
  ["T47", "UX States", "Error states", "All API screens", "Показувати помилки нормально", "error text near form/list, retry button for lists", "ErrorMessage", "try/catch, error state", "HTTP status docs", "Помилка не ховається в console only", "2-4h", "Not Started", ""],
  ["T48", "UX States", "Empty states", "Transactions/Stats", "Не показувати пустий екран", "No transactions yet, Add first transaction button", "EmptyState", "conditional rendering", "FlatList ListEmptyComponent", "Порожній список має CTA", "2-3h", "Not Started", ""],
  ["T49", "Polish", "Responsive checks", "All screens", "Перевірити різні екрани", "iPhone small/large, Android optional, keyboard open", "screens", "SafeArea, ScrollView", "Expo Go testing docs", "Немає обрізаного тексту", "3-5h", "Not Started", ""],
  ["T50", "Final", "Code review checklist", "Project", "Закріпити навчання", "Перевірити naming, components, repeated styles, unused code, console.log", "whole app", "self-review", "React Native docs as needed", "Можеш пояснити кожен файл", "2-4h", "Not Started", "Після цього проси мене review"],
];
write(tasks, `A4:M${taskRows.length + 3}`, taskRows);
styleHeader(tasks, "A3:M3");
styleTable(tasks, `A4:M${taskRows.length + 3}`);
tasks.freezePanes.freezeRows(3);
tasks.freezePanes.freezeColumns(1);
setWidths(tasks, [8, 18, 28, 22, 34, 58, 32, 36, 42, 52, 14, 16, 34]);
tasks.getRange(`L4:L${taskRows.length + 3}`).dataValidation = { rule: { type: "list", values: ["Not Started", "In Progress", "Done", "Blocked"] } };

const practice = addSheet("Daily Practice");
write(practice, "A1:H1", [["Щоденний формат роботи і контроль прогресу"]]);
practice.getRange("A1:H1").merge();
styleTitle(practice, "A1:H1");
write(practice, "A3:H3", [["День", "Фокус", "Конкретна задача", "Що читати", "Що написати самому", "Самоперевірка", "Коли питати AI", "Статус"]]);
const practiceRows = [
  [1, "Старт", "Огляд проекту + design tokens", "Expo v56 overview, RN Style", "нічого або theme file", "можеш пояснити структуру", "тільки якщо не розумієш структуру", "Not Started"],
  [2, "Splash", "Зверстати Splash", "View/Text/StyleSheet/Flexbox", "Splash screen", "logo centered", "після власної спроби", "Not Started"],
  [3, "Onboarding", "Top card + text + button", "Pressable, Flexbox", "Onboarding screen", "відступи схожі на макет", "якщо не виходить card layout", "Not Started"],
  [4, "Reusable Button", "Створити AppButton", "Pressable, props", "Button variants", "нема дубляжу кнопок", "попросити review props", "Not Started"],
  [5, "Welcome", "Auth choice screen", "View/Text/Pressable", "Welcome UI", "усі кнопки однакові", "якщо не розумієш layout", "Not Started"],
  [6, "Input", "Створити AppInput", "TextInput", "Input component", "value/onChangeText працює", "якщо secureTextEntry не працює", "Not Started"],
  [7, "Login", "Login UI + local state", "useState, TextInput", "Login form", "disabled button works", "показати код на review", "Not Started"],
  [8, "Register", "Register UI + validation", "useState", "Register form", "passwords match check", "після власної валідації", "Not Started"],
  [9, "Home header/card", "HomeHeader + BalanceCard", "Flexbox", "2 components", "компоненти приймають props", "якщо spacing ламається", "Not Started"],
  [10, "Transactions item", "TransactionItem + mock data", "map/filter/reduce", "mock list", "amount color by type", "попросити review компонента", "Not Started"],
  [11, "Home full", "Зібрати Home", "ScrollView", "Home screen", "не обрізається контент", "якщо ScrollView не працює", "Not Started"],
  [12, "Transactions", "Search + filters + FlatList", "FlatList, filter", "Transactions screen", "search case-insensitive", "якщо FlatList warning", "Not Started"],
  [13, "Add form", "Add Transaction form", "TextInput, useState", "Add form", "console.log valid object", "якщо validation confused", "Not Started"],
  [14, "Navigation", "Basic routes + tabs", "Expo Router docs", "navigation files", "усі переходи працюють", "після читання Expo docs", "Not Started"],
];
write(practice, `A4:H${practiceRows.length + 3}`, practiceRows);
styleHeader(practice, "A3:H3");
styleTable(practice, `A4:H${practiceRows.length + 3}`);
practice.freezePanes.freezeRows(3);
setWidths(practice, [8, 18, 38, 32, 34, 36, 42, 16]);

// Consistent alignment and row heights across all sheets.
for (const sheet of [overview, roadmap, docs, methods, api, models, tasks, practice]) {
  const used = sheet.getUsedRange();
  used.format.wrapText = true;
  used.format.verticalAlignment = "Top";
  used.format.autofitRows();
}

// Compact quality checks.
const taskCheck = await wb.inspect({
  kind: "table",
  sheetId: "Tasks",
  range: "A1:M12",
  include: "values",
  tableMaxRows: 12,
  tableMaxCols: 13,
  maxChars: 4000,
});
console.log(taskCheck.ndjson);

const errorScan = await wb.inspect({
  kind: "match",
  searchTerm: "#REF!|#DIV/0!|#VALUE!|#NAME\\?|#N/A",
  options: { useRegex: true, maxResults: 100 },
  summary: "final formula error scan",
  maxChars: 2000,
});
console.log(errorScan.ndjson);

for (const sheetName of ["Overview", "Roadmap", "Tasks", "Docs", "API", "Daily Practice"]) {
  const blob = await wb.render({ sheetName, autoCrop: "all", scale: 1, format: "png" });
  const bytes = new Uint8Array(await blob.arrayBuffer());
  await fs.writeFile(`${outputDir}/preview_${sheetName.replaceAll(" ", "_")}.png`, bytes);
}

await fs.mkdir(outputDir, { recursive: true });
const xlsx = await SpreadsheetFile.exportXlsx(wb);
await xlsx.save(outputPath);

console.log(`Saved ${outputPath}`);

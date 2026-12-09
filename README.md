# FindMyCampus
A university Lost & Found application, built as a real React/Vite project. Arabic RTL interface, responsive design, 23 fictional reports, real item photos (phone photos from Wikimedia Commons, see Photo credits) and detailed campus locations (building, floor, room).

## Quick start
Install Node.js 20.19+ or 22.12+ (a current LTS is recommended). Extract the ZIP, open the findmycampus folder in VS Code, then open Terminal:
```bash
npm install
npm run dev
```
Open the localhost address shown by Vite (usually http://localhost:5173).
```bash
npm test
npm run build
npm run preview
```
Do not open index.html directly: Vite compiles JSX and serves the application.

## Structure
- index.html: HTML document, metadata, root element.
- src/main.jsx: mounts React and configures BrowserRouter.
- src/App.jsx: routes, reports state, notifications and layout.
- src/components/: reusable navigation, footer, cards, search, stats, dialogs, toast.
- src/pages/: Home, Browse, Report (also Edit), Details, MyReports, About, NotFound.
- src/hooks/useReports.js: fetches seed reports, reads and writes LocalStorage.
- src/utils/items.js: categories, buildings with their floors and rooms, place labels, status, statistics, filters and sort.
- src/utils/itemMatching.js: transparent weighted similarity.
- src/utils/validation.js: validates form and compresses uploaded photos.
- src/styles/: global, components, pages and responsive CSS.
- public/data/items.json: 23 fictional seed reports.
- public/images/: real item photos (JPEG, 900px wide), credited below.
- tests/: Node unit tests.

## How the technologies work together
HTML defines the document and mount point. React generates semantic HTML using JSX and reusable components. CSS applies the visual identity and responsive grid. JavaScript handles data, validation, filtering, events and asynchronous fetch. Vite bundles the modules, React Router changes pages without full reloads, Lucide provides icons, Framer Motion animates component entry. All libraries are npm dependencies rather than CDN scripts.

## Data flow
App loads useReports once. The hook reads LocalStorage; when the storage key is missing, it fetches public/data/items.json and saves it. App passes the array and save function to each page. A form builds a report, validates it, then saves a new array. React state updates and the dashboard, directory and statistics rerender. The edit and delete operations create new arrays with map and filter. The save function first writes the full array, then updates state; if storage fails it reports an error instead of pretending success. Uploaded images use FileReader, Image and canvas to resize/compress before being stored as a data URL.
User identity is the fixed local demonstration ID. There is no account login, server database or real email delivery service. The contact button opens the user's mail or phone application. Demo contacts are fictional. No data is shared between different browsers/devices. Clear the key findmycampus-reports-ar-v3 in browser developer tools to reset demo data.

## Campus locations
Each report stores the building in `location` plus an optional `floor` and `spot`. Buildings are configured in src/utils/items.js:
- كلية الحاسبات وتقنية المعلومات, كلية الهندسة, كلية العلوم: الدور الأرضي (rooms L0-1 to L0-20), الدور الأول (H1-1 to H1-20), الدور الثاني (H2-1 to H2-20). Each floor also offers الممرات and المصلى.
- المكتبة المركزية: floors only, no classrooms.
- Other places (مركز الطلاب، الصالة الرياضية، ...): building only.
Floor and spot are optional in the report form. Filters and matching use the building; the text search also matches floor and room.

## Matching algorithm
Compare opposite report types, excluding returned candidates and the current report. Add 30 points for the same category, 20 for the same location, 25 for a common title word, 15 for a shared description keyword longer than 3 characters, and 10 for dates within seven days. Sort descending and display up to four candidates scoring at least 45. The score is a heuristic, not AI or proof of ownership.

## Demonstration
1. Home: explain live statistics and category links.
2. Browse: search سماعات, choose موجود and المكتبة المركزية. Then search L0-7 to find a report by room code.
3. Open سماعات لاسلكية, show potential matches and contact dialog.
4. Create a lost or found item with a small image, valid date and email.
5. Refresh to demonstrate persistence.
6. My reports: edit it, mark it returned and delete it after confirmation.
7. Resize for mobile and show the Help page.

## Deployment
The production output is dist/. A static host should serve index.html for unknown paths so React Router can resolve deep links. The configuration assumes deployment at the domain root. LocalStorage does not provide authentication, access control or shared multi-user data; a production deployment would need a backend, database, accounts, private contact handling and secure image storage.

## Photo credits
Item photos are real, everyday photographs of objects (no people) taken with mobile phones, from Wikimedia Commons, resized to 900px wide. Each is used under the license shown; photos under CC BY-SA remain under that license.
- bag.jpg: "A school Bag.jpg" by Manhyia, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:A_school_Bag.jpg
- bottle.jpg: "Niksun stainless steel water bottle.jpg" by Jonathan Schilling, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:Niksun_stainless_steel_water_bottle.jpg
- calculator.jpg: "Ohio Graduation Test Senario SC-121 scientific calculator (53917379468).jpg" by Dan Keck, CC0, https://commons.wikimedia.org/wiki/File:Ohio_Graduation_Test_Senario_SC-121_scientific_calculator_(53917379468).jpg
- cap.jpg: "Cornell University baseball cap.jpg" by Jonathan Schilling, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:Cornell_University_baseball_cap.jpg
- car-keys.jpg: "Car Keys 1.jpg" by Gaurav Dhwaj Khadka, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:Car_Keys_1.jpg
- charger.jpg: "Onn 65W Laptop Charger with 10 Interchangeable Tips, 10 ft Cord, Gray.jpg" by 매일 누군가가 도둑맞을 때마다, CC0, https://commons.wikimedia.org/wiki/File:Onn_65W_Laptop_Charger_with_10_Interchangeable_Tips,_10_ft_Cord,_Gray.jpg
- earbuds.jpg: "Fifth-generation AirPods in their charging case.jpg" by Cheeseburgahhh, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:Fifth-generation_AirPods_in_their_charging_case.jpg
- glasses.jpg: "Glasses black.jpg" by عدنان حليم, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:Glasses_black.jpg
- headphones.jpg: "Headphones on desk.jpg" by Lirazelf, CC BY-SA 3.0, https://commons.wikimedia.org/wiki/File:Headphones_on_desk.jpg
- keys.jpg: "Various keys on keyring.jpg" by Pittigrilli, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:Various_keys_on_keyring.jpg
- laptop.jpg: "Macbook Air 2020 (M1).jpg" by Jelican9, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:Macbook_Air_2020_(M1).jpg
- lunch-box.jpg: "Box-veggies-and-two-apples.jpg" by Hay Kranen, CC0, https://commons.wikimedia.org/wiki/File:Box-veggies-and-two-apples.jpg
- mouse.jpg: "Computer mouse 1 2015-02-28.JPG" by FASTILY, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:Computer_mouse_1_2015-02-28.JPG
- notebook.jpg: "Small blue notepad - 8 x 11 cm - D.jpg" by Fructibus, CC0, https://commons.wikimedia.org/wiki/File:Small_blue_notepad_-_8_x_11_cm_-_D.jpg
- pencil-case.jpg: "Astuccio scolastico.jpg" by Maupao70, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:Astuccio_scolastico.jpg
- sports-bag.jpg: "Sports bag Lincs Schools F.A.jpg" by Magicman0361, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:Sports_bag_Lincs_Schools_F.A.jpg
- tablet.jpg: "Samsung Tablet Case.jpg" by Wiki.cullin, CC BY 4.0, https://commons.wikimedia.org/wiki/File:Samsung_Tablet_Case.jpg
- usb.jpg: "USB flash drive, 1TB.jpg" by EU+Mexico, CC0, https://commons.wikimedia.org/wiki/File:USB_flash_drive,_1TB.jpg
- wallet.jpg: "An old wallet with brown color.jpg" by Pauloleong2002, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:An_old_wallet_with_brown_color.jpg

## Testing
See TESTING.md for verified checks and limitations. See PRESENTATION.md for the speaking script and professor questions.

## النسخة العربية
جميع صفحات الموقع والبلاغات الافتراضية والأزرار ورسائل الخطأ باللغة العربية مع اتجاه RTL. بقيت أسماء المتغيرات والمكتبات بالإنجليزية لتسهيل قراءة الكود وشرح التقنيات. تستخدم هذه النسخة مفتاح تخزين منفصلًا لتجنب خلط البيانات الإنجليزية القديمة بالعربية.

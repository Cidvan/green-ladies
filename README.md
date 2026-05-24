Green Ladies Website.

Hello guys, ito yung guide para ma run yung Green Ladies website sa laptop or PC niyo.

Need muna i install.

Node.js LTS.
Git.
pnpm.

Kapag wala pa kayong pnpm, run niyo ito.

npm install -g pnpm

Paano i run yung website.

Open PowerShell or terminal.
Punta kayo sa project folder.

cd C:\SIPP

Install muna ng dependencies.

pnpm install

Then run yung Green Ladies website.

pnpm --filter @workspace/green-ladies dev

Kapag running na, open niyo ito sa browser.

http://localhost:5173

<img width="1344" height="244" alt="Diseño sin título (1)" src="https://github.com/user-attachments/assets/462bd964-55c3-4025-85e3-ff0231c931db" />

![GitHub last commit](https://img.shields.io/github/last-commit/ChoiceZero/QuickeR-Web?style=for-the-badge&labelColor=101418&color=9ccbfb)
![GitHub Repo stars](https://img.shields.io/github/stars/ChoiceZero/QuickeR-Web?style=for-the-badge&labelColor=101418&color=b9c8da)
![GitHub repo size](https://img.shields.io/github/repo-size/ChoiceZero/QuickeR-Web?style=for-the-badge&labelColor=101418&color=d3bfe6)
[![Ko-Fi donate](https://img.shields.io/badge/TIP-BuyMeACoffee?style=for-the-badge&logo=buymeacoffee&logoColor=ffffff&label=BuyMeACoffee&labelColor=101418&color=f16061&link=https://buymeacoffee.com/choicezero)](https://buymeacoffee.com/choicezero)
# QuickeR-Web - Create QRs quicker!

QuickeR-Web is a platform that lets you create QR codes but without accounts, limits, ads or purchases. It also doesn't collect any personal data, analytics, telemetry or other kind of info. It was primarily created out of pure spite, as most other websites have shitty practices to get the most revenue out of users. Besides, the code has mostly been written by hand, about a 15% of the entire project has been written by AI.



## Features

- Cross platform.
- Creates QRs from these types:

| Type                          | Support   |
| ----------------------------- | --------- |
| Plain text                    | ✅        |
| URL/Link                      | ✅        |
| Social Media & Messenger      | ❌        |
| Wifi                          | ✅        |
| Email                         | ✅        |
| SMS                           | ✅        |
| Phone number                  | ✅        |
| Location                      | ✅        |
| Event                         | ✅        |
| Contact (vCard)               | ✅        |

- Allows to place logos in the center of the QR.
- Allows to change the colors of the QRs.

- Checks that the QR can actually be scanned and warns about low-contrast colors.

- Has a preview that updates on every change.
- Downloads the codes.
- Has a summary view before downloading the QR code.
- Uses a Material 3 user interface built with Google's Material Web components and dynamic color.
## Tech Stack

**Language:** TypeScript, built with Vite.

**Libraries:** Material Web and Material Color Utilities for the UI, `qrcode` to encode, `jsQR` to check readability.

## Development

```bash
npm install
npm run dev     # local server with hot reload
npm test        # unit tests for the QR payload encoders
npm run build   # production build in dist/
```

## License

[MIT](https://choosealicense.com/licenses/mit/)

## Authors

- [@ChoiceZero](https://www.github.com/ChoiceZero)


## Related

A desktop app is also available for Linux, Windows and Android.

[Desktop app repository (QuickeR)](https://github.com/ChoiceZero/QuickeR)


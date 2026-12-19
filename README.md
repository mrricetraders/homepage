# M.R. Rice Traders Website

A responsive static website for M.R. Rice Traders, a wholesale rice trading business in Hanamkonda, Telangana.

## Technology

- HTML5
- CSS3
- Vanilla JavaScript
- No build process or backend required

## Folder Structure

```text
mr-rice-traders/
├── index.html
├── css/style.css
├── js/script.js
├── assets/images/
├── assets/icons/
└── README.md
```

## Run Locally

Open `index.html` directly in a browser, or use VS Code Live Server. No package installation is needed.

## Editing Content

Business contact details, WhatsApp settings, rice varieties and ready-stock products are centralized at the top of `js/script.js`.

- Phone and WhatsApp: update `BUSINESS.primaryPhoneDisplay`, `BUSINESS.primaryPhoneInternational`, and `BUSINESS.whatsappNumber`.
- Varieties: edit the `VARIETIES` array.
- Ready stock: edit the `READY_STOCK` array.
- Images: replace files in `assets/images/` and update image paths in `script.js`.

The rice-bag product images and About-section warehouse image are creative visualizations. Product-image captions clarify that packaging may differ from actual stock; the About image is labeled as not depicting the business's actual premises, stock, or operations.

## Deployment

### Cloudflare Pages

1. Create a project and connect the repository or upload the `mr-rice-traders` folder.
2. Leave the build command blank.
3. Set the output directory to `mr-rice-traders` or the folder containing `index.html`.

### GitHub Pages

1. Push the project to a GitHub repository.
2. Open repository Settings > Pages.
3. Choose the branch and `/` root, or use `/docs` if you move the contents into a `docs` folder.
4. Save and wait for GitHub to publish the site.

Update the canonical URL in `index.html` after assigning a final domain.

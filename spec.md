# KisanSathi - Weather-Based Crop Advisory Platform

## Current State
New project. No existing code.

## Requested Changes (Diff)

### Add
- **Weather-based crop recommendation**: Auto-detect weather by city using OpenWeatherMap API (HTTP outcall). Recommend crops based on temperature, humidity, rainfall, and season.
- **22 Indian language support**: Full UI translation for Hindi, Bengali, Telugu, Marathi, Tamil, Urdu, Gujarati, Kannada, Odia, Malayalam, Punjabi, Assamese, Maithili, Sanskrit, Konkani, Sindhi, Dogri, Manipuri, Bodo, Santhali, Kashmiri, Nepali. Language switcher in settings.
- **Agriculture advisory chatbot**: Rule-based chatbot answering common farming queries (pest control, fertilizer, irrigation, sowing time) in selected language.
- **Farm expense tracker**: Add/edit/delete farm expenses by category (seeds, fertilizer, labor, equipment, irrigation, harvest). Export to PDF and Excel (CSV).
- **Equipment rental marketplace**: Farmers can list equipment for rent (tractor, plough, harvester, pump, etc.) with price per day, location, contact. Others can browse and request rental.
- **Crop disease detection**: Upload image of diseased crop. Frontend shows a UI for upload; backend stores the image and returns a lookup of common diseases matched by crop type selected by user. Shows disease name, precautions, and cure.
- **Market prices board**: Real-time agri commodity prices via HTTP outcall to data.gov.in public API or fallback static data updated daily. Shows price per quintal for major crops by state/mandi.
- **Multi-farmer family accounts**: A primary farmer account can add family members (sub-accounts) with roles (owner, member). All share the same farm data.
- **Language settings page**: Dedicated settings page to choose from all 22 Indian languages. Persists selection in local storage.

### Modify
- Nothing (new project)

### Remove
- Nothing (new project)

## Implementation Plan

### Backend (Motoko)
1. User/family account management: register farmer, add family members, roles
2. Farm expense CRUD: createExpense, getExpenses, updateExpense, deleteExpense
3. Crop recommendation engine: getCropRecommendations(city, season) -- calls weather API via HTTP outcall, returns ranked crop list
4. Equipment rental CRUD: listEquipment, addEquipment, requestRental, getListings
5. Disease detection store: uploadCropImage (stores metadata), getDiseaseInfo(cropType) returns disease name/precaution/cure
6. Market prices: getMarketPrices(state, crop) -- HTTP outcall to public data or cached static data
7. Chatbot: getAdvisoryResponse(query, language) -- rule-based keyword matching returning farming advice

### Frontend (React + TypeScript)
1. Landing/home page with city search and weather widget
2. Crop recommendation results page
3. Expense tracker with table, add/edit modal, export buttons (PDF via jsPDF, CSV/Excel via SheetJS)
4. Equipment rental browse + add listing pages
5. Crop disease upload page with result display
6. Market prices board (table with filters)
7. Chatbot floating widget
8. Family accounts management page
9. Language settings page with 22-language selector
10. Persistent language context wrapping entire app
11. Simple bottom navigation for mobile-first farmer UX

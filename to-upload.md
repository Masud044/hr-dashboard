# Production SFTP Upload Checklist

## Backend
- `backend/src/modules/project-statement/service.js`
  *(Restart backend server after uploading)*

## Frontend
*(Upload source files + rebuild on server, OR run `npm run build` locally and upload `dist/`)*

### Statement — Banking Row Delete
- `frontend/src/features/setting/pages/statement-upload-four/AllRow.jsx`
- `frontend/src/features/setting/pages/statement-upload-four/AllTab.jsx`
- `frontend/src/features/setting/pages/statement-upload-four/modals/DeleteBankingRowModal.jsx` *(new file)*

### Project Report & Non-Banking Edit Return
- `frontend/src/features/project-two/edit-non-banking-transaction-page.jsx`
- `frontend/src/features/project-two/project-report-page-two.jsx`
- `frontend/src/hooks/use-row-selection-store.js`